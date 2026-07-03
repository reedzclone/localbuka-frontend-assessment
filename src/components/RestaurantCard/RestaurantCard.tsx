import React from 'react'
import type { Restaurant } from '../../types'
import './RestaurantCard.css'

interface RestaurantCardProps {
  restaurant: Restaurant
}

const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
  const { name, cuisineType, rating, photoUrl, tags, isFavorited } = restaurant

  return (
    <div className="restaurant-card">
      <div className="restaurant-card-image-wrapper">
        <img
          className="restaurant-card-image"
          src={photoUrl}
          alt={name}
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src =
              'https://placehold.co/400x220/e5e5e5/9ca3af?text=No+Image'
          }}
        />
        <button
          className={`restaurant-card-favorite-btn${isFavorited ? ' restaurant-card-favorite-btn--active' : ''}`}
          aria-label={isFavorited ? 'Remove from favourites' : 'Add to favourites'}
          type="button"
        >
          {isFavorited ? '♥' : '♡'}
        </button>
      </div>

      <div className="restaurant-card-body">
        <div className="restaurant-card-header">
          <h3 className="restaurant-card-title">{name}</h3>
          <span className="restaurant-card-rating">{rating.toFixed(1)} ★</span>
        </div>
        <p className="restaurant-card-cuisine">{cuisineType}</p>
        <div className="restaurant-card-tags">
          {tags.map((tag) => (
            <span key={tag} className="restaurant-card-tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RestaurantCard
