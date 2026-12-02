import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart()

  if (cart.length === 0) {
    return (
      <div className="wrap">
        <div className="empty-cart">
          <p className="eyebrow" style={{ textAlign: 'center' }}>Your cart</p>
          <h1 className="page-title" style={{ marginBottom: 14 }}>It's empty in here</h1>
          <p>Nothing added yet. Go find something worth tagging.</p>
          <Link to="/" className="btn btn-primary">Browse products</Link>
        </div>
      </div>
    )
  }

  const shipping = totalPrice > 50 ? 0 : 5.99
  const grandTotal = totalPrice + shipping

  return (
    <div className="wrap">
      <div className="page-header">
        <p className="eyebrow">Your selections</p>
        <h1 className="page-title">Cart</h1>
      </div>

      <div className="cart-layout">
        <div>
          {cart.map((item) => (
            <div className="cart-row" key={item.id}>
              <img src={item.image} alt={item.title} />
              <div>
                <div className="cart-row-title">{item.title}</div>
                <div className="cart-row-unit">${item.price.toFixed(2)} each</div>
              </div>
              <div className="stepper cart-row-qty">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  aria-label={`Decrease quantity of ${item.title}`}
                >
                  −
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  aria-label={`Increase quantity of ${item.title}`}
                >
                  +
                </button>
              </div>
              <div className="cart-row-total">${(item.price * item.quantity).toFixed(2)}</div>
              <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                Remove
              </button>
            </div>
          ))}

          <div style={{ paddingTop: 18 }}>
            <button className="btn btn-ghost" onClick={clearCart}>
              Clear cart
            </button>
          </div>
        </div>

        <div className="summary">
          <h3>Order summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>${grandTotal.toFixed(2)}</span>
          </div>
          <button className="btn btn-primary btn-full" style={{ marginTop: 16 }}>
            Checkout
          </button>
        </div>
      </div>
    </div>
  )
}
