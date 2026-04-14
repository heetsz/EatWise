# 🥗 EatWise: Project Workflow & Technical Specifications

## 1. Project Overview
A comprehensive health-tech web application designed to eliminate the friction of manual calorie tracking. By using Gemini 1.5 Flash/Pro, the app transforms photos into nutritional data, identifies behavioral trends, and provides an AI-driven coaching experience.

**Tech Stack:**
- **Frontend:** React.js + Tailwind CSS (Mobile-First Design)
- **Backend:** Node.js (Express)
- **Database:** MongoDB (Atlas)
- **AI Engine:** Google Gemini API (Multimodal)
- **Storage:** Cloudinary (for food image hosting)

---

## 2. User Journey & UI Flow

### Phase 1: Access & Onboarding
- **Landing Page:** Value proposition and "How it Works" section.
- **Authentication:** JWT-based Login/Signup.
- **Onboarding Wizard:** User profile creation:
  - **Biometrics:** Age, Gender, Weight, Height.
  - **Goals:** Weight Loss, Muscle Gain, Maintenance.
  - **Constraints:** Allergies (e.g., Dairy, Nuts) and Dietary Preferences (e.g., Vegan).

### Phase 2: The Unified Dashboard
- **Responsive Shell:**
  - **Desktop:** Fixed Sidebar for navigation.
  - **Mobile:** Bottom Navigation Bar for easy thumb access.
- **Macro Tracker:** Visual progress rings for Calories, Protein, Carbs, and Fats.
- **Daily Timeline:** A vertical feed of scanned meals with AI-generated nutrition cards.

---

## 3. Feature Breakdown

### 📸 1. AI Food Logger (Multimodal Vision)
- **Input:** User takes a photo via the web-app or uploads from the gallery.
- **Process:** Image is sent to Node.js -> Gemini 1.5 Flash.
- **Gemini Prompt:** "Analyze this image and return a JSON object with: food_name, calories, protein_g, carbs_g, fat_g, and portion_size."
- **Verification:** User reviews the AI's "guess" and clicks "Confirm" to save to MongoDB.

### 🧠 2. Habit Detection Engine
- **Mechanism:** A Node.js logic layer that scans the user's last 14 days of logs.
- **Logic Examples:**
  - **Late Night Eating:** Detects high calorie spikes after 9:00 PM.
  - **Hydration Gaps:** Detects missing water logs.
  - **Consistency:** Awards streaks for consecutive days of logging.
- **Output:** Insight cards displayed on the dashboard like "You tend to eat 30% more sugar on Fridays."

### 🥗 3. Diet Maker (AI Meal Planner)
- **Generation:** A specialized Gemini 1.5 Pro prompt that combines User Goals + Allergic Restrictions + Current Habits.
- **Output:** A structured 7-day meal plan.
- **Action:** User can "Accept Plan," which pushes ingredients to the Grocery List.

### 🛒 4. Smart Grocery List
- **Source:** Automatically populated from the "Diet Maker" output.
- **Functionality:** Checklist with categorization (Produce, Meat, Dairy, etc.).
- **Persistence:** State saved in MongoDB; accessible on mobile while at the store.

### 💬 5. Smart Coach (Personalized LLM)
- **Interface:** Persistent chat interface using Gemini.
- **Contextual Memory:** The system injects the user's "Daily Log" into the chat context.
- **Example:** User asks, "What should I eat for dinner?" Coach responds, "You've already had high carbs today, I suggest a high-protein salad."

---

## 4. Technical Architecture

### Database Schema (MongoDB)
- **Users:** `_id`, `name`, `email`, `password`, `profile {age, weight, height, goal, allergies}`
- **Logs:** `_id`, `userId`, `timestamp`, `foodName`, `macros {cal, p, c, f}`, `imageUrl`
- **Habits:** `_id`, `userId`, `habitType`, `currentStreak`, `lastDetectionDate`
- **MealPlans:** `_id`, `userId`, `planData[ ]`, `status` (Active/Archived)

### API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **POST** | `/api/auth/signup` | Register and set baseline targets |
| **POST** | `/api/vision/analyze`| Send image to Gemini for macro extraction |
| **GET** | `/api/dashboard/summary`| Fetch today's macro totals |
| **POST** | `/api/diet/generate` | Trigger Gemini to create a 7-day plan |
| **POST** | `/api/coach/ask` | Chat with the context-aware AI Coach |

---

## 5. Mobile Responsiveness Rules
- **Sidebar-to-Nav:** Toggle `display: none` on Sidebar and `display: flex` on Bottom Nav at the 768px breakpoint.
- **Touch Targets:** All buttons must be at least 44x44px.
- **Image Optimization:** Frontend compression before uploading to Cloudinary to save mobile data.
- **Charts:** Use `maintainAspectRatio: false` to ensure charts fit different screen widths.
