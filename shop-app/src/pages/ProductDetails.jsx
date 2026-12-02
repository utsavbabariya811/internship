import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [qty, setQty] = useState(1)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setQty(1)
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Product not found')
        return res.json()
      })
      .then((data) => {
        if (!cancelled) {
          setProduct(data)
          setError(null)
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [id])

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) {
      addToCart(product)
    }
    navigate('/cart')
  }

  if (loading) return <div className="wrap"><p className="state-msg">Loading product…</p></div>
  if (error || !product)
    return (
      <div className="wrap">
        <p className="state-msg">Couldn't load this product{error ? `: ${error}` : ''}.</p>
      </div>
    )

  return (
    <div className="wrap">
      <div style={{ paddingTop: 24 }}>
        <Link to="/" className="back-link">&larr; Back to shop</Link>
      </div>
      <div className="detail">
        <div className="detail-img">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="detail-info">
          <span className="card-category">{product.category}</span>
          <h1>{product.title}</h1>
          {product.rating && (
            <p className="rating">
              ★ {product.rating.rate} · {product.rating.count} reviews
            </p>
          )}
          <p className="detail-price">${product.price.toFixed(2)}</p>
          <p className="detail-desc">{product.description}</p>

          <div className="detail-actions">
            <div className="stepper">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">+</button>
            </div>
            <button className="btn btn-primary" onClick={handleAddToCart}>
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
