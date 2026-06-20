import React from "react";
import { ArrowRight, Info } from "lucide-react";

export default function Substitutions({ substitutions }) {
  if (!substitutions || substitutions.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "2rem", color: "var(--text-secondary)" }}>
        No ingredient substitutions needed for this plan.
      </div>
    );
  }

  return (
    <div>
      <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", marginBottom: "1.25rem", display: "flex", alignItems: "center", gap: "0.25rem" }}>
        <Info size={16} /> Need to adapt? Here are some simple, recommended ingredient substitutions for your recipes:
      </p>

      <div className="substitution-grid">
        {substitutions.map((sub, idx) => (
          <div className="substitution-card" key={idx}>
            <div className="swap-arrows">
              <span className="swap-tag original">{sub.original}</span>
              <ArrowRight size={16} className="swap-arrow-icon" />
              <span className="swap-tag alternative">{sub.alternative}</span>
            </div>
            
            <p className="substitution-reason">
              {sub.reason}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
