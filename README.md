# 🌿 FoodFunda — Autonomous Food Waste Management & Rescue Platform

> 🎓 **Academic Project Disclaimer**: This platform and website were designed and developed as a **College Classroom Project** to demonstrate an innovative, technology-driven solution for institutional food waste management and community surplus redistribution.
>
> 🌐 **Live Website**: [https://food-funda.vercel.app/](https://food-funda.vercel.app/)

---

## 📌 Problem Statement

In institutional dining environments — such as university campus messes, college canteens, hostels, cafeterias, and event banquets — massive quantities of edible food are wasted daily due to:
1. **Uncalibrated Batch Preparation**: Kitchen staff lack accurate tools to forecast daily attendance and track leftover quantities from previous prep cycles.
2. **Post-Service Logistics Delay**: When surplus edible food remains after meal hours, there is no real-time coordination mechanism to safely and rapidly route it to nearby shelters or student communities before it spoils.
3. **Absence of Accountability & Audit Data**: Institutions lack measurable visibility into their food waste volume, financial losses from overprep, and associated carbon emissions.

---

## 💡 Solution Overview

**FoodFunda** is a full-stack digital solution engineered to solve these challenges by automating the entire lifecycle of food preparation monitoring, surplus rescue, and sustainability reporting.

The platform establishes an integrated workflow between **dining facilities (messes/canteens)**, **community members (students/residents)**, and **hunger relief organizations (NGOs/shelters)**.

---

## 🧭 Comprehensive Website Architecture & Detailed Section Breakdown

The platform is structured into specialized, interconnected operational modules. Here is a detailed breakdown of what each section does:

```
┌────────────────────────────────────────────────────────────────────────────┐
│                             FOODFUNDA PLATFORM                             │
├───────────────────┬───────────────────┬───────────────────┬────────────────┤
│ 1. Solution Radar │ 2. Kitchen Ops    │ 3. ESG Analytics  │ 4. Partners    │
│    • Live Geo GPS │    • Tray Scanner │    • Carbon Audit │    • Verified  │
│    • Routing HUD  │    • Batch Scaling│    • SQL ML Logs  │      Directory │
├───────────────────┴───────────────────┴───────────────────┴────────────────┤
│ 5. Community Rescue Feed  │ 6. Stakeholder Gateway │ 7. AI Assistant Guide │
│    • 1-Click Meal Claims  │    • Role Portals      │    • 24/7 Smart Bot   │
│    • Pin Location Picker  │    • Auto-Dial Code    │    • Safety Guidance  │
└───────────────────────────┴────────────────────────┴───────────────────────┘
```

---

### 1. 🌟 Solution & Live Rescue Radar (`SolutionView`)
- **Executive Mission HUD**: Displays top-level key performance metrics (food recovery efficiency, total meals dispatched, active shelter network).
- **Sub-Minute Geospatial Radar**: Automatically accesses device browser GPS / IP coordinates to reverse-geocode the user’s neighborhood, city, and street.
- **Dynamic Route Calculations**: Pins the nearest accredited food banks and shelters within a 5-mile radius, calculating turn-by-turn driving durations and pickup windows in real time.
- **Impact Showcase**: Summarizes the system’s core impact metrics for institutional administrators and culinary directors.

---

### 2. 🍳 Kitchen Operations & Waste Intake Scanner (`OperationsView`)
- **Optical Tray Scanner**: Allows mess workers and chefs to capture or upload photos of finished prep pans and returned dining trays.
- **Volumetric & Weight Analysis**: Categorizes meal items (Rice, Curries, Breads, Vegetables) and calculates estimated surplus weight in kilograms and grams.
- **AI Batch Scaling Engine**: Computes exact recipe adjustment recommendations for upcoming shifts (e.g. *"Reduce dinner rice prep by 14.5 kg"*), cutting overprep at the source.
- **Active Dispatch Queue**: Provides a queue of surplus food trays with safe consumption countdown timers for instant handover to logistics volunteers.

---

### 3. 📊 Sustainability, Carbon Telemetry & Audit (`AnalyticsView`)
- **ESG Impact Metrics**: Continuously monitors three critical sustainability dimensions:
  - **Meals Rescued**: Total nutritious meal portions saved from landfills.
  - **Emissions Avoided**: Metric tons of CO2e and methane greenhouse emissions mitigated.
  - **Budget Recovered**: Financial cost savings achieved through intelligent prep reduction.
- **Historical Waste Trends**: Interactive visual graphs breaking down waste by meal category (Breakfast vs. Lunch vs. Dinner) and week-over-week trends.
- **Cloud SQL Audit Database Explorer**: Provides an open inspection table of raw intake scan records, food classification tags, confidence scores, and timestamps.

---

### 4. 🤝 Verified Relief Partners Directory (`PartnersView`)
- **Accredited Shelters Registry**: Comprehensive directory of registered NGOs, community kitchens, orphanages, and disaster relief centers.
- **Live Intake Capacity Indicators**: Real-time status indicators (**High**, **Medium**, **Low**) reflecting each shelter’s storage and immediate intake capacity.
- **Proximity Calculation**: Displays exact distance (e.g. *0.8 miles away*) calculated from the user’s live geolocation.
- **Partner Onboarding Modal**: Enables new relief organizations to submit applications with verification documents for fast-track onboarding.

---

### 5. 📦 Community Surplus Rescue Feed (`CommunityView`)
- **Surplus Food Bulletin**: An open community board where campus cafeterias, event organizers, and local eateries publish excess prepared food batches.
- **Interactive Location Pin Picker**: When posting a listing, donors can pinpoint their exact pickup door or building entrance on an integrated map.
- **1-Click Meal Claims & QR Verification**: Students and residents can browse available food, claim meal portions, and generate unique QR pickup tokens.
- **Real-Time Activity Feed**: Displays a live streaming ticker of recent claims and donations across the campus network.

---

### 6. 🔐 Adaptive Stakeholder Gateway (`LoginView`)
- **4 Stakeholder Profile Portals**:
  - 🍽️ **Mess / Canteen**: Direct access to optical scanners and prep scaling.
  - 🎓 **Community / Resident**: Fast-track access to student meal claims and bulletins.
  - 🏢 **Food Business**: Excess commercial inventory management and tax-deductible logs.
  - 🛡️ **Shelter / NGO**: Dispatch routing, bulk collection, and intake confirmations.
- **Dual Authentication Modes**: Work/Organization Email alongside international Mobile Phone authentication.
- **Location Dialing Code Detection**: Automatically selects the country dialing prefix (e.g. 🇮🇳 `+91`, 🇺🇸 `+1`, 🇬🇧 `+44`) based on GPS coordinates.
- **Interactive Session Dropdown**: Allows logged-in users to switch profiles, navigate straight to dashboards, or securely sign out.

---

### 7. 🤖 AI Assistant Guide (`Chatbot`)
- **Always-Accessible AI Guide**: Embedded floating virtual assistant accessible from any view on the website.
- **Domain Guidance**: Answers queries regarding safe food preservation temperatures, HACCP shelf-life guidelines, nearest pickup locations, and navigation help.
- **Vercel Serverless Integration**: Uses Google Gemini API with a zero-fail client-side knowledge engine fallback for 100% uptime.

---

## ⚙️ System Workflow

```
[ Dining Facility / Kitchen ]
              │
              ▼
   (1) Optical Intake Scan ──► AI estimates volume & tray weight
              │
              ▼
   (2) Batch Scaling Decision 
         ├── Overprep Prevented ──► Feedback sent to Predictive Prep Model
         └── Surplus Available  ──► Instant listing created
              │
              ▼
   (3) Sub-Minute Geospatial Dispatch ──► Alerts verified nearby shelters (within 5-mile radius)
              │
              ▼
   (4) Community Redistribution ──► Meals claimed by NGOs / Students via QR verification
              │
              ▼
   (5) ESG & Analytics Logging ──► Records saved meals, budget recovered & avoided CO2e
```

---

## 👥 Stakeholder Access Roles

- **Mess / Canteen Staff**: Log kitchen scans, monitor batch adjustments, and dispatch surplus meals.
- **Community / Students**: Browse and claim available surplus food on campus.
- **Commercial Food Businesses**: Manage excess inventory and institutional donations.
- **Shelters & NGO Partners**: Receive instant dispatch notifications and coordinate collection routes.

---

## 👨‍💻 Created & Developed By

Developed by **Swapnoneel Mondal** ([@KaiX-Jr](https://github.com/KaiX-Jr)) as a **College Classroom Academic Project**.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
