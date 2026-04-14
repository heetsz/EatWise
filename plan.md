# 🥗 EatWise: Detailed Implementation Plan

This document breaks down the development of the EatWise health-tech web application into structured, actionable phases. It uses the workflows defined in `workflow.md` and the visual direction defined in `design.md`.

---

## Phase 1: Project Setup & Architecture
**Goal:** Initialize the monorepo, set up the design system, and configure the foundational infrastructure.

1. **Repository Setup**
   - Initialize a Git repository.
   - Set up standard linting (ESLint, Prettier) and commit hooks.
2. **Frontend Initialization (React + Vite + Tailwind)**
   - Initialize Vite React project.
   - Install Tailwind CSS and configure theme tokens (fonts: Outfit/Inter; colors: Cream/White base, Green primary, Orange secondary based on `design.md`).
   - Create foundational UI components: standard buttons, input fields, and the responsive shell (Desktop sidebar / Mobile bottom nav).
3. **Backend Initialization (Node.js + Express)**
   - Set up Express server.
   - Configure global error handling, logging, and CORS.
4. **Database & External Services**
   - Connect to MongoDB Cluster. Set up Mongoose models (`Users`, `Logs`, `Habits`, `MealPlans`).
   - Configure Cloudinary SDK for image uploads in Node.js.
   - Configure Google Gemini API keys in `.env`.

---

## Phase 2: User Onboarding & Authentication
**Goal:** Allow users to securely register, log in, and provide baseline biometric/dietary data.

1. **Backend Auth Routes (`/api/auth`)**
   - Implement POST `/api/auth/signup` and POST `/api/auth/login`.
   - Setup JWT generation and middleware to protect subsequent routes.
2. **Frontend Auth Flows**
   - Build Landing Page focusing on the "Fresh & Balanced" UI.
   - Build Login / Registration pages.
3. **Onboarding Wizard**
   - Multi-step form for Biometrics (Age, Gender, Weight, Height, Goal).
   - Multi-step form for Constraints (Allergies, Dietary Preferences).
   - Save this data to the `profile` object on the `User` schema.

---

## Phase 3: Core Dashboard & Feeding the UI
**Goal:** Build the primary view where users see their daily progress.

1. **Backend Dashboard Routes**
   - Implement GET `/api/dashboard/summary` to aggregate today's caloric and macro totals from the `Logs` collection.
2. **Frontend Dashboard UI**
   - Implement Macro Tracking Rings (using a charting library like Chart.js or Recharts, configured to be thick and rounded).
   - Develop the Daily Timeline component to display a vertical feed of meal cards.

---

## Phase 4: AI Food Logger (Multimodal Gemini Integration)
**Goal:** Enable the core feature—taking a picture of food to get macro tracking data.

1. **Image Upload Service**
   - Create an endpoint to accept form-data (images). Upload the image stream directly to Cloudinary and retrieve the URL.
2. **Gemini Vision Integration (`/api/vision/analyze`)**
   - Send the image file or URL to Gemini 1.5 Flash alongside the predefined prompt: *"Analyze this image and return a JSON object with: food_name, calories, protein_g, carbs_g, fat_g, and portion_size."*
   - Implement robust JSON parsing and fallback strategies if Gemini returns malformed strings.
3. **Frontend Logger UI**
   - Create the floating Primary Green CTA button.
   - Implement web-camera integration or file-picker.
   - Build the "Verification Modal" displaying the AI's best guess, allowing the user to make manual edits before saving.

---

## Phase 5: Smart Coach & Habit Detection
**Goal:** Make the app proactive through AI conversational context and pattern recognition.

1. **Habit Detection Engine (Cron/Worker)**
   - Write logic to scan the last 14 days of `Logs`.
   - Implement detection functions for: Late Night Eating, Hydration Gaps, Logging Consistency Streaks.
   - Save findings to the `Habits` collection.
   - Display insight cards prominently on the Dashboard (leveraging the Secondary Orange accent if it requires attention).
2. **AI Coach Chat (`/api/coach/ask`)**
   - Develop a persistent chat UI on the frontend with light-cream AI bubbles and green user bubbles.
   - Create a backend wrapper for Gemini that injects the current day's logs and `profile` target constraints into the system instruction so the coach has localized context.

---

## Phase 6: Diet Maker & Smart Grocery List
**Goal:** Allow users to generate actionable, personalized weekly meal plans.

1. **Diet Generation (`/api/diet/generate`)**
   - Build a structured prompt targeting Gemini 1.5 Pro. It must ingest User Profile data + Active Habits + Dietary Preferences.
   - Ask the LLM for a structured JSON response containing 7 days of meals and an aggregated grocery list.
   - Save this to the `MealPlans` collection.
2. **Meal Plan & Grocery List UI**
   - Display a 7-day calendar format for users to review the plan.
   - Develop a checklist UI for the Smart Grocery List, grouped by category (Produce, Meat, Dairy, etc.). Ensure state persistence across sessions.

---

## Phase 7: Polish, Mobile Responsiveness, & Testing
**Goal:** Ensure the app looks and feels premium, especially on mobile devices.

1. **Responsive Testing**
   - Verify layout switches correctly from Sidebar (768px+) to Bottom Nav (-768px).
   - Ensure touch targets are highly accessible (min 44x44px).
2. **Performance Enhancements**
   - Add image compression on the frontend before sending to Cloudinary to save bandwidth.
   - Implement layout skeletons while fetching AI data so the UI doesn't visually jump.
3. **Final QA & Deployment**
   - Deploy backend to Render/Fly.io.
   - Deploy frontend to Vercel/Netlify.
   - End-to-end testing of the AI vision flow.
