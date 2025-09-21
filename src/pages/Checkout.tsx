import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import './Checkout.css';

const Checkout: React.FC = () => {
  const { cartItems, getTotalPrice, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderId, setOrderId] = useState<string>('');
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    companyName: '',
    country: 'Sri Lanka',
    streetAddress: '',
    city: '',
    province: 'Western Province',
    zipCode: '',
    phone: '',
    email: '',
    additionalInfo: '',
    paymentMethod: 'bank-transfer'
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const countries = [
    'Sri Lanka',
    'United States',
    'United Kingdom',
    'Canada',
    'Australia',
    'Germany',
    'France',
    'Japan'
  ];

  const provinces = [
    'Western Province',
    'Central Province',
    'Southern Province',
    'Northern Province',
    'Eastern Province',
    'North Western Province',
    'North Central Province',
    'Uva Province',
    'Sabaragamuwa Province'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.streetAddress.trim()) {
      newErrors.streetAddress = 'Street address is required';
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }

    if (!formData.zipCode.trim()) {
      newErrors.zipCode = 'ZIP code is required';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    if (cartItems.length === 0) {
      setErrors({ general: 'Your cart is empty. Please add items before checkout.' });
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call for order placement
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate order ID
      const newOrderId = `ORD-${Date.now()}`;
      setOrderId(newOrderId);
      
      // Clear the cart after successful order
      clearCart();
      
      // Show success state
      setOrderSuccess(true);
      
    } catch (error) {
      setErrors({ general: 'Failed to place order. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const subtotal = getTotalPrice();
  const total = subtotal; // No tax or shipping for now

  // Redirect to home if cart is empty
  if (cartItems.length === 0 && !orderSuccess) {
    return (
      <div className="checkout">
        <section className="checkout-hero">
          <div className="container">
            <div className="hero-content">
              <div className="hero-icon">▲</div>
              <h1 className="hero-title">Checkout</h1>
              <nav className="breadcrumb">
                <Link to="/" className="breadcrumb-link">Home</Link>
                <span className="breadcrumb-separator">&gt;</span>
                <span className="breadcrumb-current">Checkout</span>
              </nav>
            </div>
          </div>
        </section>
        <section className="empty-cart">
          <div className="container">
            <div className="empty-cart-content">
              <h2>Your cart is empty</h2>
              <p>Please add items to your cart before proceeding to checkout.</p>
              <Link to="/shop" className="btn btn-primary">
                Continue Shopping
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Show success state
  if (orderSuccess) {
    return (
      <div className="checkout">
        <section className="checkout-hero">
          <div className="container">
            <div className="hero-content">
              <div className="hero-icon">▲</div>
              <h1 className="hero-title">Order Confirmed</h1>
              <nav className="breadcrumb">
                <Link to="/" className="breadcrumb-link">Home</Link>
                <span className="breadcrumb-separator">&gt;</span>
                <span className="breadcrumb-current">Order Confirmed</span>
              </nav>
            </div>
          </div>
        </section>
        <section className="order-success">
          <div className="container">
            <div className="success-content">
              <div className="success-icon">✓</div>
              <h2>Thank you for your order!</h2>
              <p>Your order has been placed successfully.</p>
              <div className="order-details">
                <p><strong>Order ID:</strong> {orderId}</p>
                <p><strong>Total Amount:</strong> {formatPrice(total)}</p>
                <p><strong>Payment Method:</strong> {formData.paymentMethod === 'bank-transfer' ? 'Direct Bank Transfer' : 'Cash on Delivery'}</p>
              </div>
              <div className="success-actions">
                <Link to="/shop" className="btn btn-primary">
                  Continue Shopping
                </Link>
                <Link to="/" className="btn btn-outline">
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="checkout">
      {/* Hero Section */}
      <section className="checkout-hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-icon">▲</div>
            <h1 className="hero-title">Checkout</h1>
            <nav className="breadcrumb">
              <Link to="/" className="breadcrumb-link">Home</Link>
              <span className="breadcrumb-separator">&gt;</span>
              <span className="breadcrumb-current">Checkout</span>
            </nav>
          </div>
        </div>
      </section>

      {/* Checkout Content */}
      <section className="checkout-content">
        <div className="container">
          <form onSubmit={handleSubmit} className="checkout-form">
            <div className="checkout-layout">
              {/* Billing Details */}
              <div className="billing-section">
                <h2 className="section-title">Billing details</h2>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName" className="form-label">
                      First Name *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className={`form-control ${errors.firstName ? 'error' : ''}`}
                      placeholder="Abc"
                    />
                    {errors.firstName && <span className="error-message">{errors.firstName}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="lastName" className="form-label">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className={`form-control ${errors.lastName ? 'error' : ''}`}
                      placeholder="Abc"
                    />
                    {errors.lastName && <span className="error-message">{errors.lastName}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="companyName" className="form-label">
                    Company Name (Optional)
                  </label>
                  <input
                    type="text"
                    id="companyName"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    className="form-control"
                    placeholder="Company Name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="country" className="form-label">
                    Country / Region *
                  </label>
                  <select
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    className="form-control"
                  >
                    {countries.map(country => (
                      <option key={country} value={country}>{country}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="streetAddress" className="form-label">
                    Street address *
                  </label>
                  <input
                    type="text"
                    id="streetAddress"
                    name="streetAddress"
                    value={formData.streetAddress}
                    onChange={handleInputChange}
                    className={`form-control ${errors.streetAddress ? 'error' : ''}`}
                    placeholder="House number and street name"
                  />
                  {errors.streetAddress && <span className="error-message">{errors.streetAddress}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="city" className="form-label">
                    Town / City *
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className={`form-control ${errors.city ? 'error' : ''}`}
                    placeholder="Town or city"
                  />
                  {errors.city && <span className="error-message">{errors.city}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="province" className="form-label">
                    Province *
                  </label>
                  <select
                    id="province"
                    name="province"
                    value={formData.province}
                    onChange={handleInputChange}
                    className="form-control"
                  >
                    {provinces.map(province => (
                      <option key={province} value={province}>{province}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="zipCode" className="form-label">
                    ZIP code *
                  </label>
                  <input
                    type="text"
                    id="zipCode"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    className={`form-control ${errors.zipCode ? 'error' : ''}`}
                    placeholder="Postal / ZIP code"
                  />
                  {errors.zipCode && <span className="error-message">{errors.zipCode}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="phone" className="form-label">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`form-control ${errors.phone ? 'error' : ''}`}
                    placeholder="Phone number"
                  />
                  {errors.phone && <span className="error-message">{errors.phone}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Email address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`form-control ${errors.email ? 'error' : ''}`}
                    placeholder="Abc@def.com"
                  />
                  {errors.email && <span className="error-message">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="additionalInfo" className="form-label">
                    Additional information
                  </label>
                  <textarea
                    id="additionalInfo"
                    name="additionalInfo"
                    value={formData.additionalInfo}
                    onChange={handleInputChange}
                    className="form-control"
                    placeholder="Notes about your order, e.g. special notes for delivery"
                    rows={4}
                  />
                </div>
              </div>

              {/* Order Summary */}
              <div className="order-section">
                <h2 className="section-title">Product</h2>
                
                <div className="order-items">
                  {cartItems.map((item) => (
                    <div key={item.id} className="order-item">
                      <span className="item-name">
                        {item.name} x {item.quantity}
                        {item.size && ` (Size: ${item.size})`}
                        {item.color && ` (Color: ${item.color})`}
                      </span>
                      <span className="item-price">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                <div className="order-totals">
                  <div className="total-row">
                    <span className="total-label">Subtotal:</span>
                    <span className="total-value">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="total-row final">
                    <span className="total-label">Total:</span>
                    <span className="total-value">{formatPrice(total)}</span>
                  </div>
                </div>

                {/* Payment Methods */}
                <div className="payment-methods">
                  <h3 className="payment-title">Payment Methods</h3>
                  
                  <div className="payment-option">
                    <input
                      type="radio"
                      id="bank-transfer"
                      name="paymentMethod"
                      value="bank-transfer"
                      checked={formData.paymentMethod === 'bank-transfer'}
                      onChange={handleInputChange}
                      className="payment-radio"
                    />
                    <label htmlFor="bank-transfer" className="payment-label">
                      <span className="payment-name">Direct Bank Transfer</span>
                      <p className="payment-description">
                        Make your payment directly into our bank account. Please use your Order ID as the payment reference. 
                        Your order will not be shipped until the funds have cleared in our account.
                      </p>
                    </label>
                  </div>

                  <div className="payment-option">
                    <input
                      type="radio"
                      id="cash-on-delivery"
                      name="paymentMethod"
                      value="cash-on-delivery"
                      checked={formData.paymentMethod === 'cash-on-delivery'}
                      onChange={handleInputChange}
                      className="payment-radio"
                    />
                    <label htmlFor="cash-on-delivery" className="payment-label">
                      <span className="payment-name">Cash On Delivery</span>
                      <p className="payment-description">
                        Pay with cash when your order is delivered.
                      </p>
                    </label>
                  </div>
                </div>

                <div className="privacy-notice">
                  <p>
                    Your personal data will be used to support your experience throughout this website, 
                    to manage access to your account, and for other purposes described in our{' '}
                    <Link to="/privacy" className="privacy-link">privacy policy</Link>.
                  </p>
                </div>

                {errors.general && (
                  <div className="error-message general-error">
                    {errors.general}
                  </div>
                )}

                <button 
                  type="submit" 
                  className="btn btn-primary btn-lg place-order-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Placing Order...' : 'Place order'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Checkout;
