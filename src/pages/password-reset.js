// Password Reset Page
class PasswordResetPage {
  constructor() {
    this.container = null;
    this.apiClient = window.apiClient;
    this.email = localStorage.getItem('resetEmail') || '';
    this.otp = localStorage.getItem('resetOTP') || '';
  }

  render() {
    const html = `
      <div class="password-reset-container page-container">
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

        <div class="reset-box glass-card" style="width: 100%; max-width: 450px; padding: 40px;">
          <div class="reset-header">
            <h1>Reset Your Password</h1>
            <p class="subtitle">Enter a new password for your account</p>
          </div>

          <form id="password-reset-form" class="reset-form">
            <div class="form-group">
              <label for="new-password">New Password</label>
              <input
                type="password"
                id="new-password"
                class="form-input"
                placeholder="Enter new password"
                minlength="8"
                required
              />
              <small class="input-hint">Minimum 8 characters</small>
              <span class="error-message" id="new-password-error"></span>
            </div>

            <div class="form-group">
              <label for="confirm-password">Confirm Password</label>
              <input
                type="password"
                id="confirm-password"
                class="form-input"
                placeholder="Confirm your password"
                minlength="8"
                required
              />
              <span class="error-message" id="confirm-password-error"></span>
            </div>

            <button type="submit" class="btn btn-primary btn-block">
              Reset Password
            </button>

            <div class="form-links">
              <a href="#" onclick="navigateTo('login'); return false;">Back to Login</a>
            </div>
          </form>

          <div id="reset-message"></div>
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
    this.attachEventListeners();
  }

  attachEventListeners() {
    const form = document.getElementById('password-reset-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handlePasswordReset();
      });

      // Clear errors on input
      const inputs = form.querySelectorAll('input');
      inputs.forEach(input => {
        input.addEventListener('input', () => {
          const errorId = input.id + '-error';
          const errorEl = document.getElementById(errorId);
          if (errorEl) {
            errorEl.textContent = '';
          }
        });
      });
    }
  }

  validateForm() {
    const newPassword = document.getElementById('new-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    const errors = {};

    if (!newPassword) {
      errors['new-password'] = 'New password is required';
    } else if (newPassword.length < 8) {
      errors['new-password'] = 'Password must be at least 8 characters';
    }

    if (!confirmPassword) {
      errors['confirm-password'] = 'Password confirmation is required';
    } else if (confirmPassword !== newPassword) {
      errors['confirm-password'] = 'Passwords do not match';
    }

    // Display errors
    Object.keys(errors).forEach(key => {
      const errorEl = document.getElementById(key + '-error');
      if (errorEl) {
        errorEl.textContent = errors[key];
      }
    });

    return Object.keys(errors).length === 0;
  }

  async handlePasswordReset() {
    if (!this.validateForm()) {
      return;
    }

    const messageEl = document.getElementById('reset-message');
    const newPassword = document.getElementById('new-password').value;

    try {
      messageEl.className = 'message loading';
      messageEl.textContent = 'Resetting your password...';

      const response = await this.apiClient.request('POST', '/auth/reset-password', {
        email: this.email,
        otp: this.otp,
        password: newPassword,
        password_confirmation: newPassword
      });

      if (response.success || response.message === 'Password reset successfully') {
        messageEl.className = 'message success';
        messageEl.textContent = 'Password reset successful! Redirecting to login...';

        // Clear reset data
        localStorage.removeItem('resetEmail');
        localStorage.removeItem('resetOTP');

        // Redirect to login after 2 seconds
        setTimeout(() => {
          navigateTo('login');
        }, 2000);
      } else {
        throw new Error(response.message || 'Failed to reset password');
      }
    } catch (error) {
      console.error('Password reset error:', error);
      messageEl.className = 'message error';
      messageEl.textContent = error.message || 'Failed to reset password. Please try again.';
    }
  }
}

// Export for use
window.PasswordResetPage = PasswordResetPage;
window.passwordResetPage = null;
