import React from 'react'
import './Header.css'

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-inner">
        <span className="header-logo">LocalBuka</span>
        <span className="header-tagline">Discover restaurants near you</span>
      </div>
    </header>
  )
}

export default Header
