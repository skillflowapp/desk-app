// Landing Page Component
class LandingPage {
  constructor() {
    this.currentPage = 'landing';
  }

  render() {
    return `
      <div class="landing-container">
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
        
        <!-- Glass Effect Overlay -->
        <div class="glass-overlay">
          <div class="content-wrapper">
            
            <!-- Left Section: Hero Image -->
            <div class="left-section">
              <div class="hero-image-container">
                <img src="../src/assets/person.png" alt="Student" class="hero-image" />
              </div>
            </div>

            <!-- Right Section: Content -->
            <div class="right-section">
              <div class="brand-header">
                <img src="../src/assets/skillflow-icon.png" alt="Skill Flow Logo" class="brand-logo" />
                <!-- <span class="brand-name">Skill Flow</span> --> 
                <!-- If the logo contains the text, we might not need the span, but usually icon is just icon. 
                     The user asked for logo at src/assets/skillflow-icon.png. 
                     The image might have text next to it. I'll add the text for completeness but style it nicely. -->
              </div>
              
              <h1 class="main-title">SKILLFLOW</h1>
              
              <div class="tagline-container">
                <span class="tagline-text">SHARPEN YOUR KNOWLEDGE WITH US</span>
              </div>
              
              <button class="cta-button" id="getStartedBtn">GET STARTED</button>
            </div>
            
          </div>
        </div>
      </div>
    `;
  }

  mount() {
    const container = document.getElementById('app');
    container.innerHTML = this.render();
    this.attachEventListeners();
  }

  attachEventListeners() {
    const getStartedBtn = document.getElementById('getStartedBtn');

    if (getStartedBtn) {
      getStartedBtn.addEventListener('click', () => {
        if (window.navigateTo) {
          window.navigateTo('registration');
        } else {
          console.error("Navigation function not found");
        }
      });
    }
  }
}

// Export for use
window.LandingPage = LandingPage;
