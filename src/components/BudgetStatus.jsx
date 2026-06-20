import React from "react";
import { AlertCircle, AlertTriangle, CheckCircle, TrendingDown, TrendingUp } from "lucide-react";

export default function BudgetStatus({ budgetAnalysis, userBudget }) {
  if (!budgetAnalysis) return null;

  const { estimatedTotalCost, status, explanation } = budgetAnalysis;
  const targetBudget = Number(userBudget) || 1; // avoid divide by zero
  const percentage = Math.min(Math.round((estimatedTotalCost / targetBudget) * 100), 200);

  let statusClass = "within";
  let statusIcon = <CheckCircle size={32} style={{ color: "var(--success)" }} />;

  if (status === "Slightly Over Budget") {
    statusClass = "slightly";
    statusIcon = <AlertTriangle size={32} style={{ color: "var(--warning)" }} />;
  } else if (status === "Significantly Over Budget") {
    statusClass = "significantly";
    statusIcon = <AlertCircle size={32} style={{ color: "var(--danger)" }} />;
  }

  return (
    <div className="budget-status-card">
      <div className={`budget-badge-container ${statusClass}`}>
        <div style={{ marginBottom: "0.25rem" }}>{statusIcon}</div>
        <div className="budget-gauge-value">${estimatedTotalCost.toFixed(2)}</div>
        <div className="budget-gauge-label">Est. Cost</div>
      </div>

      <div className="budget-details">
        <h3
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "1.25rem",
            color: "var(--primary)",
            marginBottom: "0.75rem",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem"
          }}
        >
          {status === "Within Budget" ? (
            <span style={{ color: "var(--success)", display: "flex", alignItems: "center", gap: "0.25rem" }}>
              <TrendingDown size={18} /> Within Budget
            </span>
          ) : (
            <span
              style={{
                color: status === "Slightly Over Budget" ? "var(--warning)" : "var(--danger)",
                display: "flex",
                alignItems: "center",
                gap: "0.25rem"
              }}
            >
              <TrendingUp size={18} /> {status}
            </span>
          )}
        </h3>

        <div className="budget-comparison-row">
          <span>Target Budget:</span>
          <span className="budget-comparison-val">${targetBudget.toFixed(2)}</span>
        </div>
        <div className="budget-comparison-row">
          <span>Estimated Grocery Cost:</span>
          <span className="budget-comparison-val">${estimatedTotalCost.toFixed(2)}</span>
        </div>

        <div className="budget-progress-bar">
          <div
            className={`budget-progress-fill ${statusClass}`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>

        <p className="budget-explanation">“ {explanation} ”</p>
      </div>
    </div>
  );
}
