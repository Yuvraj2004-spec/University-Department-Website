// CU Background Component - Vanilla JS
class CUBackground {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) {
      console.error(`Container with id "${containerId}" not found`);
      return;
    }
    this.init();
  }

  init() {
    // Create the main background structure
    this.createBackground();
    // Add particle effects
    this.createParticles();
    // Add smooth scroll to buttons
    this.addScrollBehavior();
  }

  createBackground() {
    // Clear existing content
    this.container.innerHTML = '';
    
    // Add cu-background class
    this.container.classList.add('cu-background');

    // Create particles container
    const particlesDiv = document.createElement('div');
    particlesDiv.className = 'cu-particles';
    particlesDiv.id = 'cu-particles';
    this.container.appendChild(particlesDiv);

    // Create overlay content
    const overlay = document.createElement('div');
    overlay.className = 'cu-overlay';
    
    overlay.innerHTML = `
      <img src="assets/images/cu-logo.png" alt="Chandigarh University Logo" class="cu-logo" 
           onerror="this.style.display='none'">
      <h1 class="cu-title">Department of Biotechnology & Food Technology</h1>
      <h2 class="cu-subtitle">Chandigarh University</h2>
      <p class="cu-description">
        Innovating the Future of Life Sciences with cutting-edge research, 
        world-class facilities, and industry-leading faculty
      </p>
      <div class="cu-cta-buttons">
        <a href="faculty.html" class="cu-btn cu-btn-primary">
          <i class="fas fa-users"></i> Meet Our Faculty
        </a>
        <a href="contact.html" class="cu-btn cu-btn-outline">
          <i class="fas fa-envelope"></i> Get in Touch
        </a>
      </div>
    `;
    
    this.container.appendChild(overlay);
  }

  createParticles() {
    const particlesContainer = document.getElementById('cu-particles');
    if (!particlesContainer) return;

    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'cu-particle';
      
      // Random size between 2px and 6px
      const size = Math.random() * 4 + 2;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      
      // Random horizontal position
      particle.style.left = `${Math.random() * 100}%`;
      
      // Random starting position
      particle.style.bottom = `${-10}%`;
      
      // Random animation delay
      particle.style.animationDelay = `${Math.random() * 20}s`;
      
      // Random animation duration (slower or faster)
      particle.style.animationDuration = `${15 + Math.random() * 10}s`;
      
      // Alternate colors
      if (Math.random() > 0.5) {
        particle.style.background = 'rgba(0, 217, 255, 0.4)';
      }
      
      particlesContainer.appendChild(particle);
    }
  }

  addScrollBehavior() {
    // Add smooth scroll to all internal links
    const links = this.container.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Check if cu-hero-section exists
  const cuHeroSection = document.getElementById('cu-hero-section');
  if (cuHeroSection) {
    new CUBackground('cu-hero-section');
  }
});

// Export for module usage (optional)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CUBackground;
}
