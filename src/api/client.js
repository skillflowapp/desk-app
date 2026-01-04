// API Client for handling requests to the backend

class APIClient {
  constructor() {
    const apiUrl = (typeof process !== 'undefined' && process.env && process.env.REACT_APP_API_URL)
      ? process.env.REACT_APP_API_URL
      : 'http://localhost:8000/api';
    this.baseURL = apiUrl;
    this.token = this.getToken();
  }

  async request(method, endpoint, data = null) {
    const url = `${this.baseURL}${endpoint}`;
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    };

    if (this.token) {
      options.headers['Authorization'] = `Bearer ${this.token}`;
    }

    if (data && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
      options.body = JSON.stringify(data);
    }

    try {
      const response = await fetch(url, options);

      if (response.status === 401) {
        // Token expired
        this.clearToken();
        throw new Error('Unauthorized. Please login again.');
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'API request failed');
      }

      return result;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Auth Endpoints
  async register(data) {
    return this.request('POST', '/auth/register', data);
  }

  async login(email, password) {
    return this.request('POST', '/auth/login', { email, password });
  }

  async logout() {
    return this.request('POST', '/auth/logout');
  }

  async verifyEmail(email, otp) {
    return this.request('POST', '/auth/verify-email-otp', { email, otp });
  }

  async resendOtp(email) {
    return this.request('POST', '/auth/resend-otp', { email });
  }

  async forgotPassword(email) {
    return this.request('POST', '/auth/forgot-password', { email });
  }

  async resetPassword(email, otp, newPassword) {
    return this.request('POST', '/auth/reset-password', {
      email,
      otp,
      password: newPassword,
      password_confirmation: newPassword
    });
  }

  // User Endpoints
  async getProfile() {
    return this.request('GET', '/user/profile');
  }

  async updateProfile(data) {
    return this.request('PUT', '/user/profile', data);
  }

  // Token Management
  setToken(token) {
    localStorage.setItem('auth_token', token);
    this.token = token;
  }

  getToken() {
    return localStorage.getItem('auth_token');
  }

  clearToken() {
    localStorage.removeItem('auth_token');
    this.token = null;
  }

  isAuthenticated() {
    return !!this.getToken();
  }
}

// Create a global instance
// Create a global instance
window.apiClient = new APIClient();
