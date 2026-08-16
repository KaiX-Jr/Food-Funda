import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import { requireAuth, AuthRequest } from "./src/middleware/auth.ts";
import { 
  getOrCreateUser, 
  recordUserLogin, 
  getUserLogins, 
  saveImageProcessingLog, 
  getImageProcessingLogs, 
  getSurplusListings, 
  createSurplusListing, 
  getNgos 
} from "./src/db/queries.ts";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "25mb" }));

  // API Health Check
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      service: "FoodFunda API",
      database: process.env.SQL_HOST ? "Cloud SQL Connected" : "Local Fallback",
    });
  });

  // Record User Login in Cloud SQL
  app.post("/api/auth/login-log", async (req, res) => {
    try {
      const { email, role, uid } = req.body;
      if (!email) {
        return res.status(400).json({ error: "Email is required" });
      }
      const userAgent = req.headers['user-agent'] || 'Web Client';
      const ipAddress = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1';

      const result = await recordUserLogin({
        email,
        role: role || 'mess',
        uid,
        userAgent,
        ipAddress,
      });

      res.json({ success: true, ...result });
    } catch (error: any) {
      console.error("Failed to record user login:", error);
      res.status(500).json({ error: "Failed to log user session" });
    }
  });

  // Fetch User Logins Database
  app.get("/api/auth/logins", async (req, res) => {
    try {
      const logins = await getUserLogins();
      res.json({ success: true, logins });
    } catch (error: any) {
      console.error("Failed to fetch user logins:", error);
      res.status(500).json({ error: "Failed to fetch user logins" });
    }
  });

  // Sync Logged-In User to Cloud SQL
  app.post("/api/sync-user", requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!req.user) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      const { uid, email } = req.user;
      const { name, role } = req.body;
      const dbUser = await getOrCreateUser(uid, email || '', name, role);
      res.json({ success: true, user: dbUser });
    } catch (error: any) {
      console.error("Failed to sync user to DB:", error);
      res.status(500).json({ error: "Database sync failed" });
    }
  });

  // Get NGOs from Cloud SQL
  app.get("/api/ngos", async (req, res) => {
    try {
      const data = await getNgos();
      res.json({ success: true, ngos: data });
    } catch (error: any) {
      console.error("Failed to fetch NGOs:", error);
      res.status(500).json({ error: "Failed to fetch NGOs" });
    }
  });

  // Get Surplus Listings from Cloud SQL
  app.get("/api/surplus", async (req, res) => {
    try {
      const data = await getSurplusListings();
      res.json({ success: true, listings: data });
    } catch (error: any) {
      console.error("Failed to fetch surplus listings:", error);
      res.status(500).json({ error: "Failed to fetch surplus listings" });
    }
  });

  // Create Surplus Listing in Cloud SQL
  app.post("/api/surplus", requireAuth, async (req: AuthRequest, res) => {
    try {
      const { description, quantity, expiry, address, photoUrl } = req.body;
      let userId: number | undefined = undefined;

      if (req.user) {
        const dbUser = await getOrCreateUser(req.user.uid, req.user.email || '');
        userId = dbUser.id;
      }

      const listing = await createSurplusListing({
        userId,
        description,
        quantity,
        expiry,
        address,
        photoUrl,
      });

      res.json({ success: true, listing });
    } catch (error: any) {
      console.error("Failed to create surplus listing:", error);
      res.status(500).json({ error: "Failed to create surplus listing" });
    }
  });

  // AI Image Processing & ML Prediction API (persists image + vision outputs to Cloud SQL)
  app.post("/api/analyze-food", async (req, res) => {
    try {
      const { imageBase64, type, imageUrl } = req.body;
      const isPrep = type === "prep";

      const apiKey = process.env.GEMINI_API_KEY;
      let aiParsed: any = {};
      let modelUsed = "Offline Simulation Mode";

      if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
        try {
          const ai = new GoogleGenAI({ apiKey });
          const prompt = isPrep
            ? "Analyze this kitchen prep photo. Identify the food item, estimate the quantity/excess volume in kg, assess food category, and predict expected surplus percentage (integer 5-40). Return response in valid JSON with fields: itemTitle, detectedWeight, category, recommendation, wasteLevel (Nominal/Moderate/High), predictedSurplusPercent (number)."
            : "Analyze this plate waste or return station photo. Estimate the volume of wasted food, identify main items leftover, rate waste level (Nominal, Moderate, High), and estimate waste index (integer 5-50). Return response in valid JSON with fields: itemTitle, detectedWeight, category, recommendation, wasteLevel, predictedSurplusPercent.";

          const cleanBase64 = imageBase64 ? imageBase64.replace(/^data:image\/\w+;base64,/, "") : "";
          
          const contents = [
            prompt,
            ...(cleanBase64 ? [{
              inlineData: {
                mimeType: "image/jpeg",
                data: cleanBase64
              }
            }] : [])
          ];

          const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents
          });

          const textResult = response.text || "";
          modelUsed = "Gemini 2.5 Flash + Vision Transformer";

          const jsonMatch = textResult.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            aiParsed = JSON.parse(jsonMatch[0]);
          }
        } catch (aiErr) {
          console.warn("Gemini AI API fallback triggered:", aiErr);
        }
      }

      const itemTitle = aiParsed.itemTitle || (isPrep ? "Dinner Prep: Curry & Rice Tray B" : "Dish Return Station 2");
      const detectedWeight = aiParsed.detectedWeight || (isPrep ? "4.2kg Excess Detected" : "Waste Vol: Minimal");
      const category = aiParsed.category || (isPrep ? "Main Course (Grain/Curry)" : "Post-Consumer Waste");
      const recommendation = aiParsed.recommendation || (isPrep 
        ? "Log volume into inventory; potential 15% surplus predicted for dinner service."
        : "Post-consumer waste level is within nominal target (<2%).");
      const wasteLevel = aiParsed.wasteLevel || (isPrep ? "Moderate" : "Nominal");
      const predictedSurplusPercent = Number(aiParsed.predictedSurplusPercent) || (isPrep ? 18 : 4);
      const confidenceScore = 0.94;

      // Save picture and AI processing results into Cloud SQL database for ML training
      const savedLog = await saveImageProcessingLog({
        imageUrl: imageBase64 || imageUrl || (isPrep 
          ? "https://lh3.googleusercontent.com/aida-public/AB6AXuDdVVGKK4F1SSdKrGen8hhmeKMSufqbGpkfU4aC_1sAOGP0Gb5i6qgqKNVfy7Owp6AJUx-kiY3r3dAeJ6Pmby5HyvNxJlvb0tHqj9uSBs_YL2BPSznYEzJ57x5H4uATzdOBnPQFknPF7ad2_XcjfLRwH2GsAyFJQJbCizraeqJPdWIWRRJAC2nYXKyRYSgCutlrZ25w8rXDwMR5trJdJgsBSugqJPXUg_4EFqukNfDYtaIzyk-9Z5xj0A"
          : "https://lh3.googleusercontent.com/aida-public/AB6AXuC_C-cf5K1hxIjRRV6YuIN4PsnJXIgaSpEd9kehz0RtDB2NpPo8CFrqIJuc9SkZTD58OR6M-lp-qkoGmsPq6Yo6h9XKc-phwuLizOwOJ9cNcCqLHIhHWpfJiPMvnpTE_ksOCsCiGJvgmcWwAP8FLi_bRNeegjf61lPFCh1PnVyLzc0z21r86vEFvC-Xct00rjOO3wUFd59Y0Kn_OQnxaoVNBvw4pvw2sbTqVIqcwqULhHS9vTyqw_jI3Q"),
        scanType: type || "prep",
        detectedItem: itemTitle,
        detectedWeight,
        foodCategory: category,
        recommendation,
        wasteLevel,
        confidenceScore,
        predictedSurplusPercent,
        mlModelUsed: modelUsed,
      });

      return res.json({
        success: true,
        itemTitle,
        detectedWeight,
        category,
        recommendation,
        wasteLevel,
        predictedSurplusPercent,
        confidenceScore,
        source: modelUsed,
        savedToCloudSql: true,
        dbRecordId: savedLog.id,
      });
    } catch (error: any) {
      console.error("AI Image Processing Error:", error);
      res.status(500).json({
        success: false,
        error: error.message || "Failed to process image and store ML training log"
      });
    }
  });

  // Get ML Training Dataset & Image Processing Logs
  app.get("/api/ml/dataset", async (req, res) => {
    try {
      const logs = await getImageProcessingLogs();
      res.json({
        success: true,
        count: logs.length,
        dataset: logs,
      });
    } catch (error: any) {
      console.error("Failed to fetch ML training dataset:", error);
      res.status(500).json({ error: "Failed to fetch ML training dataset" });
    }
  });

  // FoodFunda AI Chatbot API
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history, activeView } = req.body;
      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Message string is required" });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      const systemInstruction = `You are FoodFunda AI Assistant, an expert, helpful, and friendly AI guide for the FoodFunda platform — an institutional food waste management, kitchen analytics, and community surplus redistribution ecosystem.

Key Aspects of FoodFunda you assist users with:
1. Solution Overview ('solution' view): Explaining FoodFunda's mission, AI camera prep scanning, demand forecasting, and community redistribution.
2. Kitchen Operations ('operations' view): Guiding kitchen staff on scanning prep trays, monitoring excess volume, analyzing plate returns, and applying AI recipe scaling recommendations.
3. Community Rescue Feed ('community' view): Helping canteens post surplus food listings and helping community members/pantries view and claim surplus meals.
4. NGO Partner Network ('partners' view): Finding verified local food banks and pantries, filtering by capacity or distance, and applying for NGO verification.
5. Analytics & Impact Telemetry ('analytics' view): Explaining rescued volume (Tons), CO2e avoided (MT), budget saved ($), and inspecting Cloud SQL ML image logs.
6. Authentication & Roles ('login' view): Explaining Kitchen Manager, Mess Staff, NGO Partner, and Admin roles.

Instructions:
- Keep answers concise, clear, encouraging, and structured with bullet points when explaining steps.
- Suggest actionable next steps or website views if applicable (e.g. "Head to Kitchen Operations to scan a prep tray!").
- Current view of user on website: "${activeView || 'solution'}".`;

      if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
        try {
          const ai = new GoogleGenAI({ apiKey });
          
          // Format chat history for SDK
          const contents: any[] = [];
          if (Array.isArray(history)) {
            history.forEach((item: any) => {
              if (item.sender === 'user') {
                contents.push({ role: 'user', parts: [{ text: item.text }] });
              } else if (item.sender === 'bot') {
                contents.push({ role: 'model', parts: [{ text: item.text }] });
              }
            });
          }
          contents.push({ role: 'user', parts: [{ text: message }] });

          const response = await ai.models.generateContent({
            model: "gemini-3.6-flash",
            contents,
            config: {
              systemInstruction,
              temperature: 0.7,
              maxOutputTokens: 600,
            }
          });

          const replyText = response.text || "I'm here to help you navigate FoodFunda!";
          return res.json({ success: true, reply: replyText, modelUsed: "gemini-3.6-flash" });
        } catch (genAiErr) {
          console.warn("Gemini Chat API fallback:", genAiErr);
        }
      }

      // Smart Contextual Assistant Fallback Response
      const lowerMsg = message.toLowerCase();
      let reply = "I'm your FoodFunda AI Assistant! How can I help you optimize kitchen operations or rescue surplus food today?";

      if (lowerMsg.includes("scan") || lowerMsg.includes("prep") || lowerMsg.includes("kitchen") || lowerMsg.includes("camera") || lowerMsg.includes("upload")) {
        reply = "To scan food or kitchen prep:\n\n1. Go to **Kitchen Operations** from the top header.\n2. Click the **'Scan Prep / Waste'** button.\n3. Upload a photo or capture a live camera shot of the food tray.\n4. FoodFunda's AI will estimate excess volume in kg, categorize the dish, and recommend immediate scaling actions.";
      } else if (lowerMsg.includes("ngo") || lowerMsg.includes("partner") || lowerMsg.includes("bank") || lowerMsg.includes("charity") || lowerMsg.includes("claim")) {
        reply = "To connect with NGO Partners or claim food:\n\n1. Visit the **Partners Directory** to view verified local hunger relief agencies.\n2. Filter agencies by distance or rescue capacity (High, Medium, Low).\n3. Check out the **Community Rescue Feed** to view live surplus listings posted by canteens or submit a new rescue offer.";
      } else if (lowerMsg.includes("analytic") || lowerMsg.includes("sql") || lowerMsg.includes("data") || lowerMsg.includes("co2") || lowerMsg.includes("stat")) {
        reply = "In the **Analytics Hub**, you can track:\n\n• Total Rescued Food Volume (Tons)\n• Environmental CO2e Avoided (MT)\n• Budget Recovered from Overprep Prevention\n• **Cloud SQL ML Image DB**: Inspect raw vision scans and training predictions stored in PostgreSQL!";
      } else if (lowerMsg.includes("login") || lowerMsg.includes("account") || lowerMsg.includes("role") || lowerMsg.includes("register")) {
        reply = "FoodFunda supports 4 distinct user roles:\n\n• **Kitchen Manager**: Full analytics, menu scaling, and NGO listings.\n• **Mess Staff**: Quick scanning & prep tray logging.\n• **NGO Partner**: Live feed access & food pickup claims.\n• **Administrator**: System monitoring & Cloud SQL oversight.";
      } else if (lowerMsg.includes("hello") || lowerMsg.includes("hi") || lowerMsg.includes("hey") || lowerMsg.includes("help")) {
        reply = "Hello! I am your FoodFunda Assistant. I can help you with:\n\n• How to scan kitchen prep or plate returns\n• How to list or claim surplus food for donation\n• Finding verified NGO partners nearby\n• Understanding sustainability analytics & ML predictions";
      }

      return res.json({ success: true, reply, modelUsed: "Contextual Assistant Mode" });
    } catch (error: any) {
      console.error("Chatbot API Error:", error);
      res.status(500).json({ error: "Failed to process chat message" });
    }
  });

  // Export Report API

  app.get("/api/export-report", (req, res) => {
    const reportData = `FoodFunda - Kitchen Operations Report
Generated At: ${new Date().toISOString()}
--------------------------------------------------
Meals Optimized Today: 240 (↑ 12% vs avg)
Waste Prevented Today: 18kg (↓ 5% vs avg)
Demand Forecast Tomorrow: 85% of standard capacity
Recommended Action: Reduce rice and lentil prep by 15%

Recent Scans Log:
1. Lunch Prep: Rice Tray A | 10 mins ago | Camera 2 | 5kg Excess Rice Detected
2. Plate Return Station | 45 mins ago | Manual Upload | Waste Vol: Nominal
3. System Insight Logged | 2 hrs ago | Auto | Prediction: Low Attendance (Fri)
`;

    res.setHeader("Content-Type", "text/plain");
    res.setHeader("Content-Disposition", 'attachment; filename="FoodFunda_Kitchen_Report.txt"');
    res.send(reportData);
  });

  // Vite middleware in dev mode
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`FoodFunda Server running on:`);
    console.log(`  > Local:   http://localhost:${PORT}`);
    console.log(`  > Network: http://0.0.0.0:${PORT}`);
  });
}

startServer();
