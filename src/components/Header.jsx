import React, { useState } from "react";
import { ChefHat, Settings, Key, X, Check, RefreshCw } from "lucide-react";

export default function Header({ apiKey, onApiKeyChange }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tempKey, setTempKey] = useState(apiKey);
  const [successMsg, setSuccessMsg] = useState("");

  const handleSave = (e) => {
    e.preventDefault();
    onApiKeyChange(tempKey);
    setSuccessMsg("API Key saved successfully!");
    setTimeout(() => {
      setSuccessMsg("");
      setIsModalOpen(false);
    }, 1200);
  };

  const handleClear = () => {
    setTempKey("");
    onApiKeyChange("");
    setSuccessMsg("API Key cleared. Using environment default if set.");
    setTimeout(() => {
      setSuccessMsg("");
    }, 2000);
  };

  return (
    <>
      <header className="glass-header">
        <div className="glass-header-content">
          <div className="logo-container">
            <ChefHat size={32} className="logo-icon" />
            <h1 className="logo-text">
              Smart<span>Cooking</span>Planner
            </h1>
          </div>

          <button
            onClick={() => {
              setTempKey(apiKey);
              setIsModalOpen(true);
            }}
            className="btn-icon-only"
            title="Configure Gemini API Key"
            id="settings-btn"
          >
            <Settings size={20} />
          </button>
        </div>
      </header>

      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontFamily: "var(--font-serif)", color: "var(--primary)" }}>
                <Key size={22} style={{ color: "var(--secondary)" }} /> API Configuration
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="modal-close">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave}>
              <div className="form-group">
                <label className="form-label" htmlFor="api-key-input">
                  Google Gemini API Key
                </label>
                <input
                  type="password"
                  id="api-key-input"
                  className="form-control"
                  placeholder="Paste your Gemini API Key here..."
                  value={tempKey}
                  onChange={(e) => setTempKey(e.target.value)}
                />
                <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginTop: "0.5rem" }}>
                  Your key is saved locally in your browser and never sent to any server except the official Google Gemini API.
                </p>
              </div>

              {successMsg && (
                <div
                  style={{
                    backgroundColor: "var(--success-glow)",
                    color: "var(--success)",
                    padding: "0.75rem",
                    borderRadius: "var(--radius-sm)",
                    marginBottom: "1rem",
                    fontSize: "0.85rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    fontWeight: 600
                  }}
                >
                  <Check size={16} /> {successMsg}
                </div>
              )}

              <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ flex: 1 }}
                  onClick={handleClear}
                >
                  Clear Key
                </button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  Save Configuration
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
