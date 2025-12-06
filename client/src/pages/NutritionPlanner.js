import React, { useState } from 'react';
import { Apple, Utensils, Droplets, Flame, TrendingUp, Calendar, Plus, Target, Sparkles } from 'lucide-react';
import './NutritionPlanner.css';

const todaysMeals = [
  { id: 1, meal: 'Breakfast', time: '8:00 AM', food: 'Oatmeal with berries', calories: 350 },
  { id: 2, meal: 'Snack', time: '10:30 AM', food: 'Apple & almonds', calories: 180 },
  { id: 3, meal: 'Lunch', time: '1:00 PM', food: 'Grilled chicken salad', calories: 450 },
  { id: 4, meal: 'Snack', time: '4:00 PM', food: 'Greek yogurt', calories: 120 },
];

const nutritionGoals = [
  { label: 'Calories', current: 1100, goal: 2000, unit: 'kcal', color: 'primary' },
  { label: 'Protein', current: 65, goal: 100, unit: 'g', color: 'rose' },
  { label: 'Carbs', current: 120, goal: 250, unit: 'g', color: 'amber' },
  { label: 'Fat', current: 35, goal: 65, unit: 'g', color: 'violet' },
  { label: 'Water', current: 5, goal: 8, unit: 'glasses', color: 'cyan' },
];

function NutritionPlanner() {
  return (
    <div className="nutrition-planner">
      <div className="page-header">
        <h1>Nutrition Planner</h1>
        <p>AI-powered meal planning and nutrition tracking</p>
      </div>

      {/* Daily Goals */}
      <div className="goals-section">
        <h2>Today's Progress</h2>
        <div className="goals-grid">
          {nutritionGoals.map((goal, index) => (
            <div key={index} className={`goal-card ${goal.color}`}>
              <div className="goal-header">
                <span className="goal-label">{goal.label}</span>
                <span className="goal-value">{goal.current}/{goal.goal} {goal.unit}</span>
              </div>
              <div className="goal-bar">
                <div 
                  className="goal-progress" 
                  style={{ width: `${Math.min((goal.current / goal.goal) * 100, 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Today's Meals */}
      <div className="meals-section">
        <div className="section-header">
          <h2>Today's Meals</h2>
          <button 
            className="btn btn-primary"
            onClick={() => {
              const meal = prompt('Enter meal name:');
              const calories = prompt('Enter calories:');
              if (meal && calories) {
                alert(`Meal logged:\n${meal}\n${calories} kcal\n\nGreat job tracking your nutrition!`);
              }
            }}
          >
            <Plus size={18} />
            Log Meal
          </button>
        </div>
        <div className="meals-list">
          {todaysMeals.map((meal) => (
            <div key={meal.id} className="meal-card">
              <div className="meal-time">
                <Utensils size={18} />
                <div>
                  <span className="meal-type">{meal.meal}</span>
                  <span className="meal-hour">{meal.time}</span>
                </div>
              </div>
              <div className="meal-food">{meal.food}</div>
              <div className="meal-calories">
                <Flame size={14} />
                {meal.calories} kcal
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Meal Suggestions */}
      <div className="ai-suggestions">
        <div className="ai-header">
          <Sparkles size={24} />
          <div>
            <h3>AI Meal Suggestions</h3>
            <p>Personalized recommendations based on your health goals</p>
          </div>
        </div>
        <div className="suggestions-grid">
          <div className="suggestion-card">
            <div className="suggestion-image">🥗</div>
            <h4>Mediterranean Bowl</h4>
            <p>420 kcal • 25g protein</p>
            <span className="suggestion-tag">High Protein</span>
          </div>
          <div className="suggestion-card">
            <div className="suggestion-image">🍳</div>
            <h4>Veggie Omelette</h4>
            <p>280 kcal • 18g protein</p>
            <span className="suggestion-tag">Low Carb</span>
          </div>
          <div className="suggestion-card">
            <div className="suggestion-image">🥑</div>
            <h4>Avocado Toast</h4>
            <p>350 kcal • 12g protein</p>
            <span className="suggestion-tag">Healthy Fats</span>
          </div>
        </div>
      </div>

      {/* Water Tracker */}
      <div className="water-tracker">
        <h3>Water Intake</h3>
        <div className="water-glasses">
          {[...Array(8)].map((_, i) => (
            <button key={i} className={`water-glass ${i < 5 ? 'filled' : ''}`}>
              <Droplets size={20} />
            </button>
          ))}
        </div>
        <p>5 of 8 glasses completed</p>
      </div>
    </div>
  );
}

export default NutritionPlanner;

