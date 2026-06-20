import React, { useState } from "react";
import { Sparkles, Users, DollarSign, Clock, HelpCircle, Utensils, Target, CalendarDays } from "lucide-react";

export default function MealPlannerForm({ onSubmit, isLoading }) {
  const [formData, setFormData] = useState({
    numPeople: 2,
    budget: 30,
    dietaryPreference: "Vegetarian",
    cookingTime: 60,
    ingredients: "",
    mealGoal: "Balanced Diet",
    dayContext: "Work from home"
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "numPeople" || name === "budget" || name === "cookingTime"
        ? Number(value)
        : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.numPeople <= 0) return alert("Please specify 1 or more people.");
    if (formData.budget <= 0) return alert("Please specify a valid daily budget.");
    if (formData.cookingTime <= 0) return alert("Please specify available cooking time.");
    onSubmit(formData);
  };

  return (
    <div className="card">
      <h2 className="card-title">
        <Sparkles size={20} style={{ color: "var(--secondary)" }} /> Configure Plan
      </h2>

      <form onSubmit={handleSubmit}>
        {/* Number of People */}
        <div className="form-group">
          <label className="form-label" htmlFor="numPeople" style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
            <Users size={16} /> Number of People
          </label>
          <input
            type="number"
            id="numPeople"
            name="numPeople"
            min="1"
            max="20"
            className="form-control"
            value={formData.numPeople}
            onChange={handleChange}
            required
          />
        </div>

        {/* Budget */}
        <div className="form-group">
          <label className="form-label" htmlFor="budget" style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
            <DollarSign size={16} /> Daily Grocery Budget (USD)
          </label>
          <input
            type="number"
            id="budget"
            name="budget"
            min="1"
            className="form-control"
            value={formData.budget}
            onChange={handleChange}
            required
          />
        </div>

        {/* Dietary Preference */}
        <div className="form-group">
          <label className="form-label" htmlFor="dietaryPreference" style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
            <Utensils size={16} /> Dietary Preference
          </label>
          <select
            id="dietaryPreference"
            name="dietaryPreference"
            className="form-control"
            value={formData.dietaryPreference}
            onChange={handleChange}
          >
            <option value="Vegetarian">Vegetarian</option>
            <option value="Vegan">Vegan</option>
            <option value="Non-Vegetarian">Non-Vegetarian</option>
          </select>
        </div>

        {/* Cooking Time */}
        <div className="form-group">
          <label className="form-label" htmlFor="cookingTime" style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
            <Clock size={16} /> Available Cooking Time (mins)
          </label>
          <input
            type="number"
            id="cookingTime"
            name="cookingTime"
            min="5"
            max="480"
            className="form-control"
            value={formData.cookingTime}
            onChange={handleChange}
            required
          />
        </div>

        {/* Available Ingredients */}
        <div className="form-group">
          <label className="form-label" htmlFor="ingredients" style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
            <HelpCircle size={16} /> Ingredients at Home
          </label>
          <textarea
            id="ingredients"
            name="ingredients"
            className="form-control"
            placeholder="e.g. Tomato, onions, rice, pasta, olive oil..."
            value={formData.ingredients}
            onChange={handleChange}
            rows={3}
          />
        </div>

        {/* Meal Goal */}
        <div className="form-group">
          <label className="form-label" htmlFor="mealGoal" style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
            <Target size={16} /> Meal Goal
          </label>
          <select
            id="mealGoal"
            name="mealGoal"
            className="form-control"
            value={formData.mealGoal}
            onChange={handleChange}
          >
            <option value="Balanced Diet">Balanced Diet</option>
            <option value="High Protein">High Protein</option>
            <option value="Weight Loss">Weight Loss</option>
            <option value="Quick Meals">Quick Meals</option>
          </select>
        </div>

        {/* Smart Day Context */}
        <div className="form-group">
          <label className="form-label" htmlFor="dayContext" style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
            <CalendarDays size={16} /> Smart Day Context
          </label>
          <select
            id="dayContext"
            name="dayContext"
            className="form-control"
            value={formData.dayContext}
            onChange={handleChange}
          >
            <option value="Work from home">Work from home</option>
            <option value="Office day">Office day</option>
            <option value="Busy day">Busy day</option>
            <option value="Gym day">Gym day</option>
            <option value="Weekend">Weekend</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary" disabled={isLoading} style={{ marginTop: "1rem" }}>
          {isLoading ? "Generating Schedule..." : "Create Cooking Plan"}
        </button>
      </form>
    </div>
  );
}
