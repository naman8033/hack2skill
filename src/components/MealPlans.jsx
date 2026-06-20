import React from "react";
import { Clock, Coffee, Sunrise, Sunset } from "lucide-react";

export default function MealPlans({ plan }) {
  const { breakfast, lunch, dinner } = plan;

  const renderMealCard = (type, data) => {
    if (!data) return null;

    let badgeClass = "meal-badge ";
    let icon = null;

    switch (type) {
      case "breakfast":
        badgeClass += "breakfast";
        icon = <Sunrise size={14} />;
        break;
      case "lunch":
        badgeClass += "lunch";
        icon = <Coffee size={14} />;
        break;
      case "dinner":
        badgeClass += "dinner";
        icon = <Sunset size={14} />;
        break;
      default:
        break;
    }

    return (
      <div className="meal-card" key={type}>
        <span className={badgeClass} style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
          {icon} {type}
        </span>
        <h3 className="meal-card-title">{data.name}</h3>
        <div className="meal-time-info">
          <Clock size={14} /> Ready in {data.cookingTime} mins
        </div>

        <h4 className="meal-section-title">Ingredients</h4>
        <ul className="meal-ingredients-list">
          {data.ingredients?.map((ing, idx) => (
            <li key={idx}>{ing}</li>
          ))}
        </ul>

        <h4 className="meal-section-title">Instructions</h4>
        <ol className="meal-instructions-list">
          {data.instructions?.map((inst, idx) => (
            <li key={idx}>{inst}</li>
          ))}
        </ol>
      </div>
    );
  };

  return (
    <div className="meal-plans-container">
      {renderMealCard("breakfast", breakfast)}
      {renderMealCard("lunch", lunch)}
      {renderMealCard("dinner", dinner)}
    </div>
  );
}
