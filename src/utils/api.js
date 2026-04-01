import axios from 'axios';

axios.defaults.baseURL = 'http://localhost:5000';

// Add request interceptor to add auth token to all requests
axios.interceptors.request.use(
  config => {
    const user = localStorage.getItem('user');
    
    if (user) {
      const { token } = JSON.parse(user);
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  error => Promise.reject(error)
);

// Add response interceptor to handle token expiration
axios.interceptors.response.use(
  response => response,
  error => {
    if (error.response && error.response.status === 401) {
      // Token expired or invalid, log the user out
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default axios;