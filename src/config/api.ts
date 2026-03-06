const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const API_ENDPOINTS = {
  products: `${API_BASE_URL}/api/products`,
  product: (id: string) => `${API_BASE_URL}/api/products/${id}`,
  featured: `${API_BASE_URL}/api/featured`,
  auth: {
    login: `${API_BASE_URL}/api/auth/login`,
    register: `${API_BASE_URL}/api/auth/register`,
  },
  cart: `${API_BASE_URL}/api/cart`,
  orders: `${API_BASE_URL}/api/orders`,
};

export default API_BASE_URL;