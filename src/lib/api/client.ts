/**
 * HTTP Client Configuration
 * 
 * Centralized Axios instance with:
 * - Base URL from environment variable (supports mock/real API switching)
 * - 10-second timeout to prevent hanging requests
 * - Response interceptor for consistent error handling
 * 
 * Design Decision: Axios over fetch for:
 * - Built-in timeout support
 * - Interceptor pattern for cross-cutting concerns (auth, logging, errors)
 * - Better error handling out of the box
 * 
 * Scalability: Ready for JWT token injection, retry logic, request caching
 */

import axios from 'axios';

const client = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

/**
 * Response interceptor transforms error codes into user-friendly messages
 * This provides a single place to handle network errors across the app
 */
client.interceptors.response.use(
  (response) => response,
  (error) => {
    // Transform common network errors into readable messages
    if (error.code === 'ECONNABORTED') {
      error.message = 'Request timeout - please try again';
    } else if (error.code === 'ERR_NETWORK') {
      error.message = 'Network error - please check your connection';
    } else if (!error.response) {
      error.message = 'Unable to connect to the server';
    }
    return Promise.reject(error);
  }
);

export default client;
