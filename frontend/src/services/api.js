const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

// Generic API request handler
const apiRequest = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token');

  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      // Handle unauthorized errors
      if (response.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
      throw new Error(data.message || 'Something went wrong');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Fetch all news
export const fetchNews = async (page = 1, limit = 10) => {
  const response = await apiRequest(`/news?page=${page}&limit=${limit}`);
  return response.data || response;
};

// Fetch news by category
export const fetchNewsByCategory = async (category, page = 1, limit = 10) => {
  const response = await apiRequest(`/news/category/${category}?page=${page}&limit=${limit}`);
  return response.data || response;
};

// Fetch single news by ID
export const fetchNewsById = async (id) => {
  const response = await apiRequest(`/news/${id}`);
  return response.data || response;
};

// Search news
export const searchNews = async (query) => {
  const response = await apiRequest(`/news/search?q=${encodeURIComponent(query)}`);
  return response.data || response;
};

export default {
  fetchNews,
  fetchNewsByCategory,
  fetchNewsById,
  searchNews,
};
