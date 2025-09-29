import React from 'react';

interface Meal {
  id: number;
  name: string;
  description: string;
  price: number;
}

interface MealListProps {
  meals: Meal[];
  onAddToCart: (meal: Meal) => void;
}

const MealList: React.FC<MealListProps> = ({ meals, onAddToCart }) => {
  return (
    <div className="meal-list">
      {meals.map(meal => (
        <div key={meal.id} className="meal-item">
          <div className="meal-info">
            <h3>{meal.name}</h3>
            <p className="description">{meal.description}</p>
            <p className="price">€{meal.price.toFixed(2)}</p>
          </div>
          <div className="meal-actions">
            <button onClick={() => onAddToCart(meal)}>+ Aggiungi</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MealList;