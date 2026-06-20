# 🍳 Smart Cooking Planner

**Smart Cooking Planner** is a production-ready React micro-app designed to help users generate personalized daily cooking timelines, grocery checklists, budget metrics, and smart ingredient substitutions based on their available time, dietary requirements, home stock, and daily budget.

---

## ✨ Features

1. **User Input Flow**
   - Configure plans based on target **People Count**, **Daily Budget**, **Dietary Preference** (Vegetarian, Vegan, Non-Vegetarian), **Available Cooking Time**, and **Meal Goals** (Balanced Diet, High Protein, Weight Loss, Quick Meals).
   - Enter available ingredients at home to ensure the planner only recommends buying what you need.

2. **🧠 Smart Day Context (Differentiator)**
   - Customize plans specifically to match your day's schedule:
     - **Work from Home**: Prefers meals that can simmer passively in the background or are quick to assemble.
     - **Office Day**: Recommends portable/lunchbox-friendly meals, timing prep blocks before or after working hours.
     - **Busy Day**: Prioritizes ultra-fast, minimal-cleanup, and low-ingredient recipes.
     - **Gym Day**: Optimizes for high-protein, muscle-recovery dishes scheduled around workout times.
     - **Weekend**: Offers creative recipes with interactive preparation steps within constraints.

3. **📊 Budget Feasibility Indicators**
   - Automatically sums up the estimated cost of missing ingredients.
   - Compares total costs against the user's budget with a clear, color-coded visual gauge:
     - 🟢 **Within Budget**
     - 🟡 **Slightly Over Budget**
     - 🔴 **Significantly Over Budget**
   - Includes a brief explanation summarizing how the final cost compares to the target budget.

4. **🛒 Categorized Grocery Checklists**
   - Identifies and filters ingredients not available at home.
   - Automatically groups shopping items into categories: **Vegetables**, **Dairy**, **Protein**, and **Pantry**.
   - Features interactive tickboxes that dynamically cross off purchased items and track grocery progress.

5. **🔄 Ingredient Substitutions**
   - Lists alternatives for key recipe ingredients, providing clear culinary or health reasons for each swap.

6. **📅 Daily Chronological Cooking Timeline**
   - Formulates step-by-step tasks throughout the day (prep, marinating, cooking, shopping).
   - Dynamic checkbox marker states to mark milestones complete.

---

## 🏗️ Architecture

- **Frontend**: React (built with Vite for sub-second hot reloading).
- **Styling**: Modern Vanilla CSS employing HSL variables, fluid glassmorphism headers, flexbox/grid containers, and sizzle loading animations.
- **AI Processing**: Google Gemini API via a direct client fetch to `gemini-3.5-flash` with structured JSON output enforcement.
- **State Management**: Simple, localized React state hooks with automatic local storage hooks to cache custom Gemini API key setups.

---

## 🛠️ Setup Instructions

### Prerequisites
Ensure you have **Node.js** (v18+ recommended) and **npm** installed.

### 1. Install Dependencies
Run the install command inside the project directory:
```bash
npm install
```

### 2. Configure Environment Variables
Copy the env template and rename it to `.env.local`:
```bash
cp .env.example .env.local
```
Open `.env.local` and configure your API key:
```env
VITE_GEMINI_API_KEY=your_google_gemini_api_key_here
```

*Note: Alternatively, you can also paste your Gemini API Key directly inside the app using the **Settings Cog** modal in the top-right header.*

### 3. Start Development Server
Launch the local Vite server:
```bash
npm run dev
```
Open your browser and navigate to **http://localhost:5173/**.

### 4. Build for Production
To bundle the application into highly optimized static assets (HTML/CSS/JS):
```bash
npm run build
```
The output files will be generated in the `dist/` directory.

---

## 💻 Environment Variables

| Variable Name | Description | Required |
| :--- | :--- | :--- |
| `VITE_GEMINI_API_KEY` | Google Gemini developer API Key. Get one at [Google AI Studio](https://aistudio.google.com/). | Yes (or configured in-app) |

---

## 🚀 Deployment

### Frontend (Vercel)
This app is a client-side single page application (SPA). You can deploy it to Vercel in seconds:
1. Push your code to a Git repository (GitHub, GitLab, Bitbucket).
2. Connect your repository to [Vercel](https://vercel.com).
3. Vercel automatically detects Vite. Set the Build Command as `npm run build` and Output Directory as `dist`.
4. Add `VITE_GEMINI_API_KEY` under environment variables in Vercel Settings.
5. Deploy!

### Frontend (Render Static Sites)
To deploy on [Render](https://render.com) as a Static Site:
1. Create a new **Static Site** on Render and link your Git repository.
2. Build Command: `npm run build`
3. Publish Directory: `dist`
4. Define your environment variable `VITE_GEMINI_API_KEY` in the environment settings section.
5. Click deploy.

---

## 📸 Screenshots
*Add UI screenshots showcasing form inputs, sizzling pan loader, meal cards, budget gauge, and cooking timeline here.*

---

## 🔗 Deployment URL
*Add live site hosting URL once deployed (e.g. `https://smart-cooking-planner.vercel.app`)*
