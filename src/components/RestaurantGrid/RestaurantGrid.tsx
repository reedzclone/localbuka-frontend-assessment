import React from 'react'
import type { Restaurant } from '../../types'
import RestaurantCard from '../RestaurantCard/RestaurantCard'
import './RestaurantGrid.css'

interface RestaurantGridProps {
  restaurants: Restaurant[]
}

const RestaurantGrid: React.FC<RestaurantGridProps> = ({ restaurants }) => {
  return (
    <section className="restaurant-grid-container">
      <h2 className="restaurant-grid-heading">Restaurants</h2>
      <div className="restaurant-grid">
        {restaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
    </section>
  )
}

export default RestaurantGrid
