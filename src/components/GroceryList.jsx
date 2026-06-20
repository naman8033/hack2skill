import React, { useState } from "react";
import { CheckSquare, Square } from "lucide-react";

export default function GroceryList({ list }) {
  const [checkedItems, setCheckedItems] = useState({});

  if (!list || list.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "2rem", color: "var(--text-secondary)" }}>
        No missing ingredients detected! You are fully stocked.
      </div>
    );
  }

  const handleToggle = (itemName) => {
    setCheckedItems((prev) => ({
      ...prev,
      [itemName]: !prev[itemName]
    }));
  };

  // Group items by category
  const categories = ["Vegetables", "Dairy", "Protein", "Pantry"];
  const grouped = list.reduce((acc, item) => {
    const cat = item.category || "Pantry";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {});

  return (
    <div className="grocery-grid">
      {categories.map((category) => {
        const items = grouped[category] || [];
        if (items.length === 0) return null;

        return (
          <div className="grocery-category-card" key={category}>
            <div className="grocery-category-header">
              <span>{category}</span>
              <span className="grocery-category-count">{items.length}</span>
            </div>

            <div className="grocery-items-list">
              {items.map((item, idx) => {
                const isChecked = !!checkedItems[item.name];
                return (
                  <label key={idx} className="grocery-checkbox-label">
                    <input
                      type="checkbox"
                      className="grocery-checkbox"
                      checked={isChecked}
                      onChange={() => handleToggle(item.name)}
                    />
                    <span className={isChecked ? "checked-item" : ""}>
                      {item.name}
                    </span>
                    <span className="grocery-item-cost">
                      ${item.estimatedCost.toFixed(2)}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
