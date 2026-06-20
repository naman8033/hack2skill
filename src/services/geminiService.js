/**
 * Service to interact with the Google Gemini API.
 * Uses the v1beta API endpoint with responseMimeType to enforce JSON output.
 */

// Schema definition matching the requested output format
const responseSchema = {
  type: "object",
  properties: {
    breakfast: {
      type: "object",
      properties: {
        name: { type: "string" },
        cookingTime: { type: "number", description: "Time in minutes" },
        ingredients: {
          type: "array",
          items: { type: "string" }
        },
        instructions: {
          type: "array",
          items: { type: "string" }
        }
      },
      required: ["name", "cookingTime", "ingredients", "instructions"]
    },
    lunch: {
      type: "object",
      properties: {
        name: { type: "string" },
        cookingTime: { type: "number", description: "Time in minutes" },
        ingredients: {
          type: "array",
          items: { type: "string" }
        },
        instructions: {
          type: "array",
          items: { type: "string" }
        }
      },
      required: ["name", "cookingTime", "ingredients", "instructions"]
    },
    dinner: {
      type: "object",
      properties: {
        name: { type: "string" },
        cookingTime: { type: "number", description: "Time in minutes" },
        ingredients: {
          type: "array",
          items: { type: "string" }
        },
        instructions: {
          type: "array",
          items: { type: "string" }
        }
      },
      required: ["name", "cookingTime", "ingredients", "instructions"]
    },
    groceryList: {
      type: "array",
      description: "List of missing ingredients that need to be purchased, categorized.",
      items: {
        type: "object",
        properties: {
          name: { type: "string" },
          category: {
            type: "string",
            enum: ["Vegetables", "Dairy", "Protein", "Pantry"]
          },
          estimatedCost: { type: "number", description: "Estimated cost of this grocery item in USD" }
        },
        required: ["name", "category", "estimatedCost"]
      }
    },
    substitutions: {
      type: "array",
      description: "Alternative options for key ingredients in the recipes.",
      items: {
        type: "object",
        properties: {
          original: { type: "string" },
          alternative: { type: "string" },
          reason: { type: "string" }
        },
        required: ["original", "alternative", "reason"]
      }
    },
    budgetAnalysis: {
      type: "object",
      properties: {
        estimatedTotalCost: { type: "number", description: "Sum of estimated costs of items in the grocery list" },
        status: {
          type: "string",
          enum: ["Within Budget", "Slightly Over Budget", "Significantly Over Budget"]
        },
        explanation: { type: "string", description: "Brief explanation of how the cost fits within user budget" }
      },
      required: ["estimatedTotalCost", "status", "explanation"]
    },
    todoList: {
      type: "array",
      description: "Chronological step-by-step tasks for cooking throughout the day",
      items: {
        type: "object",
        properties: {
          time: { type: "string", description: "E.g. 8:00 AM, 12:30 PM, etc." },
          task: { type: "string", description: "Task description, e.g., 'Prep vegetables for lunch'" }
        },
        required: ["time", "task"]
      }
    }
  },
  required: [
    "breakfast",
    "lunch",
    "dinner",
    "groceryList",
    "substitutions",
    "budgetAnalysis",
    "todoList"
  ]
};

/**
 * Generates a meal plan based on user inputs.
 * @param {Object} params Input parameters
 * @param {number} params.numPeople Number of people to plan for
 * @param {number} params.budget Budget for the day in USD
 * @param {string} params.dietaryPreference Vegetarian, Vegan, Non-Vegetarian
 * @param {number} params.cookingTime Cooking time in minutes
 * @param {string} params.ingredients Available ingredients at home
 * @param {string} params.mealGoal High Protein, Weight Loss, Balanced Diet, Quick Meals
 * @param {string} [customApiKey] User provided Gemini API Key
 */
export async function generateMealPlan(params, customApiKey = "") {
  // Determine which API key to use (custom key takes precedence)
  const apiKey = customApiKey.trim() || import.meta.env.VITE_GEMINI_API_KEY || "";

  if (!apiKey) {
    throw new Error(
      "Gemini API key is missing. Please configure it in the settings panel or set VITE_GEMINI_API_KEY in your .env.local file."
    );
  }

  const {
    numPeople,
    budget,
    dietaryPreference,
    cookingTime,
    ingredients,
    mealGoal,
    dayContext
  } = params;

  // Build the detailed prompt for the model
  const prompt = `
You are a professional chef and meal planner. Help me generate a personalized cooking plan for today.

Here are the user inputs:
- Number of people to cook for: ${numPeople}
- Total budget for grocery purchases today: $${budget} USD
- Dietary preference: ${dietaryPreference}
- Available cooking time: ${cookingTime} minutes
- Available ingredients at home: "${ingredients || "None"}"
- Meal goal: ${mealGoal}
- Smart Day Context: ${dayContext}

Please perform the following operations:
1. Meal Planning: Design a Breakfast, Lunch, and Dinner plan. Ensure all meals strictly respect the dietary preference of "${dietaryPreference}" and align with the goal of "${mealGoal}". Also ensure the total cooking time does not exceed the available cooking time of ${cookingTime} minutes.
   - Crucially, adjust the complexity and type of recipes based on the Smart Day Context: "${dayContext}".
     - If "Work from home", suggest meals that can simmer in the background or are easy to assemble during brief breaks.
     - If "Office day", focus on rapid breakfast options, portable/lunchbox-friendly lunches, and standard dinners, with prep/cooking timed before or after work hours.
     - If "Busy day", prioritize ultra-quick, minimal-cleanup, and simple recipes.
     - If "Gym day", focus on higher protein, muscle-recovery dishes, timed around physical workouts.
     - If "Weekend", allow for slightly more creative or complex dishes within your constraints.
2. Grocery Detection: Identify which ingredients are required for these three meals but are NOT in the list of available ingredients at home ("${ingredients}"). Adjust grocery requirements to prefer simpler items on busy days or richer items on weekends.
3. Grocery Categorization & Cost: Place these missing ingredients in a shopping list. Categorize each item as one of: Vegetables, Dairy, Protein, Pantry. Estimate a realistic cost in USD for each item.
4. Ingredient Substitutions: For at least 3 important ingredients used in these recipes, suggest a suitable alternative and the reason (e.g. to make it vegan, to save cost, or to make it healthier).
5. Budget Feasibility Logic:
   - Calculate the sum of the estimated costs for all missing ingredients in the grocery list.
   - Compare the total estimated cost against the user's budget of $${budget}.
   - Determine the status:
     - "Within Budget" (if total estimated cost <= budget)
     - "Slightly Over Budget" (if total estimated cost is between budget and 1.25 * budget)
     - "Significantly Over Budget" (if total estimated cost > 1.25 * budget)
   - Write a friendly explanation of the budget outcome.
6. Cooking To-Do List: Generate a step-by-step cooking schedule/timeline for the day. Make sure you adjust this timeline according to the Smart Day Context: "${dayContext}". For example, for an "Office day" or "Gym day", schedule chores, preps, and cooking blocks around working or workout hours.
   Ensure the times are chronological and make sense.

Return the result strictly as a single JSON object matching the requested schema. Do not include markdown code blocks or explanations outside of the JSON.
`;

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${apiKey}`;
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ],
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: responseSchema
        }
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage = errorData.error?.message || `HTTP error ${response.status}`;
      throw new Error(`Gemini API Error: ${errorMessage}`);
    }

    const data = await response.json();
    const textResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!textResponse) {
      throw new Error("Empty response received from Gemini API.");
    }

    // Parse the generated JSON response
    const parsedData = JSON.parse(textResponse);
    return parsedData;

  } catch (error) {
    console.error("Error in generateMealPlan:", error);
    throw error;
  }
}
