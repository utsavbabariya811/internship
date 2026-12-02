import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <div className="card">
      <Link to={`/product/${product.id}`}>
        <div className="card-img">
          <img src={product.image} alt={product.title} loading="lazy" />
        </div>
      </Link>
      <div className="card-body">
        <span className="card-category">{product.category}</span>
        <Link to={`/product/${product.id}`}>
          <h3 className="card-title">{product.title}</h3>
        </Link>
        <div className="card-foot">
          <span className="tag">${product.price.toFixed(2)}</span>
          <button
            className="btn btn-primary"
            onClick={() => addToCart(product)}
            aria-label={`Add ${product.title} to cart`}
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  )
}
