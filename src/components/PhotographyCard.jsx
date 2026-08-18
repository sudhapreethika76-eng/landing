import React from 'react';

const PhotographyCard = ({ category, isActive, onClick }) => {
  return (
    <div 
      className={`travel-card ${isActive ? 'active' : ''}`}
      onClick={onClick}
    >
      <div className="travel-card-img-wrapper">
        <img 
          src={category.image} 
          alt={category.title} 
          className="travel-card-img" 
          draggable="false"
        />
        <div className="travel-card-overlay" />
      </div>
      <div className="travel-card-content">
        <h3 className="travel-card-title">{category.shortTitle || category.title}</h3>
        <p className="travel-card-snippet">{category.snippet}</p>
        <span className="travel-card-price">{category.price}</span>
      </div>
    </div>
  );
};

export default PhotographyCard;
