// ========================================
// Animations JavaScript File
// Advanced animation handlers and effects
// ========================================

(function() {
    'use strict';
    
    // ========================================
    // 1. Advanced Scroll Animations
    // ========================================
    
    class ScrollAnimations {
        constructor() {
            this.elements = [];
            this.init();
        }
        
        init() {
            // Select all elements that should animate on scroll
            this.elements = [
                ...document.querySelectorAll('.service-card'),
                ...document.querySelectorAll('.project-card'),
                ...document.querySelectorAll('.skill-category'),
                ...document.querySelectorAll('.contact-item'),
                ...document.querySelectorAll('.info-item')
            ];
            
            this.setupObserver();
        }
        
        setupObserver() {
            const options = {
                threshold: 0.15,
                rootMargin: '0px 0px -80px 0px'
            };
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry, index) => {
                    if (entry.isIntersecting) {
                        // Add staggered delay
                        const delay = index * 100;
                        
                        setTimeout(() => {
                            entry.target.style.opacity = '1';
                            entry.target.style.transform = 'translateY(0)';
                        }, delay);
                        
                        observer.unobserve(entry.target);
                    }
                });
            }, options);
            
            // Add initial styles and observe
            this.elements.forEach((element) => {
                element.style.opacity = '0';
                element.style.transform = 'translateY(30px)';
                element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                observer.observe(element);
            });
        }
    }
    
    // ========================================
    // 2. Parallax Effect for Hero Section
    // ========================================
    
    class ParallaxEffect {
        constructor() {
            this.heroSection = document.querySelector('.hero-section');
            this.heroContent = document.querySelector('.hero-content');
            this.heroImage = document.querySelector('.hero-image');
            
            if (this.heroSection) {
                this.init();
            }
        }
        
        init() {
            window.addEventListener('scroll', () => {
                this.handleScroll();
            });
        }
        
        handleScroll() {
            const scrolled = window.pageYOffset;
            const limit = this.heroSection.offsetHeight;
            
            if (scrolled <= limit) {
                // Parallax effect for content
                if (this.heroContent) {
                    this.heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
                    this.heroContent.style.opacity = 1 - (scrolled / limit) * 0.8;
                }
                
                // Parallax effect for image
                if (this.heroImage) {
                    this.heroImage.style.transform = `translateY(${scrolled * 0.15}px)`;
                }
            }
        }
    }
    
    // ========================================
    // 3. Mouse Trail Effect (Optional)
    // ========================================
    
    class MouseTrail {
        constructor() {
            this.particles = [];
            this.maxParticles = 20;
            this.colors = ['#2563eb', '#3b82f6', '#8b5cf6', '#f59e0b'];
            
            // Only enable on desktop
            if (window.innerWidth > 768) {
                this.init();
            }
        }
        
        init() {
            document.addEventListener('mousemove', (e) => {
                this.createParticle(e.clientX, e.clientY);
            });
            
            this.animate();
        }
        
        createParticle(x, y) {
            if (this.particles.length >= this.maxParticles) {
                this.particles.shift();
            }
            
            const particle = document.createElement('div');
            particle.className = 'mouse-particle';
            particle.style.cssText = `
                position: fixed;
                pointer-events: none;
                width: 6px;
                height: 6px;
                background: ${this.colors[Math.floor(Math.random() * this.colors.length)]};
                border-radius: 50%;
                left: ${x}px;
                top: ${y}px;
                opacity: 0.6;
                z-index: 9999;
                transition: all 0.3s ease;
            `;
            
            document.body.appendChild(particle);
            this.particles.push(particle);
            
            setTimeout(() => {
                particle.style.opacity = '0';
                particle.style.transform = 'scale(0)';
                setTimeout(() => {
                    if (particle.parentNode) {
                        particle.remove();
                    }
                }, 300);
            }, 100);
        }
        
        animate() {
            requestAnimationFrame(() => this.animate());
        }
    }
    
    // ========================================
    // 4. Hover Tilt Effect for Cards
    // ========================================
    
    class TiltEffect {
        constructor() {
            this.cards = document.querySelectorAll('.project-card, .service-card');
            
            if (this.cards.length > 0 && window.innerWidth > 768) {
                this.init();
            }
        }
        
        init() {
            this.cards.forEach(card => {
                card.addEventListener('mouseenter', () => {
                    card.style.transition = 'transform 0.1s ease';
                });
                
                card.addEventListener('mousemove', (e) => {
                    this.handleMouseMove(e, card);
                });
                
                card.addEventListener('mouseleave', () => {
                    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
                    card.style.transition = 'transform 0.5s ease';
                });
            });
        }
        
        handleMouseMove(e, card) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        }
    }
    
    // ========================================
    // 5. Text Reveal Animation
    // ========================================
    
    class TextReveal {
        constructor() {
            this.titles = document.querySelectorAll('.section-title');
            this.init();
        }
        
        init() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.animateText(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.5
            });
            
            this.titles.forEach(title => {
                observer.observe(title);
            });
        }
        
        animateText(element) {
            const text = element.textContent;
            element.textContent = '';
            element.style.opacity = '1';
            
            text.split('').forEach((char, index) => {
                const span = document.createElement('span');
                span.textContent = char;
                span.style.opacity = '0';
                span.style.display = 'inline-block';
                span.style.animation = `fadeInChar 0.5s ease forwards ${index * 0.03}s`;
                element.appendChild(span);
            });
        }
    }
    
    // Add CSS animation for text reveal
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInChar {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
    
    // ========================================
    // 6. Smooth Counter Animation
    // ========================================
    
    class CounterAnimation {
        constructor() {
            this.counters = document.querySelectorAll('.skill-percentage');
            
            if (this.counters.length > 0) {
                this.init();
            }
        }
        
        init() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.animateCounter(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.5
            });
            
            this.counters.forEach(counter => {
                observer.observe(counter);
            });
        }
        
        animateCounter(element) {
            const target = parseInt(element.textContent);
            const duration = 1500;
            const increment = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    element.textContent = target + '%';
                    clearInterval(timer);
                } else {
                    element.textContent = Math.floor(current) + '%';
                }
            }, 16);
        }
    }
    
    // ========================================
    // 7. Background Animation for Hero
    // ========================================
    
    class BackgroundAnimation {
        constructor() {
            this.canvas = document.createElement('canvas');
            this.ctx = this.canvas.getContext('2d');
            this.particles = [];
            this.particleCount = 50;
            
            // Only on desktop
            if (window.innerWidth > 768) {
                this.init();
            }
        }
        
        init() {
            const heroSection = document.querySelector('.hero-section');
            if (!heroSection) return;
            
            this.canvas.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                pointer-events: none;
                z-index: 1;
                opacity: 0.3;
            `;
            
            heroSection.insertBefore(this.canvas, heroSection.firstChild);
            
            this.resize();
            this.createParticles();
            this.animate();
            
            window.addEventListener('resize', () => this.resize());
        }
        
        resize() {
            this.canvas.width = this.canvas.offsetWidth;
            this.canvas.height = this.canvas.offsetHeight;
        }
        
        createParticles() {
            for (let i = 0; i < this.particleCount; i++) {
                this.particles.push({
                    x: Math.random() * this.canvas.width,
                    y: Math.random() * this.canvas.height,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: (Math.random() - 0.5) * 0.5,
                    radius: Math.random() * 2 + 1
                });
            }
        }
        
        animate() {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            
            this.particles.forEach(particle => {
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
                if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;
                
                this.ctx.beginPath();
                this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
                this.ctx.fillStyle = '#2563eb';
                this.ctx.fill();
            });
            
            // Draw connections
            this.particles.forEach((p1, i) => {
                this.particles.slice(i + 1).forEach(p2 => {
                    const dx = p1.x - p2.x;
                    const dy = p1.y - p2.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < 150) {
                        this.ctx.beginPath();
                        this.ctx.moveTo(p1.x, p1.y);
                        this.ctx.lineTo(p2.x, p2.y);
                        this.ctx.strokeStyle = `rgba(37, 99, 235, ${1 - distance / 150})`;
                        this.ctx.lineWidth = 0.5;
                        this.ctx.stroke();
                    }
                });
            });
            
            requestAnimationFrame(() => this.animate());
        }
    }
    
    // ========================================
    // Initialize All Animations
    // ========================================
    
    document.addEventListener('DOMContentLoaded', function() {
        // Initialize all animation classes
        new ScrollAnimations();
        new ParallaxEffect();
        // new MouseTrail(); // Uncomment to enable mouse trail
        new TiltEffect();
        // new TextReveal(); // Uncomment for text reveal animation
        new CounterAnimation();
        new BackgroundAnimation();
        
        console.log('🎨 All animations initialized');
    });
    
})();
