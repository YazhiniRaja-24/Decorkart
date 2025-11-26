import React from 'react';
import './Reviewcard.css';

const ReviewCard = ({ review }) => {
  return (
    <div className="review-card">
      <div className="review-header">
        <strong>{review.name}</strong> • <span>{review.date}</span>
      </div>
      <p className="review-content">{review.content}</p>
    </div>
  );
};

export default ReviewCard;
