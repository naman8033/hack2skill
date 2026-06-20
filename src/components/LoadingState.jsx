import React, { useState, useEffect } from "react";

const LOADING_STEPS = [
  "Inventorying ingredients in your pantry...",
  "Searching recipe databases for matching meal ideas...",
  "Formatting custom breakfast, lunch, and dinner plans...",
  "Calculating local ingredient market costs...",
  "Comparing grocery estimations against your budget...",
  "Drafting a chronological cooking timeline for your day...",
  "Adding smart ingredient substitutions..."
];

export default function LoadingState() {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % LOADING_STEPS.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="card loading-overlay">
      <div className="sizzle-pan-container">
        <div className="sizzle-food"></div>
        <div className="sizzle-pan"></div>
        <div className="sizzle-steam steam-1"></div>
        <div className="sizzle-steam steam-2"></div>
        <div className="sizzle-steam steam-3"></div>
      </div>
      
      <h3 style={{ fontFamily: "var(--font-serif)", color: "var(--primary)", marginBottom: "0.5rem", fontSize: "1.5rem" }}>
        Chef Gemini is Cooking...
      </h3>
      
      <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", minHeight: "24px", fontStyle: "italic" }}>
        {LOADING_STEPS[stepIndex]}
      </p>
    </div>
  );
}
