// Registration Page Component
class RegistrationPage {
  constructor() {
    this.currentPage = 'registration';
    this.formData = {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: 'student',
      agreeToTerms: false
    };
    this.errors = {};
    this.isLoading = false;
  }

  render() {
    return `
      <div class="registration-container">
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

        <div class="registration-wrapper glass-card">
          <div class="registration-header">
            <h1 class="registration-title">Create Account</h1>
            <p class="registration-subtitle">Start your learning journey with SKILLFLOW</p>
          </div>

          <form class="registration-form" id="registrationForm">
            <div class="form-section">
              <div class="form-group">
                <label for="name">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  placeholder="John Doe"
                  required
                >
                <div class="error-message" id="nameError"></div>
              </div>

              <div class="form-group">
                <label for="email">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  placeholder="you@example.com"
                  required
                >
                <div class="error-message" id="emailError"></div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="password">Password</label>
                  <input 
                    type="password" 
                    id="password" 
                    name="password" 
                    placeholder="••••••••"
                    required
                  >
                  <div class="password-strength">
                    <div class="strength-meter" id="strengthMeter"></div>
                  </div>
                  <div class="error-message" id="passwordError"></div>
                </div>

                <div class="form-group">
                  <label for="confirmPassword">Confirm Password</label>
                  <input 
                    type="password" 
                    id="confirmPassword" 
                    name="confirmPassword" 
                    placeholder="••••••••"
                    required
                  >
                  <div class="error-message" id="confirmPasswordError"></div>
                </div>
              </div>

              <div class="form-group">
                <label for="role">I am a</label>
                <select id="role" name="role" style="width: 100%; padding: 12px; border: 1px solid #e5e7eb; border-radius: 8px; font-size: 16px;">
                  <option value="student">Student</option>
                  <option value="instructor">Instructor</option>
                  <option value="professional">Professional</option>
                </select>
              </div>
            </div>

            <div class="checkbox-group">
              <input 
                type="checkbox" 
                id="agreeToTerms" 
                name="agreeToTerms" 
                required
              >
              <label for="agreeToTerms">
                I agree to the <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a>
              </label>
            </div>

            <div class="form-actions">
              <button type="button" class="btn-secondary" id="backBtn">Back</button>
              <button type="submit" class="btn-primary" id="submitBtn">
                <span id="submitText">Create Account</span>
                <span id="submitLoader" class="loading" style="display: none;"></span>
              </button>
            </div>

            <div id="formMessage" style="margin-top: 15px; padding: 12px; border-radius: 8px; display: none;"></div>
          </form>

          <div class="registration-footer">
            Already have an account? <a id="loginLink">Sign In</a>
          </div>
        </div>
      </div>
    `;
  }

  mount() {
    const container = document.getElementById('app');
    container.innerHTML = this.render();
    this.attachEventListeners();
    this.attachFormListeners();
  }

  attachEventListeners() {
    const backBtn = document.getElementById('backBtn');
    const loginLink = document.getElementById('loginLink');

    if (backBtn) {
      backBtn.addEventListener('click', () => {
        navigateTo('landing');
      });
    }

    if (loginLink) {
      loginLink.addEventListener('click', () => {
        navigateTo('login');
      });
    }
  }

  attachFormListeners() {
    const form = document.getElementById('registrationForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const roleSelect = document.getElementById('role');
    const agreeCheckbox = document.getElementById('agreeToTerms');

    if (nameInput) {
      nameInput.addEventListener('input', (e) => {
        this.formData.name = e.target.value;
        this.validateField('name');
      });
    }

    if (emailInput) {
      emailInput.addEventListener('input', (e) => {
        this.formData.email = e.target.value;
        this.validateField('email');
      });
    }

    if (passwordInput) {
      passwordInput.addEventListener('input', (e) => {
        this.formData.password = e.target.value;
        this.updatePasswordStrength(e.target.value);
        this.validateField('password');
      });
    }

    if (confirmPasswordInput) {
      confirmPasswordInput.addEventListener('input', (e) => {
        this.formData.confirmPassword = e.target.value;
        this.validateField('confirmPassword');
      });
    }

    if (roleSelect) {
      roleSelect.addEventListener('change', (e) => {
        this.formData.role = e.target.value;
      });
    }

    if (agreeCheckbox) {
      agreeCheckbox.addEventListener('change', (e) => {
        this.formData.agreeToTerms = e.target.checked;
      });
    }

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleSubmit();
      });
    }
  }

  validateField(field) {
    const errorElement = document.getElementById(`${field}Error`);
    let isValid = true;
    let errorMessage = '';

    switch (field) {
      case 'name':
        if (this.formData.name.trim().length < 3) {
          isValid = false;
          errorMessage = 'Name must be at least 3 characters';
        }
        break;

      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(this.formData.email)) {
          isValid = false;
          errorMessage = 'Please enter a valid email address';
        }
        break;

      case 'password':
        if (this.formData.password.length < 8) {
          isValid = false;
          errorMessage = 'Password must be at least 8 characters';
        }
        break;

      case 'confirmPassword':
        if (this.formData.password !== this.formData.confirmPassword) {
          isValid = false;
          errorMessage = 'Passwords do not match';
        }
        break;
    }

    if (errorElement) {
      if (isValid) {
        errorElement.textContent = '';
      } else {
        errorElement.textContent = errorMessage;
      }
    }

    this.errors[field] = !isValid;
    return isValid;
  }

  updatePasswordStrength(password) {
    const strengthMeter = document.getElementById('strengthMeter');
    if (!strengthMeter) return;

    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[!@#$%^&*]/.test(password)) strength++;

    strengthMeter.className = 'strength-meter';
    if (strength <= 2) {
      strengthMeter.classList.add('weak');
    } else if (strength <= 3) {
      strengthMeter.classList.add('medium');
    } else {
      strengthMeter.classList.add('strong');
    }
  }

  async handleSubmit() {
    // Validate all fields
    const fieldsToValidate = ['name', 'email', 'password', 'confirmPassword'];
    const allValid = fieldsToValidate.every(field => this.validateField(field));

    if (!allValid || !this.formData.agreeToTerms) {
      this.showMessage('Please fill all fields correctly', 'error');
      return;
    }

    this.isLoading = true;
    this.updateSubmitButton();

    try {
      const response = await apiClient.register({
        name: this.formData.name,
        email: this.formData.email,
        password: this.formData.password,
        password_confirmation: this.formData.confirmPassword,
        role: this.formData.role
      });

      if (response) {
        // Store the token if provided
        if (response.token) {
          apiClient.setToken(response.token);
        }

        this.showMessage('Account created successfully! Verify your email to continue.', 'success');

        // Store email for OTP verification page
        localStorage.setItem('pendingEmail', this.formData.email);

        setTimeout(() => {
          // TODO: Navigate to OTP verification page
          navigateTo('otp');
        }, 2000);
      }
    } catch (error) {
      const errorMessage = error.message || 'Registration failed. Please try again.';
      this.showMessage(errorMessage, 'error');
    } finally {
      this.isLoading = false;
      this.updateSubmitButton();
    }
  }

  showMessage(message, type) {
    const messageElement = document.getElementById('formMessage');
    if (!messageElement) return;

    messageElement.textContent = message;
    messageElement.style.display = 'block';
    messageElement.style.backgroundColor = type === 'success' ? '#d1fae5' : '#fee2e2';
    messageElement.style.color = type === 'success' ? '#065f46' : '#7f1d1d';
    messageElement.style.borderLeft = `4px solid ${type === 'success' ? '#10b981' : '#f5576c'}`;
  }

  updateSubmitButton() {
    const submitBtn = document.getElementById('submitBtn');
    const submitText = document.getElementById('submitText');
    const submitLoader = document.getElementById('submitLoader');

    if (this.isLoading) {
      submitBtn.disabled = true;
      submitText.style.display = 'none';
      submitLoader.style.display = 'inline-block';
    } else {
      submitBtn.disabled = false;
      submitText.style.display = 'inline';
      submitLoader.style.display = 'none';
    }
  }
}
