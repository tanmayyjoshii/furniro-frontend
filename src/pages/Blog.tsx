import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, User, Calendar, Tag, ChevronLeft, ChevronRight, Award, Shield, Truck, Headphones } from 'lucide-react';
import { API_ENDPOINTS } from '../config/api';
import './Blog.css';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
  tags: string[];
}

const Blog: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    fetchPosts();
    fetchCategories();
  }, [currentPage, searchTerm, selectedCategory]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: '6',
        ...(selectedCategory !== 'all' && { category: selectedCategory }),
        ...(searchTerm && { search: searchTerm })
      });

      const response = await fetch(`${API_ENDPOINTS.BLOG}?${params}`);
      const data = await response.json();
      
      setPosts(data.posts);
      setTotalPages(data.totalPages);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch(API_ENDPOINTS.BLOG_CATEGORIES);
      const data = await response.json();
      setCategories(data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchPosts();
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const recentPosts = [
    {
      id: '1',
      title: 'Going all-in with millennial design',
      date: '2022-08-03',
      image: '/images/blog-recent-1.jpg'
    },
    {
      id: '2',
      title: 'Exploring new ways of decorating',
      date: '2022-08-01',
      image: '/images/blog-recent-2.jpg'
    },
    {
      id: '3',
      title: 'Handmade pieces that took time to make',
      date: '2022-07-28',
      image: '/images/blog-recent-3.jpg'
    },
    {
      id: '4',
      title: 'Modern interior design trends',
      date: '2022-07-25',
      image: '/images/blog-recent-4.jpg'
    },
    {
      id: '5',
      title: 'Colorful office redesign',
      date: '2022-07-20',
      image: 'https://via.placeholder.com/60x60/32CD32/FFFFFF?text=Office'
    }
  ];

  if (loading && posts.length === 0) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading blog posts...</p>
      </div>
    );
  }

  return (
    <div className="blog">
      {/* Hero Section */}
      <section className="blog-hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-icon">▲</div>
            <h1 className="hero-title">Blog</h1>
            <nav className="breadcrumb">
              <Link to="/" className="breadcrumb-link">Home</Link>
              <span className="breadcrumb-separator">{'>'}</span>
              <span className="breadcrumb-current">Blog</span>
            </nav>
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="blog-content">
        <div className="container">
          <div className="blog-layout">
            {/* Main Content */}
            <div className="blog-main">
              <div className="posts-grid">
                {posts.map((post) => (
                  <article key={post.id} className="post-card">
                    <div className="post-image">
                      <img src={post.image} alt={post.title} />
                    </div>
                    <div className="post-meta">
                      <div className="meta-item">
                        <User size={16} />
                        <span>{post.author}</span>
                      </div>
                      <div className="meta-item">
                        <Calendar size={16} />
                        <span>{formatDate(post.date)}</span>
                      </div>
                      <div className="meta-item">
                        <Tag size={16} />
                        <span>{post.category}</span>
                      </div>
                    </div>
                    <h2 className="post-title">
                      <Link to={`/blog/${post.id}`}>{post.title}</Link>
                    </h2>
                    <p className="post-excerpt">{post.excerpt}</p>
                    <Link to={`/blog/${post.id}`} className="read-more">
                      Read more
                    </Link>
                  </article>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pagination">
                  <button
                    className="pagination-btn"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    <ChevronLeft size={16} />
                    Previous
                  </button>
                  
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
                      onClick={() => handlePageChange(page)}
                    >
                      {page}
                    </button>
                  ))}
                  
                  <button
                    className="pagination-btn"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  >
                    Next
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="blog-sidebar">
              {/* Search */}
              <div className="sidebar-widget">
                <h3 className="widget-title">Search</h3>
                <form onSubmit={handleSearch} className="search-form">
                  <div className="search-input-group">
                    <input
                      type="text"
                      placeholder="Search posts..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="search-input"
                    />
                    <button type="submit" className="search-btn">
                      <Search size={16} />
                    </button>
                  </div>
                </form>
              </div>

              {/* Categories */}
              <div className="sidebar-widget">
                <h3 className="widget-title">Categories</h3>
                <ul className="category-list">
                  <li>
                    <button
                      className={`category-link ${selectedCategory === 'all' ? 'active' : ''}`}
                      onClick={() => handleCategoryChange('all')}
                    >
                      All ({posts.length})
                    </button>
                  </li>
                  {categories.map((category) => {
                    const categoryCount = posts.filter(post => post.category === category).length;
                    return (
                      <li key={category}>
                        <button
                          className={`category-link ${selectedCategory === category ? 'active' : ''}`}
                          onClick={() => handleCategoryChange(category)}
                        >
                          {category} ({categoryCount})
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Recent Posts */}
              <div className="sidebar-widget">
                <h3 className="widget-title">Recent Posts</h3>
                <div className="recent-posts">
                  {recentPosts.map((post) => (
                    <div key={post.id} className="recent-post">
                      <img src={post.image} alt={post.title} className="recent-image" />
                      <div className="recent-content">
                        <h4 className="recent-title">
                          <Link to={`/blog/${post.id}`}>{post.title}</Link>
                        </h4>
                        <p className="recent-date">{formatDate(post.date)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Guarantees Section */}
      <section className="service-guarantees">
        <div className="container">
          <div className="guarantees-grid">
            <div className="guarantee-item">
              <div className="guarantee-icon">
                <Award size={32} />
              </div>
              <div className="guarantee-content">
                <h3 className="guarantee-title">High Quality</h3>
                <p className="guarantee-description">crafted from top materials</p>
              </div>
            </div>
            <div className="guarantee-item">
              <div className="guarantee-icon">
                <Shield size={32} />
              </div>
              <div className="guarantee-content">
                <h3 className="guarantee-title">Warranty Protection</h3>
                <p className="guarantee-description">Over 2 years</p>
              </div>
            </div>
            <div className="guarantee-item">
              <div className="guarantee-icon">
                <Truck size={32} />
              </div>
              <div className="guarantee-content">
                <h3 className="guarantee-title">Free Shipping</h3>
                <p className="guarantee-description">Order over 150 $</p>
              </div>
            </div>
            <div className="guarantee-item">
              <div className="guarantee-icon">
                <Headphones size={32} />
              </div>
              <div className="guarantee-content">
                <h3 className="guarantee-title">24 / 7 Support</h3>
                <p className="guarantee-description">Dedicated support</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
