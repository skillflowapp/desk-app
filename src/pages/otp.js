// OTP Verification Page
class OTPPage {
  constructor() {
    this.container = null;
    this.apiClient = window.apiClient;
    this.isLoading = false;
    this.email = localStorage.getItem('pendingEmail');
    this.otpType = localStorage.getItem('otpType') || 'email_verification';
  }

  render() {
    const title = this.otpType === 'email_verification' ? 'Verify Email' : 'Reset Password';
    const subtitle = this.otpType === 'email_verification'
      ? 'Enter the code sent to your email'
      : 'Enter the code to reset your password';

    const html = `
      <div class="otp-container page-container">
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

        <div class="otp-box glass-card" style="width: 100%; max-width: 450px; padding: 40px; text-align: center;">
          <div class="otp-header">
            <h1>SKILLFLOW</h1>
            <h2>${title}</h2>
            <p>${subtitle}</p>
            <p class="email-display">${this.email}</p>
          </div>
          
          <form id="otp-form">
            <div class="otp-input-group">
              <input 
                type="text" 
                id="otp-code" 
                maxlength="6" 
                placeholder="000000"
                class="otp-input"
                required
              >
            </div>

            <button type="submit" class="btn btn-primary btn-otp" id="verify-btn">
              Verify Code
            </button>
          </form>

          <div class="otp-footer">
            <button id="resend-btn" class="btn btn-link">
              Resend Code <span id="timer"></span>
            </button>
            <p>
              <a href="#" onclick="navigateTo('login')">Back to Login</a>
            </p>
          </div>

          <div class="message" id="otp-message"></div>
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
    this.startResendTimer();
  }

  attachEventListeners() {
    const form = document.getElementById('otp-form');
    const otpInput = document.getElementById('otp-code');
    const resendBtn = document.getElementById('resend-btn');

    // Format OTP input to only accept numbers
    otpInput.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/[^0-9]/g, '');
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      await this.handleOTPVerification();
    });

    resendBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      await this.handleResendOTP();
    });
  }

  async handleOTPVerification() {
    const otpCode = document.getElementById('otp-code').value;
    const messageEl = document.getElementById('otp-message');
    const verifyBtn = document.getElementById('verify-btn');

    if (!otpCode || otpCode.length !== 6) {
      messageEl.className = 'message error';
      messageEl.textContent = 'Please enter a valid 6-digit code';
      return;
    }

    try {
      this.isLoading = true;
      verifyBtn.disabled = true;
      verifyBtn.textContent = 'Verifying...';
      messageEl.className = '';
      messageEl.textContent = '';

      let endpoint = '';
      let payload = {};

      if (this.otpType === 'email_verification') {
        endpoint = '/auth/verify-email-otp';
        payload = { email: this.email, otp: otpCode };
      } else {
        endpoint = '/auth/reset-password-otp';
        payload = { email: this.email, otp: otpCode };
      }

      const response = await this.apiClient.request('POST', endpoint, payload);

      if (response.success || response.message) {
        messageEl.className = 'message success';
        messageEl.textContent = response.message || 'Verification successful!';

        if (this.otpType === 'email_verification') {
          localStorage.removeItem('pendingEmail');
          localStorage.removeItem('otpType');
          setTimeout(() => {
            navigateTo('login');
          }, 1500);
        } else {
          // For password reset, redirect to password reset form
          localStorage.setItem('resetEmail', this.email);
          setTimeout(() => {
            navigateTo('reset-password');
          }, 1500);
        }
      } else {
        messageEl.className = 'message error';
        messageEl.textContent = response.message || 'Invalid OTP code';
      }
    } catch (error) {
      console.error('OTP verification error:', error);
      messageEl.className = 'message error';
      messageEl.textContent = error.message || 'An error occurred';
    } finally {
      this.isLoading = false;
      verifyBtn.disabled = false;
      verifyBtn.textContent = 'Verify Code';
    }
  }

  async handleResendOTP() {
    const messageEl = document.getElementById('otp-message');
    const resendBtn = document.getElementById('resend-btn');

    try {
      resendBtn.disabled = true;

      let endpoint = '';
      let payload = { email: this.email };

      if (this.otpType === 'email_verification') {
        endpoint = '/auth/send-email-otp';
      } else {
        endpoint = '/auth/send-password-reset-otp';
      }

      const response = await this.apiClient.request('POST', endpoint, payload);

      if (response.success || response.message) {
        messageEl.className = 'message success';
        messageEl.textContent = 'Code resent successfully!';
        this.startResendTimer();
      } else {
        messageEl.className = 'message error';
        messageEl.textContent = response.message || 'Failed to resend code';
      }
    } catch (error) {
      console.error('Resend OTP error:', error);
      messageEl.className = 'message error';
      messageEl.textContent = error.message || 'Failed to resend code';
    }
  }

  startResendTimer() {
    const resendBtn = document.getElementById('resend-btn');
    const timerEl = document.getElementById('timer');
    let seconds = 60;

    resendBtn.disabled = true;

    const timer = setInterval(() => {
      seconds--;
      timerEl.textContent = `(${seconds}s)`;

      if (seconds <= 0) {
        clearInterval(timer);
        resendBtn.disabled = false;
        timerEl.textContent = '';
      }
    }, 1000);
  }
}

// Export for use
window.OTPPage = OTPPage;
