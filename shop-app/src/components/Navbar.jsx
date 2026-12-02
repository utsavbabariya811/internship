import React from 'react'
import { NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Navbar() {
  const { itemCount } = useCart()

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <NavLink to="/" className="brand">
          Mercado<span className="brand-dot">.</span>
        </NavLink>
        <nav className="nav-links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Shop
          </NavLink>
          <NavLink to="/cart" className="cart-pill">
            Cart <span className="count">{itemCount}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
