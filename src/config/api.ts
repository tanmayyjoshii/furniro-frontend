// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

export const API_ENDPOINTS = {
  PRODUCTS: `${API_BASE_URL}/api/products`,
  PRODUCT: (id: string) => `${API_BASE_URL}/api/products/${id}`,
  CATEGORIES: `${API_BASE_URL}/api/categories`,
  BRANDS: `${API_BASE_URL}/api/brands`,
  BLOG: `${API_BASE_URL}/api/blog`,
  BLOG_CATEGORIES: `${API_BASE_URL}/api/blog/categories`,
};

export default API_BASE_URL;
