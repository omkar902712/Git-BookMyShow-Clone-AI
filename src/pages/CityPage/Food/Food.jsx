import React from 'react';
import './Food.css';

const Food = () => {
  const items = [
    { id: 'food_1', title: 'Popcorn Combo', desc: 'Classic butter popcorn with drink.', price: '₹299' },
    { id: 'food_2', title: 'Nachos & Salsa', desc: 'Crispy nachos with cheese salsa.', price: '₹249' },
    { id: 'food_3', title: 'Ice Cream', desc: 'Chocolate or vanilla scoop.', price: '₹149' },
  ];

  return (
    <div className="bms-food-page min-h-screen bg-gray-100 pb-16">
      <div className="bms-section-header">
        <h1>Food & Combos</h1>
        <p>Snacks and combos ready for your movie outing.</p>
      </div>

      <div className="bms-food-grid">
        {items.map((item) => (
          <div key={item.id} className="bms-food-card">
            <h2>{item.title}</h2>
            <p>{item.desc}</p>
            <span>{item.price}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Food;
