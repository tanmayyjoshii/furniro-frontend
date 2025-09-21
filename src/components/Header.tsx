import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Heart, ShoppingCart, User, Menu, X } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import './Header.css';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const location = useLocation();
  const { getTotalItems } = useCart();
  const profileRef = useRef<HTMLDivElement>(null);

  // Close profile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const navigation = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <Link to="/" className="logo">
            <img src="/images/logo.png" alt="Furniro" className="logo-image" />
            <span className="logo-text">Furniro</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="nav-desktop">
            <ul className="nav-list">
              {navigation.map((item) => (
                <li key={item.name} className="nav-item">
                  <Link
                    to={item.path}
                    className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Desktop Actions */}
          <div className="header-actions">
            <div className="profile-dropdown" ref={profileRef}>
              <button 
                className="action-btn profile-btn" 
                aria-label="User Account"
                onClick={() => setIsProfileOpen(!isProfileOpen)}
              >
                <User size={20} />
              </button>
              {isProfileOpen && (
                <div className="profile-menu">
                  <div className="profile-menu-item">
                    <User size={16} />
                    <span>My Account</span>
                  </div>
                  <div className="profile-menu-item">
                    <Heart size={16} />
                    <span>Wishlist</span>
                  </div>
                  <div className="profile-menu-item">
                    <ShoppingCart size={16} />
                    <span>Orders</span>
                  </div>
                  <div className="profile-menu-divider"></div>
                  <div className="profile-menu-item">
                    <span>Sign Out</span>
                  </div>
                </div>
              )}
            </div>
            <button className="action-btn" aria-label="Search">
              <Search size={20} />
            </button>
            <button className="action-btn" aria-label="Wishlist">
              <Heart size={20} />
            </button>
            <Link to="/cart" className="action-btn cart-btn" aria-label="Shopping Cart">
              <ShoppingCart size={20} />
              {getTotalItems() > 0 && (
                <span className="cart-badge">{getTotalItems()}</span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="nav-mobile">
            <ul className="nav-list-mobile">
              {navigation.map((item) => (
                <li key={item.name} className="nav-item-mobile">
                  <Link
                    to={item.path}
                    className={`nav-link-mobile ${isActive(item.path) ? 'active' : ''}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mobile-actions">
              <div className="profile-dropdown">
                <button 
                  className="action-btn profile-btn" 
                  aria-label="User Account"
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                >
                  <User size={20} />
                </button>
                {isProfileOpen && (
                  <div className="profile-menu mobile-profile-menu">
                    <div className="profile-menu-item">
                      <User size={16} />
                      <span>My Account</span>
                    </div>
                    <div className="profile-menu-item">
                      <Heart size={16} />
                      <span>Wishlist</span>
                    </div>
                    <div className="profile-menu-item">
                      <ShoppingCart size={16} />
                      <span>Orders</span>
                    </div>
                    <div className="profile-menu-divider"></div>
                    <div className="profile-menu-item">
                      <span>Sign Out</span>
                    </div>
                  </div>
                )}
              </div>
              <button className="action-btn" aria-label="Search">
                <Search size={20} />
              </button>
              <button className="action-btn" aria-label="Wishlist">
                <Heart size={20} />
              </button>
              <Link to="/cart" className="action-btn cart-btn" aria-label="Shopping Cart">
                <ShoppingCart size={20} />
                {getTotalItems() > 0 && (
                  <span className="cart-badge">{getTotalItems()}</span>
                )}
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
