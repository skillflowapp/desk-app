// Main Application Entry Point

class SkillflowApp {
  constructor() {
    this.currentPage = 'landing';
    this.user = null;
    this.init();
  }

  init() {
    // Set up the initial page
    this.render();

    // Listen for page navigation
    this.setupNavigation();
  }

  render() {
    // Render the landing page by default
    const landingPage = new LandingPage();
    landingPage.mount();
  }

  setupNavigation() {
    // Listen for any navigation changes
    document.addEventListener('pagechange', (e) => {
      this.currentPage = e.detail.page;
      this.renderPage(this.currentPage);
    });
  }

  renderPage(page) {
    // Clear previous instance
    window.dashboardPage = null;
    window.loginPage = null;
    window.otpPage = null;
    window.passwordResetPage = null;

    switch (page) {
      case 'landing':
        const landingPage = new LandingPage();
        landingPage.mount('app');
        break;
      case 'registration':
        const registrationPage = new RegistrationPage();
        registrationPage.mount('app');
        break;
      case 'login':
        const loginPage = new LoginPage();
        window.loginPage = loginPage;
        loginPage.mount('app');
        break;
      case 'otp':
        const otpPage = new OTPPage();
        window.otpPage = otpPage;
        otpPage.mount('app');
        break;
      case 'dashboard':
        // Check if user is authenticated
        const token = localStorage.getItem('token');
        if (!token) {
          const loginPage = new LoginPage();
          window.loginPage = loginPage;
          loginPage.mount('app');
          break;
        }
        const dashboardPage = new DashboardPage();
        window.dashboardPage = dashboardPage;
        dashboardPage.mount('app');
        break;
      case 'password-reset':
        const resetPage = new PasswordResetPage();
        window.passwordResetPage = resetPage;
        resetPage.mount('app');
        break;
      default:
        const defaultPage = new LandingPage();
        defaultPage.mount('app');
    }
  }

  setUser(user) {
    this.user = user;
    // Store user in localStorage for persistence
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }

  getUser() {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  }

  async logout() {
    this.setUser(null);
    const landingPage = new LandingPage();
    landingPage.mount();
  }
}

// Initialize the app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new SkillflowApp();
  console.log('SKILLFLOW App initialized');
});

// Global navigation helper
window.navigateTo = function (page) {
  const event = new CustomEvent('pagechange', { detail: { page } });
  document.dispatchEvent(event);
};
