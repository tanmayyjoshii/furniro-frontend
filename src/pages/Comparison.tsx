import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Star } from 'lucide-react';
import { API_ENDPOINTS } from '../config/api';
import './Comparison.css';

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

const Comparison: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_ENDPOINTS.PRODUCTS}?limit=10`);
      const data = await response.json();
      setProducts(data.products);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToComparison = (product: Product) => {
    if (selectedProducts.length < 3 && !selectedProducts.find(p => p.id === product.id)) {
      setSelectedProducts([...selectedProducts, product]);
    }
  };

  const removeFromComparison = (productId: string) => {
    setSelectedProducts(selectedProducts.filter(p => p.id !== productId));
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

  const comparisonData = [
    { label: 'Sales Package', values: ['1 sectional sofa', '1 Three Seater, 2 Single Seater'] },
    { label: 'Model Number', values: ['TFCBLIGRBL6SRHS', 'DTUBLIGRBL568'] },
    { label: 'Secondary Material', values: ['Solid Wood', 'Solid Wood'] },
    { label: 'Configuration', values: ['L-shaped', 'L-shaped'] },
    { label: 'Upholstery Material', values: ['Fabric + Cotton', 'Fabric + Cotton'] },
    { label: 'Upholstery Color', values: ['Bright Grey & Lion', 'Bright Grey & Lion'] },
    { label: 'Filling Material', values: ['Foam', 'Matte'] },
    { label: 'Finish Type', values: ['Bright Grey & Lion', 'Bright Grey & Lion'] },
    { label: 'Adjustable Headrest', values: ['No', 'Yes'] },
    { label: 'Maximum Load Capacity', values: ['280 KG', '300 KG'] },
    { label: 'Origin of Manufacture', values: ['India', 'India'] },
    { label: 'Width', values: ['265.32 cm', '265.32 cm'] },
    { label: 'Height', values: ['76 cm', '76 cm'] },
    { label: 'Depth', values: ['167.76 cm', '167.76 cm'] },
    { label: 'Weight', values: ['45 KG', '65 KG'] },
    { label: 'Seat Height', values: ['41.52 cm', '41.52 cm'] },
    { label: 'Leg Height', values: ['5.46 cm', '5.46 cm'] },
    { label: 'Warranty Summary', values: ['1 Year Manufacturing Warranty', '1.2 Year Manufacturing Warranty'] },
    { label: 'Warranty Service Type', values: ['operations@trevifurniture.com', 'support@xyz.com'] },
    { label: 'Covered in Warranty', values: ['Warranty Against Manufacturing Defect', 'Warranty of the product is limited to manufacturing defects only.'] },
    { label: 'Not Covered in Warranty', values: ['Usage beyond intended use, wear & tear', 'Usage beyond intended use, wear & tear'] },
    { label: 'Domestic Warranty', values: ['1 Year', '3 Months'] }
  ];

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading products...</p>
      </div>
    );
  }

  return (
    <div className="comparison">
      {/* Hero Section */}
      <section className="comparison-hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-icon">▲</div>
            <h1 className="hero-title">Product Comparison</h1>
            <nav className="breadcrumb">
              <Link to="/" className="breadcrumb-link">Home</Link>
              <span className="breadcrumb-separator">{'>'}</span>
              <span className="breadcrumb-current">Comparison</span>
            </nav>
          </div>
        </div>
      </section>

      {/* Product Selection */}
      <section className="product-selection">
        <div className="container">
          <div className="selection-layout">
            {/* Available Products */}
            <div className="available-products">
              <h3 className="section-subtitle">Go to Product page for more Products</h3>
              <Link to="/shop" className="view-more-link">View More</Link>
              
              <div className="products-grid">
                {products.slice(0, 2).map((product) => (
                  <div key={product.id} className="product-card">
                    <img src={product.image} alt={product.name} className="product-image" />
                    <h4 className="product-name">{product.name}</h4>
                    <div className="product-price">{formatPrice(product.price)}</div>
                    <div className="product-rating">
                      <div className="stars">
                        {renderStars(product.rating)}
                      </div>
                      <span className="rating-text">{product.rating} Review{product.reviews !== 1 ? 's' : ''}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Add Product */}
            <div className="add-product">
              <h3 className="section-subtitle">Add A Product</h3>
              <div className="product-dropdown">
                <select 
                  className="product-select"
                  onChange={(e) => {
                    const product = products.find(p => p.id === e.target.value);
                    if (product) addToComparison(product);
                  }}
                  value=""
                >
                  <option value="">Choose a Product</option>
                  {products.map(product => (
                    <option key={product.id} value={product.id}>
                      {product.name}
                    </option>
                  ))}
                </select>
                <ChevronDown size={20} className="dropdown-icon" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      {selectedProducts.length > 0 && (
        <section className="comparison-table">
          <div className="container">
            <div className="table-wrapper">
              <table className="comparison-table-content">
                <thead>
                  <tr>
                    <th className="feature-column">Features</th>
                    {selectedProducts.map((product, index) => (
                      <th key={product.id} className="product-column">
                        <div className="product-header">
                          <img src={product.image} alt={product.name} className="header-image" />
                          <h4 className="header-name">{product.name}</h4>
                          <div className="header-price">{formatPrice(product.price)}</div>
                          <div className="header-rating">
                            <div className="stars">
                              {renderStars(product.rating)}
                            </div>
                            <span className="rating-text">{product.rating} Review{product.reviews !== 1 ? 's' : ''}</span>
                          </div>
                          <button 
                            className="remove-btn"
                            onClick={() => removeFromComparison(product.id)}
                          >
                            Remove
                          </button>
                        </div>
                      </th>
                    ))}
                    {selectedProducts.length < 3 && (
                      <th className="empty-column">
                        <div className="empty-slot">
                          <span>Add Product</span>
                        </div>
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <tr key={index}>
                      <td className="feature-label">{row.label}</td>
                      {selectedProducts.map((product, productIndex) => (
                        <td key={`${product.id}-${index}`} className="feature-value">
                          {row.values[productIndex] || '-'}
                        </td>
                      ))}
                      {selectedProducts.length < 3 && (
                        <td className="empty-cell">-</td>
                      )}
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td className="action-column">Actions</td>
                    {selectedProducts.map((product) => (
                      <td key={product.id} className="action-cell">
                        <button className="btn btn-primary">
                          Add To Cart
                        </button>
                      </td>
                    ))}
                    {selectedProducts.length < 3 && (
                      <td className="empty-cell">-</td>
                    )}
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Empty State */}
      {selectedProducts.length === 0 && (
        <section className="empty-comparison">
          <div className="container">
            <div className="empty-content">
              <h2>No products selected for comparison</h2>
              <p>Add products to compare their features and specifications.</p>
              <Link to="/shop" className="btn btn-primary">
                Browse Products
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Comparison;
