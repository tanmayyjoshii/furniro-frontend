import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2 } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import './Home.css';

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

const Home: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/products?limit=8');
      const data = await response.json();
      setProducts(data.products);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = async (productData: Omit<Product, 'id'>) => {
    try {
      const response = await fetch('http://localhost:3001/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData),
      });
      
      if (response.ok) {
        const newProduct = await response.json();
        setProducts([...products, newProduct]);
        setShowAddModal(false);
      }
    } catch (error) {
      console.error('Error adding product:', error);
    }
  };

  const handleUpdateProduct = async (id: string, productData: Partial<Product>) => {
    try {
      const response = await fetch(`http://localhost:3001/api/products/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData),
      });
      
      if (response.ok) {
        const updatedProduct = await response.json();
        setProducts(products.map(p => p.id === id ? updatedProduct : p));
        setEditingProduct(null);
      }
    } catch (error) {
      console.error('Error updating product:', error);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        const response = await fetch(`http://localhost:3001/api/products/${id}`, {
          method: 'DELETE',
        });
        
        if (response.ok) {
          setProducts(products.filter(p => p.id !== id));
        }
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };

  const categories = [
    {
      name: 'Dining',
      image: '/images/Dining.png',
      description: 'Elegant dining sets for your home'
    },
    {
      name: 'Living',
      image: '/images/Livingroom.png',
      description: 'Comfortable living room furniture'
    },
    {
      name: 'Bedroom',
      image: '/images/Bedroom.png',
      description: 'Cozy bedroom essentials'
    }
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
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-image">
          
          <img src="/images/Mask Group.jpg" alt="Modern living room" />
        </div>
      </section>

      {/* Browse The Range Section */}
      <section className="browse-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Browse The Range</h2>
            <p className="section-description">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>
          <div className="categories-grid">
            {categories.map((category) => (
              <div key={category.name} className="category-card">
                <div className="category-image">
                  <img src={category.image} alt={category.name} />
                </div>
                <h3 className="category-name">{category.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Products Section */}
      <section className="products-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Products</h2>
            <div className="section-actions">
              <button 
                className="btn btn-primary"
                onClick={() => setShowAddModal(true)}
              >
                <Plus size={20} />
                Add Product
              </button>
            </div>
          </div>
          <div className="products-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEdit={() => setEditingProduct(product)}
                onDelete={() => handleDeleteProduct(product.id)}
                showActions={true}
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

      {/* Inspiration Section */}
      <section className="inspiration-section">
        <div className="container">
          <div className="inspiration-content">
            <div className="inspiration-text">
              <h2 className="inspiration-title">50+ Beautiful rooms inspiration</h2>
              <p className="inspiration-description">
                Our designer already made a lot of beautiful prototipe of rooms that inspire you
              </p>
              <Link to="/blog" className="btn btn-primary">
                Explore More
              </Link>
            </div>
            <div className="inspiration-gallery">
              <div className="gallery-main">
                <img src="/images/inspiration-1.jpg" alt="Beautiful bedroom" />
                <div className="gallery-overlay">
                  <div className="gallery-info">
                    <span className="gallery-number">01 - Bed Room</span>
                    <h3 className="gallery-title">Inner Peace</h3>
                    <button className="gallery-btn">→</button>
                  </div>
                </div>
              </div>
              <div className="gallery-dots">
                <span className="dot active"></span>
                <span className="dot"></span>
                <span className="dot"></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Share Setup Section */}
      <section className="share-section">
        <div className="container">
          <div className="share-content">
            <h2 className="share-title">Share your setup with</h2>
            <h3 className="share-hashtag">#FuniroFurniture</h3>
            <div className="share-gallery">
              <div className="share-item">
                <img src="/images/FuniroFurniture.png" alt="Furniture setup" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modals */}
      {showAddModal && (
        <ProductModal
          onClose={() => setShowAddModal(false)}
          onSave={handleAddProduct}
          title="Add New Product"
        />
      )}

      {editingProduct && (
        <ProductModal
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          onSave={(data) => handleUpdateProduct(editingProduct.id, data)}
          title="Edit Product"
        />
      )}
    </div>
  );
};

export default Home;
