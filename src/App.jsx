import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import MealPlannerForm from "./components/MealPlannerForm";
import LoadingState from "./components/LoadingState";
import MealPlans from "./components/MealPlans";
import GroceryList from "./components/GroceryList";
import BudgetStatus from "./components/BudgetStatus";
import Substitutions from "./components/Substitutions";
import CookingTimeline from "./components/CookingTimeline";
import { generateMealPlan } from "./services/geminiService";
import { ChefHat, Calendar, ShoppingBag, ArrowLeftRight, Clock, AlertTriangle } from "lucide-react";

export default function App() {
  const [apiKey, setApiKey] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [planData, setPlanData] = useState(null);
  const [userInputs, setUserInputs] = useState(null);
  const [activeTab, setActiveTab] = useState("meals");

  // Load API Key from local storage on mount
  useEffect(() => {
    const savedKey = localStorage.getItem("gemini_api_key");
    if (savedKey) {
      setApiKey(savedKey);
    }
  }, []);

  const handleApiKeyChange = (newKey) => {
    setApiKey(newKey);
    if (newKey) {
      localStorage.setItem("gemini_api_key", newKey);
    } else {
      localStorage.removeItem("gemini_api_key");
    }
  };

  const handleFormSubmit = async (formData) => {
    setIsLoading(true);
    setError(null);
    setPlanData(null);
    setUserInputs(formData);

    try {
      const result = await generateMealPlan(formData, apiKey);
      setPlanData(result);
      setActiveTab("meals"); // default tab upon success
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to generate cooking plan. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header apiKey={apiKey} onApiKeyChange={handleApiKeyChange} />

      <main className="app-container">
        {/* Left Side: Planner Form */}
        <section>
          <MealPlannerForm onSubmit={handleFormSubmit} isLoading={isLoading} />
        </section>

        {/* Right Side: Display Results or Welcome Screen */}
        <section>
          {isLoading && <LoadingState />}

          {!isLoading && error && (
            <div className="card" style={{ borderColor: "var(--danger)" }}>
              <h2 className="card-title" style={{ color: "var(--danger)" }}>
                <AlertTriangle size={20} /> Generation Error
              </h2>
              <p style={{ color: "var(--text-main)", marginBottom: "1.5rem", fontSize: "0.95rem" }}>
                {error}
              </p>
              {error.includes("key") && (
                <div style={{ padding: "1rem", backgroundColor: "var(--primary-glow)", borderRadius: "var(--radius-sm)", border: "1px solid var(--border)" }}>
                  <h4 style={{ color: "var(--primary)", marginBottom: "0.5rem", fontWeight: 600 }}>
                    How to fix this:
                  </h4>
                  <ol style={{ paddingLeft: "1.25rem", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                    <li style={{ marginBottom: "0.25rem" }}>
                      Click the <strong>Settings Cog</strong> icon in the top right corner of the header.
                    </li>
                    <li style={{ marginBottom: "0.25rem" }}>
                      Paste a valid <strong>Google Gemini API Key</strong> and click <strong>Save Configuration</strong>.
                    </li>
                    <li>Re-submit the planner form to generate your custom meal schedule.</li>
                  </ol>
                </div>
              )}
            </div>
          )}

          {!isLoading && !error && !planData && (
            <div className="welcome-container">
              <ChefHat size={64} className="welcome-logo" />
              <h2 className="welcome-title">Your Culinary Day, Planned.</h2>
              <p className="welcome-desc">
                Fill out the configuration parameters on the left to generate your custom
                breakfast, lunch, and dinner schedule, budget metrics, grocery lists, and smart ingredient swaps.
              </p>
              {!apiKey && (
                <div
                  style={{
                    backgroundColor: "var(--warning-glow)",
                    border: "1px solid var(--warning)",
                    borderRadius: "var(--radius-md)",
                    padding: "1rem 1.5rem",
                    maxWidth: "460px",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.75rem",
                    textAlign: "left"
                  }}
                >
                  <AlertTriangle size={20} style={{ color: "var(--warning)", flexShrink: 0, marginTop: "0.15rem" }} />
                  <div>
                    <h4 style={{ color: "var(--warning)", fontWeight: 700, fontSize: "0.9rem", marginBottom: "0.25rem" }}>
                      API Key Required
                    </h4>
                    <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                      To start planning meals, configure your Gemini API key in the top-right settings panel. If you have defined <code>VITE_GEMINI_API_KEY</code> in a local <code>.env.local</code> file, the application will use it automatically.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {!isLoading && !error && planData && (
            <div className="card" style={{ padding: "1.5rem" }}>
              {/* Tab Navigation */}
              <div className="tabs-header">
                <button
                  className={`tab-btn ${activeTab === "meals" ? "active" : ""}`}
                  onClick={() => setActiveTab("meals")}
                >
                  <Calendar size={16} /> Meal Plan
                </button>
                <button
                  className={`tab-btn ${activeTab === "grocery" ? "active" : ""}`}
                  onClick={() => setActiveTab("grocery")}
                >
                  <ShoppingBag size={16} /> Grocery & Budget
                </button>
                <button
                  className={`tab-btn ${activeTab === "substitutions" ? "active" : ""}`}
                  onClick={() => setActiveTab("substitutions")}
                >
                  <ArrowLeftRight size={16} /> Substitutions
                </button>
                <button
                  className={`tab-btn ${activeTab === "timeline" ? "active" : ""}`}
                  onClick={() => setActiveTab("timeline")}
                >
                  <Clock size={16} /> Cooking Timeline
                </button>
              </div>

              {/* Tab Content Panels */}
              <div style={{ marginTop: "1rem" }}>
                {activeTab === "meals" && <MealPlans plan={planData} />}
                
                {activeTab === "grocery" && (
                  <>
                    <BudgetStatus
                      budgetAnalysis={planData.budgetAnalysis}
                      userBudget={userInputs.budget}
                    />
                    <GroceryList list={planData.groceryList} />
                  </>
                )}

                {activeTab === "substitutions" && (
                  <Substitutions substitutions={planData.substitutions} />
                )}

                {activeTab === "timeline" && (
                  <CookingTimeline todoList={planData.todoList} />
                )}
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
