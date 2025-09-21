import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import './Cart.css';

const Cart: React.FC = () => {
  const { cartItems, updateQuantity, removeFromCart, getTotalPrice } = useCart();


  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart">
        {/* Hero Section */}
        <section className="hero">
          <div className="container">
            <h1 className="hero-title">Shopping Cart</h1>
            <nav className="breadcrumb">
              <Link to="/">Home</Link>
              <span className="breadcrumb-separator">&gt;</span>
              <span className="breadcrumb-current">Cart</span>
            </nav>
          </div>
        </section>

        {/* Empty Cart */}
        <section className="empty-cart">
          <div className="container">
            <div className="empty-cart-content">
              <h2>Your cart is empty</h2>
              <p>Looks like you haven't added any items to your cart yet.</p>
              <Link to="/shop" className="btn btn-primary">
                Continue Shopping
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="cart">
      {/* Hero Section */}
      <section className="cart-hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-icon">▲</div>
            <h1 className="hero-title">Cart</h1>
            <nav className="breadcrumb">
              <Link to="/" className="breadcrumb-link">Home</Link>
              <span className="breadcrumb-separator">&gt;</span>
              <span className="breadcrumb-current">Cart</span>
            </nav>
          </div>
        </div>
      </section>

      {/* Cart Content */}
      <section className="cart-content">
        <div className="container">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <h2>Your cart is empty</h2>
              <p>Looks like you haven't added any items to your cart yet.</p>
              <Link to="/shop" className="btn btn-primary">
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="cart-layout">
              {/* Cart Items */}
              <div className="cart-items">
                <div className="cart-table">
                  <div className="table-header">
                    <div className="header-cell">Product</div>
                    <div className="header-cell">Price</div>
                    <div className="header-cell">Quantity</div>
                    <div className="header-cell">Subtotal</div>
                    <div className="header-cell">Action</div>
                  </div>

                  <div className="table-body">
                    {cartItems.map((item) => (
                      <div key={item.id} className="table-row">
                        <div className="cell product-cell">
                          <div className="product-info">
                            <img 
                              src={item.image} 
                              alt={item.name}
                              className="product-image"
                            />
                            <div className="product-details">
                              <h3 className="product-name">{item.name}</h3>
                              {item.size && (
                                <p className="product-variant">Size: {item.size}</p>
                              )}
                              {item.color && (
                                <p className="product-variant">Color: {item.color}</p>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="cell price-cell">
                          <span className="price">{formatPrice(item.price)}</span>
                        </div>

                        <div className="cell quantity-cell">
                          <div className="quantity-controls">
                            <button
                              className="quantity-btn"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                            >
                              <Minus size={16} />
                            </button>
                            <span className="quantity-value">{item.quantity}</span>
                            <button
                              className="quantity-btn"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                        </div>

                        <div className="cell subtotal-cell">
                          <span className="subtotal">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>

                        <div className="cell action-cell">
                          <button
                            className="remove-btn"
                            onClick={() => removeFromCart(item.id)}
                            title="Remove item"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Cart Summary */}
              <div className="cart-summary">
                <div className="summary-card">
                  <h3 className="summary-title">Cart Totals</h3>
                  
                  <div className="summary-row">
                    <span className="summary-label">Subtotal</span>
                    <span className="summary-value">{formatPrice(getTotalPrice())}</span>
                  </div>

                  <div className="summary-row total">
                    <span className="summary-label">Total</span>
                    <span className="summary-value">{formatPrice(getTotalPrice())}</span>
                  </div>

                  <Link to="/checkout" className="btn btn-primary btn-lg checkout-btn">
                    Check Out
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Cart;
