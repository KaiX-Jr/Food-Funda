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

## ⚙️ How It Works

```
[ Kitchen Prep / Dining Hall ] 
              │
              ▼
   (1) Optical Intake Scan ──► AI analyzes leftover volume & tray weight
              │
              ▼
   (2) Batch Scaling Decision 
         ├── Overprep Prevented ──► Feedback sent to Predictive Prep AI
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

## 🚀 Key Functional Modules

### 1. Kitchen Operations & Waste Intake Scanner
- Allows canteen staff to log batch preparation trays and plate returns using image capture.
- Analyzes food tray volume, estimates surplus weight in kilograms, and provides real-time recipe scaling adjustments for subsequent shifts.

### 2. Predictive Prep Planning
- Neural forecasting model that utilizes historical attendance data, academic schedules, and meal preferences to optimize daily cooking quantities and prevent overproduction upfront.

### 3. Real-Time Geospatial Rescue Radar
- Live map interface utilizing browser GPS coordinates and reverse geocoding to automatically locate nearby accredited food banks, community pantries, and shelters.
- Computes estimated transit duration and driving routes to ensure meals are picked up within food-safety compliance windows.

### 4. Community Surplus Rescue Feed
- An open bulletin where dining halls, restaurants, and student residences can publish surplus meal batches with portion counts and expiration deadlines.
- Enables 1-click pickup claims by verified volunteers and community partners.

### 5. Sustainability & ESG Impact Telemetry
- Aggregates daily, weekly, and monthly environmental and financial metrics:
  - **Total Volume Rescued** (Kilograms / Tons)
  - **Greenhouse Gas Emissions Avoided** (Metric Tons of CO2e)
  - **Recovered Food Budget** (Financial savings from overprep reduction)
  - **Cloud SQL Audit Database**: Complete audit trail of logged scans, rescue transfers, and operational sessions.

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
