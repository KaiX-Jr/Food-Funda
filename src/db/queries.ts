import { db } from './index.ts';
import { users, userLogins, surplusListings, ngos, imageProcessingLogs } from './schema.ts';
import { eq, desc, sql } from 'drizzle-orm';

export async function getOrCreateUser(uid: string, email: string, name?: string, role?: string) {
  try {
    const existing = await db.select().from(users).where(eq(users.uid, uid));
    if (existing.length > 0) {
      const updated = await db.update(users)
        .set({
          email,
          ...(name ? { name } : {}),
          ...(role ? { role } : {}),
          loginCount: sql`${users.loginCount} + 1`,
          lastLoginAt: new Date(),
        })
        .where(eq(users.uid, uid))
        .returning();
      return updated[0];
    }

    const result = await db.insert(users)
      .values({
        uid,
        email,
        name: name || email.split('@')[0],
        role: role || 'kitchen_staff',
        loginCount: 1,
        lastLoginAt: new Date(),
      })
      .returning();

    return result[0];
  } catch (error) {
    console.error("Database user upsert failed:", error);
    throw new Error("Failed to register or sync user in database.", { cause: error });
  }
}

export async function recordUserLogin(data: {
  email: string;
  role: string;
  uid?: string;
  userAgent?: string;
  ipAddress?: string;
}) {
  try {
    const userUid = data.uid || `user-${data.email.replace(/[^a-zA-Z0-9]/g, '_')}`;
    const user = await getOrCreateUser(userUid, data.email, data.email.split('@')[0], data.role);

    const loginRecord = await db.insert(userLogins)
      .values({
        userId: user.id,
        email: data.email,
        role: data.role,
        userAgent: data.userAgent || 'Web Browser',
        ipAddress: data.ipAddress || '127.0.0.1',
      })
      .returning();

    return { user, login: loginRecord[0] };
  } catch (error) {
    console.error("Database login record failed:", error);
    throw new Error("Failed to record user login in database.", { cause: error });
  }
}

export async function getUserLogins() {
  try {
    return await db.select().from(userLogins).orderBy(desc(userLogins.loggedInAt)).limit(50);
  } catch (error) {
    console.error("Database user logins fetch failed:", error);
    return [];
  }
}

export async function saveImageProcessingLog(data: {
  userId?: number;
  imageUrl: string;
  scanType: 'prep' | 'waste';
  detectedItem: string;
  detectedWeight: string;
  foodCategory?: string;
  recommendation?: string;
  wasteLevel?: string;
  confidenceScore?: number;
  predictedSurplusPercent?: number;
  mlModelUsed?: string;
}) {
  try {
    const result = await db.insert(imageProcessingLogs)
      .values({
        userId: data.userId,
        imageUrl: data.imageUrl,
        scanType: data.scanType,
        detectedItem: data.detectedItem,
        detectedWeight: data.detectedWeight,
        foodCategory: data.foodCategory || 'General Food',
        recommendation: data.recommendation || '',
        wasteLevel: data.wasteLevel || 'Nominal',
        confidenceScore: data.confidenceScore ?? 0.95,
        predictedSurplusPercent: data.predictedSurplusPercent ?? 15,
        mlModelUsed: data.mlModelUsed || 'Gemini 2.5 Flash + Vision Transformer',
        isMlTrainingSample: true,
      })
      .returning();

    return result[0];
  } catch (error) {
    console.error("Failed to save image processing & ML training log:", error);
    throw new Error("Database error saving image processing record.", { cause: error });
  }
}

export async function getImageProcessingLogs() {
  try {
    return await db.select().from(imageProcessingLogs).orderBy(desc(imageProcessingLogs.createdAt)).limit(100);
  } catch (error) {
    console.error("Failed to query image processing logs:", error);
    return [];
  }
}

export async function getSurplusListings() {
  try {
    return await db.select().from(surplusListings);
  } catch (error) {
    console.error("Database surplus query failed:", error);
    throw new Error("Failed to fetch surplus listings.", { cause: error });
  }
}

export async function createSurplusListing(listingData: {
  userId?: number;
  description: string;
  quantity: string;
  expiry: string;
  address: string;
  photoUrl?: string;
}) {
  try {
    const result = await db.insert(surplusListings)
      .values(listingData)
      .returning();
    return result[0];
  } catch (error) {
    console.error("Database surplus insert failed:", error);
    throw new Error("Failed to create surplus listing.", { cause: error });
  }
}

export async function getNgos() {
  try {
    return await db.select().from(ngos);
  } catch (error) {
    console.error("Database NGOs query failed:", error);
    throw new Error("Failed to fetch partner NGOs.", { cause: error });
  }
}

