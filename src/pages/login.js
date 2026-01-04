// Login Page
class LoginPage {
  constructor() {
    this.container = null;
    this.apiClient = window.apiClient;
    this.isLoading = false;
  }

  render() {
    const html = `
      <div class="login-container page-container">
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

        <div class="login-box glass-card" style="width: 100%; max-width: 450px; padding: 40px;">
          <div class="login-header">
            <h1>SKILLFLOW</h1>
            <p>Welcome Back</p>
          </div>
          
          <form id="login-form">
            <div class="form-group">
              <label for="email">Email Address</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                placeholder="Enter your email"
                required
              >
              <span class="error" id="email-error"></span>
            </div>

            <div class="form-group">
              <label for="password">Password</label>
              <input 
                type="password" 
                id="password" 
                name="password" 
                placeholder="Enter your password"
                required
              >
              <span class="error" id="password-error"></span>
            </div>

            <button type="submit" class="btn btn-primary btn-login" id="login-btn">
              Sign In
            </button>
          </form>

          <div class="login-footer">
            <p>Don't have an account? 
              <a href="#" onclick="navigateTo('registration')">Sign Up</a>
            </p>
          </div>

          <div class="message" id="login-message"></div>
        </div>
      </div>
    `;

    this.container = html;
    return html;
  }

  mount(elementId) {
    const element = document.getElementById(elementId);
    element.innerHTML = this.render();
    this.attachEventListeners();
  }

  attachEventListeners() {
    const form = document.getElementById('login-form');
    const loginBtn = document.getElementById('login-btn');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      await this.handleLogin();
    });
  }

  async handleLogin() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const messageEl = document.getElementById('login-message');
    const loginBtn = document.getElementById('login-btn');

    // Clear previous errors
    this.clearErrors();

    // Validation
    if (!this.validateForm(email, password)) {
      return;
    }

    try {
      this.isLoading = true;
      loginBtn.disabled = true;
      loginBtn.textContent = 'Signing in...';
      messageEl.className = '';
      messageEl.textContent = '';

      const response = await this.apiClient.login(email, password);

      if (response.success || response.token) {
        if (!response.user.email_verified_at) {
          // Store email for OTP
          localStorage.setItem('pendingEmail', email);
          localStorage.setItem('otpType', 'email_verification');

          messageEl.className = 'message error';
          messageEl.textContent = 'Please verify your email first.';

          setTimeout(() => {
            navigateTo('otp');
          }, 1500);
          return;
        }

        // Store token
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));

        messageEl.className = 'message success';
        messageEl.textContent = 'Login successful! Redirecting...';

        setTimeout(() => {
          navigateTo('dashboard');
        }, 1500);
      } else {
        messageEl.className = 'message error';
        messageEl.textContent = response.message || 'Login failed';
      }
    } catch (error) {
      console.error('Login error:', error);
      messageEl.className = 'message error';
      messageEl.textContent = error.message || 'An error occurred during login';
    } finally {
      this.isLoading = false;
      loginBtn.disabled = false;
      loginBtn.textContent = 'Sign In';
    }
  }

  validateForm(email, password) {
    let isValid = true;

    if (!email || !email.includes('@')) {
      document.getElementById('email-error').textContent = 'Please enter a valid email';
      isValid = false;
    }

    if (!password || password.length < 6) {
      document.getElementById('password-error').textContent = 'Password must be at least 6 characters';
      isValid = false;
    }

    return isValid;
  }

  clearErrors() {
    document.getElementById('email-error').textContent = '';
    document.getElementById('password-error').textContent = '';
  }
}

// Export for use
window.LoginPage = LoginPage;
