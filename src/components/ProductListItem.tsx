import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Share2, BarChart3, Edit, Trash2, ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import './ProductListItem.css';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  category: string;
  brand: string;
  image: string;
  rating: number;
  reviews: number;
  badge?: string;
  sku: string;
  tags: string[];
  inStock: boolean;
}

interface ProductListItemProps {
  product: Product;
  onEdit?: () => void;
  onDelete?: () => void;
  showActions?: boolean;
}

const ProductListItem: React.FC<ProductListItemProps> = ({
  product,
  onEdit,
  onDelete,
  showActions = false
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star filled">★</span>);
    }

    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">★</span>);
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">★</span>);
    }

    return stars;
  };

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
  };

  return (
    <div 
      className={`product-list-item ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="product-image-container">
        <img 
          src={product.image} 
          alt={product.name}
          className="product-image"
        />
        
        {/* Badge */}
        {product.badge && (
          <div className={`product-badge badge-${product.badge}`}>
            {product.badge === 'sale' && product.discount && `-${product.discount}%`}
            {product.badge === 'new' && 'New'}
          </div>
        )}

        {/* Hover Overlay */}
        {isHovered && (
          <div className="product-overlay">
            <div className="overlay-actions">
              <button className="overlay-btn primary" onClick={handleAddToCart}>
                <ShoppingCart size={16} />
                Add to cart
              </button>
              <div className="overlay-secondary-actions">
                <button className="overlay-btn secondary">
                  <Share2 size={14} />
                  Share
                </button>
                <button className="overlay-btn secondary">
                  <BarChart3 size={14} />
                  Compare
                </button>
                <button className="overlay-btn secondary">
                  <Heart size={14} />
                  Like
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Admin Actions */}
        {showActions && isHovered && (
          <div className="admin-actions">
            <button 
              className="admin-btn edit"
              onClick={onEdit}
              title="Edit Product"
            >
              <Edit size={16} />
            </button>
            <button 
              className="admin-btn delete"
              onClick={onDelete}
              title="Delete Product"
            >
              <Trash2 size={16} />
            </button>
          </div>
        )}
      </div>

      <div className="product-info">
        <div className="product-main-info">
          <h3 className="product-name">
            <Link to={`/product/${product.id}`}>
              {product.name}
            </Link>
          </h3>
          <p className="product-description">{product.description}</p>
          
          <div className="product-meta">
            <span className="product-category">{product.category}</span>
            <span className="product-brand">{product.brand}</span>
            <span className="product-sku">SKU: {product.sku}</span>
          </div>

          <div className="product-tags">
            {product.tags.map((tag, index) => (
              <span key={index} className="product-tag">{tag}</span>
            ))}
          </div>
        </div>

        <div className="product-side-info">
          <div className="product-rating">
            <div className="stars">
              {renderStars(product.rating)}
            </div>
            <span className="rating-text">({product.reviews} Review{product.reviews !== 1 ? 's' : ''})</span>
          </div>

          <div className="product-pricing">
            <span className="current-price">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="original-price">{formatPrice(product.originalPrice)}</span>
            )}
          </div>

          <div className="product-actions">
            <button 
              className="btn btn-primary btn-sm"
              onClick={handleAddToCart}
            >
              <ShoppingCart size={16} />
              Add to Cart
            </button>
            <div className="secondary-actions">
              <button className="action-btn" title="Share">
                <Share2 size={16} />
              </button>
              <button className="action-btn" title="Compare">
                <BarChart3 size={16} />
              </button>
              <button className="action-btn" title="Add to Wishlist">
                <Heart size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductListItem;
