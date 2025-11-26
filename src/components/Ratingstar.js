import React from 'react';
import './Ratingstar.css';

const RatingStar = ({ rating }) => {
  const stars = [];

  for (let i = 1; i <= 5; i++) {
    stars.push(
      <span key={i} className={i <= rating ? 'star filled' : 'star'}>★</span>
    );
  }

  return <div className="rating-star">{stars}</div>;
};

export default RatingStar;
