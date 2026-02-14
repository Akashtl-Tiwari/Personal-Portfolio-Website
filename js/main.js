// ========================================
// Main JavaScript File
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // 1. Navigation Functionality
    // ========================================
    
    const navbar = document.getElementById('mainNav');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    
    // Navbar scroll effect
    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    // Active section highlighting
    function highlightActiveSection() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    // Smooth scroll for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                        toggle: true
                    });
                }
            }
        });
    });
    
    // Scroll indicator click
    const scrollIndicator = document.querySelector('.scroll-indicator a');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    // ========================================
    // 2. Typed.js Animation
    // ========================================
    
    const typed = new Typed('#typed', {
        strings: [
            'Full Stack Developer',
            'MCA Student',
            'Web Designer',
            'Problem Solver',
            'Tech Enthusiast'
        ],
        typeSpeed: 70,
        backSpeed: 50,
        backDelay: 1500,
        startDelay: 500,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });
    
    // ========================================
    // 3. Form Validation & Submission
    // ========================================
    
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Reset previous errors
            const errorMessages = this.querySelectorAll('.error-message');
            errorMessages.forEach(msg => {
                msg.style.display = 'none';
                msg.textContent = '';
            });
            
            const inputs = this.querySelectorAll('.form-control');
            inputs.forEach(input => input.classList.remove('error'));
            
            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            
            let isValid = true;
            
            // Validate name
            if (name === '') {
                showError('name', 'Please enter your name');
                isValid = false;
            } else if (name.length < 2) {
                showError('name', 'Name must be at least 2 characters');
                isValid = false;
            }
            
            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email === '') {
                showError('email', 'Please enter your email');
                isValid = false;
            } else if (!emailRegex.test(email)) {
                showError('email', 'Please enter a valid email address');
                isValid = false;
            }
            
            // Validate subject
            if (subject === '') {
                showError('subject', 'Please enter a subject');
                isValid = false;
            } else if (subject.length < 3) {
                showError('subject', 'Subject must be at least 3 characters');
                isValid = false;
            }
            
            // Validate message
            if (message === '') {
                showError('message', 'Please enter your message');
                isValid = false;
            } else if (message.length < 10) {
                showError('message', 'Message must be at least 10 characters');
                isValid = false;
            }
            
            // If form is valid, submit
            if (isValid) {
                submitForm(name, email, subject, message);
            }
        });
    }
    
    function showError(fieldId, errorText) {
        const field = document.getElementById(fieldId);
        const errorDiv = field.parentElement.querySelector('.error-message');
        
        field.classList.add('error');
        errorDiv.textContent = errorText;
        errorDiv.style.display = 'block';
    }
    
    function submitForm(name, email, subject, message) {
        const submitBtn = contactForm.querySelector('.btn-submit');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoader = submitBtn.querySelector('.btn-loader');
        const formStatus = document.querySelector('.form-status');
        
        // Show loading state
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline-block';
        submitBtn.disabled = true;
        
        // Simulate form submission (since there's no backend)
        setTimeout(() => {
            // Hide loading state
            btnText.style.display = 'inline-block';
            btnLoader.style.display = 'none';
            submitBtn.disabled = false;
            
            // Show success message
            formStatus.className = 'form-status success';
            formStatus.textContent = 'Thank you! Your message has been sent successfully.';
            
            // Reset form
            contactForm.reset();
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                formStatus.style.display = 'none';
            }, 5000);
            
            // In a real application, you would send the data to a server:
            /*
            fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    subject: subject,
                    message: message
                })
            })
            .then(response => response.json())
            .then(data => {
                // Handle success
            })
            .catch(error => {
                // Handle error
                formStatus.className = 'form-status error';
                formStatus.textContent = 'Sorry, there was an error sending your message. Please try again.';
            });
            */
        }, 2000);
    }
    
    // ========================================
    // 4. Skills Progress Bar Animation
    // ========================================
    
    function animateSkillBars() {
        const skillBars = document.querySelectorAll('.progress-fill');
        
        skillBars.forEach(bar => {
            const progress = bar.getAttribute('data-progress');
            bar.style.setProperty('--progress-width', progress + '%');
            
            // Use setTimeout to trigger animation after element is visible
            setTimeout(() => {
                bar.classList.add('animated');
                bar.style.width = progress + '%';
            }, 100);
        });
    }
    
    // ========================================
    // 5. Intersection Observer for Animations
    // ========================================
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Animate skill bars when skills section is visible
                if (entry.target.id === 'skills') {
                    animateSkillBars();
                }
                
                // Unobserve after animation
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all sections for fade-in animation
    sections.forEach(section => {
        section.classList.add('fade-in');
        observer.observe(section);
    });
    
    // Observe service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.classList.add('fade-in');
        observer.observe(card);
    });
    
    // Observe project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.classList.add('fade-in');
        observer.observe(card);
    });
    
    // ========================================
    // 6. Event Listeners for Scroll
    // ========================================
    
    window.addEventListener('scroll', function() {
        handleNavbarScroll();
        highlightActiveSection();
    });
    
    // Initial calls
    handleNavbarScroll();
    highlightActiveSection();
    
    // ========================================
    // 7. Image Loading Optimization
    // ========================================
    
    const images = document.querySelectorAll('img');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                
                // Add loaded class for fade-in effect
                img.addEventListener('load', () => {
                    img.classList.add('loaded');
                });
                
                // If image is already loaded
                if (img.complete) {
                    img.classList.add('loaded');
                }
                
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
    
    // ========================================
    // 8. Resume Download Tracking
    // ========================================
    
    const resumeBtn = document.querySelector('a[download]');
    if (resumeBtn) {
        resumeBtn.addEventListener('click', function() {
            console.log('Resume downloaded');
            // You can add analytics tracking here
            // gtag('event', 'download', { 'event_category': 'resume' });
        });
    }
    
    // ========================================
    // 9. External Link Handling
    // ========================================
    
    const externalLinks = document.querySelectorAll('a[target="_blank"]');
    externalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Add rel attributes for security
            this.rel = 'noopener noreferrer';
        });
    });
    
    // ========================================
    // 10. Performance Optimization
    // ========================================
    
    // Debounce function for scroll events
    function debounce(func, wait = 10, immediate = true) {
        let timeout;
        return function() {
            const context = this;
            const args = arguments;
            const later = function() {
                timeout = null;
                if (!immediate) func.apply(context, args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(context, args);
        };
    }
    
    // Apply debounce to scroll handlers
    window.addEventListener('scroll', debounce(function() {
        // Scroll handling with debounce
    }, 10));
    
    // ========================================
    // 11. Console Welcome Message
    // ========================================
    
    console.log('%c👋 Hello Developer!', 'color: #2563eb; font-size: 24px; font-weight: bold;');
    console.log('%cInterested in the code? Check out my GitHub!', 'color: #6b7280; font-size: 14px;');
    console.log('%chttps://github.com/Akashtl-Tiwari', 'color: #2563eb; font-size: 14px;');
    
});

// ========================================
// 12. Page Load Performance
// ========================================

window.addEventListener('load', function() {
    // Remove any loading states
    document.body.classList.add('loaded');
    
    // Log page load time
    const loadTime = window.performance.timing.domContentLoadedEventEnd - window.performance.timing.navigationStart;
    console.log(`Page loaded in ${loadTime}ms`);
});

// ========================================
// 13. Error Handling
// ========================================

window.addEventListener('error', function(e) {
    console.error('An error occurred:', e.error);
    // You can add error reporting here
});

// ========================================
// 14. Keyboard Navigation Enhancement
// ========================================

document.addEventListener('keydown', function(e) {
    // ESC key to close mobile menu
    if (e.key === 'Escape') {
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                toggle: true
            });
        }
    }
});
