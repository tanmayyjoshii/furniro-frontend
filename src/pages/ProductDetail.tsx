import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Minus, Plus, Share2, BarChart3, Heart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import ProductCard from '../components/ProductCard';
import { API_ENDPOINTS } from '../config/api';
import './ProductDetail.css';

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

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('L');
  const [selectedColor, setSelectedColor] = useState('purple');
  const [activeTab, setActiveTab] = useState('description');
  const { addToCart } = useCart();

  const productImages = [
    product?.image || '/images/default.jpg',
    '/images/product-2.jpg',
    '/images/product-3.jpg',
    '/images/product-4.jpg'
  ];

  const sizes = ['XS', 'L', 'XL'];
  const colors = [
    { name: 'Purple', value: 'purple', hex: '#8B5CF6' },
    { name: 'Black', value: 'black', hex: '#1F2937' },
    { name: 'Yellow', value: 'yellow', hex: '#F59E0B' }
  ];

  useEffect(() => {
    if (id) {
      fetchProduct();
      fetchRelatedProducts();
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await fetch(API_ENDPOINTS.PRODUCT(id));
      if (response.ok) {
        const data = await response.json();
        setProduct(data);
      }
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRelatedProducts = async () => {
    try {
      const response = await fetch(`${API_ENDPOINTS.PRODUCTS}?limit=4`);
      if (response.ok) {
        const data = await response.json();
        setRelatedProducts(data.products);
      }
    } catch (error) {
      console.error('Error fetching related products:', error);
    }
  };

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

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size: selectedSize,
        color: selectedColor,
      });
    }
  };

  const handleCompare = () => {
    // Add to comparison logic here
    alert('Product added to comparison!');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading product...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="error-container">
        <h2>Product not found</h2>
        <Link to="/shop" className="btn btn-primary">
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="product-detail">
      {/* Breadcrumb */}
      <section className="breadcrumb-section">
        <div className="container">
          <nav className="breadcrumb">
            <Link to="/" className="breadcrumb-link">Home</Link>
            <span className="breadcrumb-separator">{'>'}</span>
            <Link to="/shop" className="breadcrumb-link">Shop</Link>
            <span className="breadcrumb-separator">{'>'}</span>
            <span className="breadcrumb-current">{product.name}</span>
          </nav>
        </div>
      </section>

      {/* Product Main Section */}
      <section className="product-main">
        <div className="container">
          <div className="product-content">
            {/* Product Images */}
            <div className="product-images">
              <div className="main-image">
                <img src={productImages[selectedImage]} alt={product.name} />
              </div>
              <div className="thumbnail-images">
                {productImages.map((image, index) => (
                  <button
                    key={index}
                    className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <img src={image} alt={`${product.name} ${index + 1}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="product-info">
              <h1 className="product-title">{product.name}</h1>
              <div className="product-price">
                <span className="current-price">{formatPrice(product.price)}</span>
                {product.originalPrice && (
                  <span className="original-price">{formatPrice(product.originalPrice)}</span>
                )}
              </div>

              <div className="product-rating">
                <div className="stars">
                  {renderStars(product.rating)}
                </div>
                <span className="rating-text">
                  {product.rating} Customer Review{product.reviews !== 1 ? 's' : ''}
                </span>
              </div>

              <p className="product-description">
                Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, 
                stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound.
              </p>

              {/* Size Selection */}
              <div className="product-options">
                <div className="option-group">
                  <label className="option-label">Size</label>
                  <div className="size-options">
                    {sizes.map(size => (
                      <button
                        key={size}
                        className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                        onClick={() => setSelectedSize(size)}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color Selection */}
                <div className="option-group">
                  <label className="option-label">Color</label>
                  <div className="color-options">
                    {colors.map(color => (
                      <button
                        key={color.value}
                        className={`color-btn ${selectedColor === color.value ? 'active' : ''}`}
                        onClick={() => setSelectedColor(color.value)}
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Quantity and Actions */}
              <div className="product-actions">
                <div className="quantity-selector">
                  <button 
                    className="quantity-btn"
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                  >
                    <Minus size={16} />
                  </button>
                  <span className="quantity-value">{quantity}</span>
                  <button 
                    className="quantity-btn"
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= 10}
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <button className="btn btn-primary btn-lg" onClick={handleAddToCart}>
                  Add To Cart
                </button>
                <button className="btn btn-outline btn-lg" onClick={handleCompare}>
                  + Compare
                </button>
              </div>

              {/* Product Details */}
              <div className="product-details">
                <div className="detail-item">
                  <span className="detail-label">SKU:</span>
                  <span className="detail-value">{product.sku}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Category:</span>
                  <span className="detail-value">{product.category}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Tags:</span>
                  <span className="detail-value">{product.tags.join(', ')}</span>
                </div>
              </div>

              {/* Share */}
              <div className="product-share">
                <span className="share-label">Share:</span>
                <div className="share-buttons">
                  <button className="share-btn">
                    <Share2 size={16} />
                  </button>
                  <button className="share-btn">
                    <BarChart3 size={16} />
                  </button>
                  <button className="share-btn">
                    <Heart size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Tabs */}
      <section className="product-tabs">
        <div className="container">
          <div className="tabs">
            <button 
              className={`tab ${activeTab === 'description' ? 'active' : ''}`}
              onClick={() => setActiveTab('description')}
            >
              Description
            </button>
            <button 
              className={`tab ${activeTab === 'additional' ? 'active' : ''}`}
              onClick={() => setActiveTab('additional')}
            >
              Additional Information
            </button>
            <button 
              className={`tab ${activeTab === 'reviews' ? 'active' : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              Reviews [{product.reviews}]
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'description' && (
              <div className="tab-panel">
                <p>
                  Embodying the raw, wayward spirit of rock 'n' roll, the Kilburn portable active stereo speaker 
                  takes the unmistakable look and sound of Marshall, unplugs the chords, and takes the show on the road.
                </p>
                <p>
                  Weighing in under 7 pounds, the Kilburn is a lightweight piece of vintage styled engineering. 
                  Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, 
                  stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound.
                </p>
              </div>
            )}

            {activeTab === 'additional' && (
              <div className="tab-panel">
                <div className="info-table">
                  <div className="info-row">
                    <span className="info-label">Weight</span>
                    <span className="info-value">2.5 kg</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Dimensions</span>
                    <span className="info-value">30 x 20 x 15 cm</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Material</span>
                    <span className="info-value">Wood, Metal</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Warranty</span>
                    <span className="info-value">2 Years</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="tab-panel">
                <div className="reviews-summary">
                  <div className="rating-overview">
                    <span className="rating-number">{product.rating}</span>
                    <div className="rating-stars">
                      {renderStars(product.rating)}
                    </div>
                    <span className="rating-count">{product.reviews} reviews</span>
                  </div>
                </div>
                <div className="reviews-list">
                  <p>No reviews yet. Be the first to review this product!</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="related-products">
        <div className="container">
          <h2 className="section-title">Related Products</h2>
          <div className="products-grid">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard
                key={relatedProduct.id}
                product={relatedProduct}
                showActions={false}
              />
            ))}
          </div>
          <div className="section-footer">
            <Link to="/shop" className="btn btn-outline">
              Show More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
