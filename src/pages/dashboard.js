// Dashboard Page
class DashboardPage {
  constructor() {
    this.container = null;
    this.apiClient = window.apiClient;
    this.user = null;
    this.loadUserData();
  }

  loadUserData() {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        this.user = JSON.parse(userStr);
      } catch (e) {
        console.error('Error parsing user data:', e);
      }
    }
  }

  render() {
    if (!this.user) {
      return '<div class="error-message">User data not found. Please login again.</div>';
    }

    const userName = this.user.name || 'User';
    const userEmail = this.user.email || 'N/A';
    const userRole = this.user.role || 'N/A';
    const emailVerified = this.user.email_verified_at ? 'Verified' : 'Not Verified';

    const html = `
      <div class="dashboard-container page-container" style="align-items: flex-start; overflow-y: auto;">
        <!-- Background Blobs -->
        <div class="blob blob-1"></div>
        <div class="blob blob-2"></div>
        
        <!-- Floating Shapes Animation -->
        <div class="floating-shapes">
          <div class="shape shape-1"></div>
          <div class="shape shape-2"></div>
          <div class="shape shape-3"></div>
          <div class="shape shape-4"></div>
          <div class="shape shape-5"></div>
        </div>
        <nav class="dashboard-nav">
          <div class="nav-brand">
            <h1>SKILLFLOW</h1>
          </div>
          <div class="nav-menu">
            <button class="nav-btn" onclick="dashboardPage.refreshUserData()">Refresh</button>
            <button class="nav-btn logout-btn" onclick="dashboardPage.handleLogout()">Logout</button>
          </div>
        </nav>

        <div class="dashboard-content">
          <div class="dashboard-header">
            <h2>Welcome, ${userName}!</h2>
            <p class="subtitle">Backend Connection Status: <span class="status-badge status-connected">Connected</span></p>
          </div>

          <div class="dashboard-grid">
            <!-- User Profile Card -->
            <div class="card glass-card">
              <div class="card-header">
                <h3>User Profile</h3>
              </div>
              <div class="card-body">
                <div class="info-group">
                  <label>Name:</label>
                  <p>${userName}</p>
                </div>
                <div class="info-group">
                  <label>Email:</label>
                  <p>${userEmail}</p>
                </div>
                <div class="info-group">
                  <label>Role:</label>
                  <p class="role-badge">${userRole}</p>
                </div>
                <div class="info-group">
                  <label>Email Status:</label>
                  <p>
                    <span class="status-badge ${emailVerified === 'Verified' ? 'status-verified' : 'status-unverified'}">
                      ${emailVerified}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <!-- Backend Status Card -->
            <div class="card glass-card">
              <div class="card-header">
                <h3>Backend Status</h3>
              </div>
              <div class="card-body">
                <div class="status-list">
                  <div class="status-item">
                    <span class="status-indicator status-ok"></span>
                    <span>API Connection</span>
                  </div>
                  <div class="status-item">
                    <span class="status-indicator status-ok"></span>
                    <span>Authentication</span>
                  </div>
                  <div class="status-item">
                    <span class="status-indicator status-ok"></span>
                    <span>User Data Sync</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Test API Card -->
            <div class="card glass-card">
              <div class="card-header">
                <h3>Test API Connection</h3>
              </div>
              <div class="card-body">
                <button class="btn btn-secondary" onclick="dashboardPage.testAPIConnection()">
                  Send Test Request
                </button>
                <div id="api-test-result" style="margin-top: 15px;"></div>
              </div>
            </div>

            <!-- Quick Actions Card -->
            <div class="card glass-card">
              <div class="card-header">
                <h3>Quick Actions</h3>
              </div>
              <div class="card-body">
                <button class="btn btn-secondary btn-block" onclick="dashboardPage.handleResendVerification()">
                  Resend Verification Email
                </button>
                <button class="btn btn-secondary btn-block" style="margin-top: 10px;">
                  Change Password
                </button>
              </div>
            </div>
          </div>

          <!-- Message Display -->
          <div id="dashboard-message"></div>
        </div>
      </div>
    `;

    this.container = html;
    return html;
  }

  mount(elementId) {
    const element = document.getElementById(elementId);
    if (!element) {
      console.error('Element not found:', elementId);
      return;
    }
    element.innerHTML = this.render();
  }

  async refreshUserData() {
    const messageEl = document.getElementById('dashboard-message');

    try {
      messageEl.className = 'message loading';
      messageEl.textContent = 'Refreshing user data...';

      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      // Call a user profile endpoint (adjust based on your backend)
      const response = await this.apiClient.request('GET', '/user/profile');

      if (response.success || response.user) {
        const userData = response.user || response.data;
        localStorage.setItem('user', JSON.stringify(userData));
        this.user = userData;

        messageEl.className = 'message success';
        messageEl.textContent = 'User data refreshed successfully!';

        // Re-render dashboard
        setTimeout(() => {
          this.mount('app');
        }, 1000);
      } else {
        throw new Error(response.message || 'Failed to refresh user data');
      }
    } catch (error) {
      console.error('Refresh error:', error);
      messageEl.className = 'message error';
      messageEl.textContent = error.message || 'Failed to refresh user data';
    }
  }

  async testAPIConnection() {
    const resultEl = document.getElementById('api-test-result');

    try {
      resultEl.innerHTML = '<p style="color: #667eea;">Testing API connection...</p>';

      const response = await this.apiClient.request('GET', '/user/profile');

      if (response.success || response.user) {
        resultEl.innerHTML = `
          <div class="message success">
            <strong>✓ API Connection Successful!</strong>
            <p>Response Time: OK</p>
          </div>
        `;
      } else {
        resultEl.innerHTML = `
          <div class="message error">
            <strong>✗ API Connection Failed</strong>
            <p>${response.message || 'Unknown error'}</p>
          </div>
        `;
      }
    } catch (error) {
      resultEl.innerHTML = `
        <div class="message error">
          <strong>✗ API Connection Error</strong>
          <p>${error.message}</p>
        </div>
      `;
    }
  }

  async handleResendVerification() {
    const messageEl = document.getElementById('dashboard-message');

    try {
      messageEl.className = 'message loading';
      messageEl.textContent = 'Sending verification email...';

      const response = await this.apiClient.request('POST', '/auth/send-email-otp', {
        email: this.user.email
      });

      if (response.success || response.message) {
        messageEl.className = 'message success';
        messageEl.textContent = 'Verification email sent! Check your inbox.';
      } else {
        throw new Error(response.message || 'Failed to send verification email');
      }
    } catch (error) {
      console.error('Verification email error:', error);
      messageEl.className = 'message error';
      messageEl.textContent = error.message || 'Failed to send verification email';
    }
  }

  handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigateTo('landing');
  }
}

// Export for use
window.DashboardPage = DashboardPage;
window.dashboardPage = null;
