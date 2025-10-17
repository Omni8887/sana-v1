/**
 * National Health Clinic - Main JavaScript
 * Interaktivita a animácie pre web
 */

// ============================================
// 1. HAMBURGER MENU - Mobile Navigation
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-links a');
  
  // Toggle menu pri kliknutí na hamburger
  if (navToggle) {
      navToggle.addEventListener('click', function() {
          navToggle.classList.toggle('active');
          navLinks.classList.toggle('active');
          
          // Prevent scroll keď je menu otvorené (mobile)
          if (navLinks.classList.contains('active')) {
              document.body.style.overflow = 'hidden';
          } else {
              document.body.style.overflow = '';
          }
      });
  }
  
  // Zatvoriť menu pri kliknutí na link
  navItems.forEach(item => {
      item.addEventListener('click', function() {
          if (navLinks.classList.contains('active')) {
              navToggle.classList.remove('active');
              navLinks.classList.remove('active');
              document.body.style.overflow = '';
          }
      });
  });
  
  // Zatvoriť menu pri kliknutí mimo menu
  document.addEventListener('click', function(event) {
      const isClickInsideNav = navLinks.contains(event.target);
      const isClickOnToggle = navToggle.contains(event.target);
      
      if (!isClickInsideNav && !isClickOnToggle && navLinks.classList.contains('active')) {
          navToggle.classList.remove('active');
          navLinks.classList.remove('active');
          document.body.style.overflow = '';
      }
  });
});

// ============================================
// DROPDOWN MENU - Click functionality for mobile
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  
  const dropdowns = document.querySelectorAll('.dropdown');
  
  dropdowns.forEach(dropdown => {
      const link = dropdown.querySelector('.nav-link');
      const menu = dropdown.querySelector('.dropdown-menu');
      
      // Click handler pre mobile
      link.addEventListener('click', function(e) {
          // Na mobile (ak je menu otvorené), povoliť dropdown
          if (window.innerWidth <= 767) {
              e.preventDefault();
              
              // Zatvoriť ostatné dropdowny
              dropdowns.forEach(other => {
                  if (other !== dropdown) {
                      other.classList.remove('active');
                  }
              });
              
              // Toggle current dropdown
              dropdown.classList.toggle('active');
          }
      });
      
      // Hover pre desktop (už je v CSS, toto je len pre istotu)
      if (window.innerWidth > 767) {
          dropdown.addEventListener('mouseenter', function() {
              dropdown.classList.add('active');
          });
          
          dropdown.addEventListener('mouseleave', function() {
              dropdown.classList.remove('active');
          });
      }
  });
  
  // Zatvoriť dropdowny pri kliknutí mimo menu
  document.addEventListener('click', function(e) {
      if (!e.target.closest('.dropdown')) {
          dropdowns.forEach(dropdown => {
              dropdown.classList.remove('active');
          });
      }
  });
  
  // Zatvoriť dropdown pri kliknutí na položku v dropdown menu
  const dropdownLinks = document.querySelectorAll('.dropdown-menu a');
  dropdownLinks.forEach(link => {
      link.addEventListener('click', function() {
          dropdowns.forEach(dropdown => {
              dropdown.classList.remove('active');
          });
          
          // Zatvoriť aj mobilné menu ak je otvorené
          const navLinks = document.querySelector('.nav-links');
          const navToggle = document.querySelector('.nav-toggle');
          if (navLinks && navLinks.classList.contains('active')) {
              navLinks.classList.remove('active');
              navToggle.classList.remove('active');
              document.body.style.overflow = '';
          }
      });
  });
});

// ============================================
// Responsive dropdown handling
// ============================================

let windowWidth = window.innerWidth;

window.addEventListener('resize', function() {
  // Zatvoriť všetky dropdowny pri zmene veľkosti okna
  if (window.innerWidth !== windowWidth) {
      windowWidth = window.innerWidth;
      
      const dropdowns = document.querySelectorAll('.dropdown');
      dropdowns.forEach(dropdown => {
          dropdown.classList.remove('active');
      });
  }
});

// ============================================
// 2. TRANSPARENT NAVIGATION - Scroll Effect
// ============================================

window.addEventListener('scroll', function() {
  const nav = document.querySelector('.nav');
  
  if (window.scrollY > 50) {
      nav.classList.add('scrolled');
  } else {
      nav.classList.remove('scrolled');
  }
});

// ============================================
// 3. SMOOTH SCROLL - Plynulé scrollovanie
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
          const navHeight = document.querySelector('.nav').offsetHeight;
          const targetPosition = targetElement.offsetTop - navHeight - 20;
          
          window.scrollTo({
              top: targetPosition,
              behavior: 'smooth'
          });
      }
  });
});

// ============================================
// 4. SCROLL ANIMATIONS - Fade in on scroll
// ============================================

// Intersection Observer pre animácie pri scrollovaní
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
      if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
      }
  });
}, observerOptions);

// Prvky na animáciu
document.addEventListener('DOMContentLoaded', function() {
  const animatedElements = document.querySelectorAll(
      '.stat-item, .program-card, .feature-item, .step, .about-content, .method-content'
  );
  
  animatedElements.forEach(element => {
      element.style.opacity = '0';
      element.style.transform = 'translateY(30px)';
      element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(element);
  });
});

// CSS class pre animáciu
const style = document.createElement('style');
style.textContent = `
  .animate-in {
      opacity: 1 !important;
      transform: translateY(0) !important;
  }
`;
document.head.appendChild(style);

// ============================================
// 5. LAZY LOADING - Images (voliteľné)
// ============================================

// Native lazy loading pre obrázky
document.addEventListener('DOMContentLoaded', function() {
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              const img = entry.target;
              img.src = img.dataset.src;
              img.classList.add('loaded');
              imageObserver.unobserve(img);
          }
      });
  });
  
  images.forEach(img => imageObserver.observe(img));
});

// ============================================
// 6. SCROLL TO TOP BUTTON
// ============================================

// Pridať "Scroll to top" tlačidlo
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '↑';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.setAttribute('aria-label', 'Scroll to top');
scrollToTopBtn.style.cssText = `
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, #5B8FA3, #D4A574);
  color: white;
  border: none;
  font-size: 24px;
  cursor: pointer;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
  z-index: 999;
  box-shadow: 0 4px 16px rgba(91, 143, 163, 0.3);
`;

document.body.appendChild(scrollToTopBtn);

// Show/hide tlačidlo pri scrollovaní
window.addEventListener('scroll', function() {
  if (window.scrollY > 500) {
      scrollToTopBtn.style.opacity = '1';
      scrollToTopBtn.style.visibility = 'visible';
  } else {
      scrollToTopBtn.style.opacity = '0';
      scrollToTopBtn.style.visibility = 'hidden';
  }
});

// Scroll to top pri kliknutí
scrollToTopBtn.addEventListener('click', function() {
  window.scrollTo({
      top: 0,
      behavior: 'smooth'
  });
});

// Hover efekt
scrollToTopBtn.addEventListener('mouseenter', function() {
  this.style.transform = 'translateY(-5px)';
  this.style.boxShadow = '0 6px 24px rgba(91, 143, 163, 0.4)';
});

scrollToTopBtn.addEventListener('mouseleave', function() {
  this.style.transform = 'translateY(0)';
  this.style.boxShadow = '0 4px 16px rgba(91, 143, 163, 0.3)';
});

// ============================================
// 7. HERO SCROLL INDICATOR
// ============================================

const heroScroll = document.querySelector('.hero-scroll');
if (heroScroll) {
  heroScroll.addEventListener('click', function() {
      const nextSection = document.querySelector('.stats');
      if (nextSection) {
          nextSection.scrollIntoView({ behavior: 'smooth' });
      }
  });
}

// ============================================
// 8. FORM VALIDATION (pripravené pre budúcnosť)
// ============================================

// Ak bude kontaktný formulár, tu bude validácia
function validateForm(form) {
  const requiredFields = form.querySelectorAll('[required]');
  let isValid = true;
  
  requiredFields.forEach(field => {
      if (!field.value.trim()) {
          isValid = false;
          field.classList.add('error');
      } else {
          field.classList.remove('error');
      }
  });
  
  return isValid;
}

// Email validácia
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Telefón validácia (slovenský formát)
function validatePhone(phone) {
  const re = /^(\+421|0)[0-9]{9}$/;
  return re.test(phone.replace(/\s/g, ''));
}

// ============================================
// 9. PERFORMANCE - Debounce Scroll Events
// ============================================

function debounce(func, wait = 10) {
  let timeout;
  return function executedFunction(...args) {
      const later = () => {
          clearTimeout(timeout);
          func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
  };
}

// ============================================
// 10. CONSOLE MESSAGE
// ============================================

console.log('%c🏔️ National Health Clinic', 'color: #5B8FA3; font-size: 20px; font-weight: bold;');
console.log('%cVytvorené s láskou pre regeneráciu v Pieninách', 'color: #D4A574; font-size: 14px;');

// ============================================
// KONIEC - Main JavaScript
// ============================================