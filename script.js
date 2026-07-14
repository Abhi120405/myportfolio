// script.js - all original functionality preserved

document.addEventListener('DOMContentLoaded', () => {
    // Configuration object for easy customization
    const config = {
        animation: {
            duration: 800,
            once: true,
            easing: 'ease-in-out'
        },
        particles: {
            density: 80,
            color: '#6366f1',
            size: 3,
            hoverDistance: 140
        },
        scroll: {
            offset: 80,
            topThreshold: 300
        }
    };

    // Initialize AOS animation library
    const initAnimations = () => {
        if (typeof AOS !== 'undefined') {
            AOS.init(config.animation);
        }
    };

    // Theme management with localStorage persistence
    class ThemeManager {
        constructor() {
            this.themeToggle = document.getElementById('themeToggle');
            this.icon = this.themeToggle?.querySelector('i');
            this.init();
        }

        get preferredTheme() {
            return localStorage.getItem('theme') || 'dark';
        }

        set preferredTheme(theme) {
            localStorage.setItem('theme', theme);
        }

        applyTheme(theme) {
            document.body.setAttribute('data-theme', theme);
            if (this.icon) {
                this.icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
            }
        }

        init() {
            if (!this.themeToggle) return;

            this.applyTheme(this.preferredTheme);
            
            this.themeToggle.addEventListener('click', () => {
                const currentTheme = document.body.getAttribute('data-theme');
                const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
                this.applyTheme(newTheme);
                this.preferredTheme = newTheme;
            });
        }
    }

    // Smooth scrolling functionality
    class SmoothScroller {
        constructor() {
            this.scrollTopBtn = document.querySelector('.scroll-top');
            this.init();
        }

        scrollTo(target, offset = 0) {
            if (!target) return;
            
            window.scrollTo({
                top: target.offsetTop - offset,
                behavior: 'smooth'
            });
        }

        handleNavClick(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        }

        init() {
            // Set up scroll-to-top button
            if (this.scrollTopBtn) {
                window.addEventListener('scroll', () => {
                    this.scrollTopBtn.classList.toggle('active', window.pageYOffset > config.scroll.topThreshold);
                });

                this.scrollTopBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.scrollTo(document.body);
                });
            }

            // Set up smooth scrolling for anchor links
            document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(anchor => {
                anchor.addEventListener('click', this.handleNavClick.bind(anchor));
            });
        }
    }

    // Particles.js initializer
    const initParticles = () => {
        if (typeof particlesJS !== 'undefined') {
            particlesJS("particles-js", {
                particles: {
                    number: {
                        value: config.particles.density,
                        density: {
                            enable: true,
                            value_area: 800
                        }
                    },
                    color: { value: config.particles.color },
                    shape: { type: "circle" },
                    opacity: { value: 0.5 },
                    size: { value: config.particles.size, random: true },
                    line_linked: {
                        enable: true,
                        distance: 150,
                        color: config.particles.color,
                        opacity: 0.4,
                        width: 1
                    },
                    move: {
                        enable: true,
                        speed: 2,
                        direction: "none",
                        random: false
                    }
                },
                interactivity: {
                    detect_on: "canvas",
                    events: {
                        onhover: {
                            enable: true,
                            mode: "grab"
                        },
                        onclick: {
                            enable: true,
                            mode: "push"
                        },
                        resize: true
                    },
                    modes: {
                        grab: {
                            distance: config.particles.hoverDistance,
                            line_linked: { opacity: 1 }
                        },
                        push: { particles_nb: 4 }
                    }
                },
                retina_detect: true
            });
        }
    };

    // Form handler with fetch API (demo version with alert)
    class FormHandler {
        constructor(formId) {
            this.form = document.getElementById(formId);
            if (this.form) {
                this.notification = this.createNotification();
                this.init();
            }
        }

        createNotification() {
            const notification = document.createElement('div');
            notification.className = 'form-notification hidden';
            document.body.appendChild(notification);
            return notification;
        }

        showNotification(message, isSuccess = true) {
            this.notification.textContent = message;
            this.notification.className = `form-notification ${isSuccess ? 'success' : 'error'}`;
            
            setTimeout(() => {
                this.notification.classList.remove('hidden');
            }, 10);

            setTimeout(() => {
                this.notification.classList.add('hidden');
            }, 5000);
        }

        async handleSubmit(e) {
            e.preventDefault();
            
            // Show loading state
            const submitButton = this.form.querySelector('button[type="submit"]');
            const originalButtonText = submitButton.innerHTML;
            submitButton.disabled = true;
            submitButton.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';

            // Simulate network request
            setTimeout(() => {
                this.showNotification('Thank you for your message! I will get back to you soon.', true);
                this.form.reset();
                submitButton.disabled = false;
                submitButton.innerHTML = originalButtonText;
            }, 1000);
        }

        init() {
            this.form.addEventListener('submit', this.handleSubmit.bind(this));
        }
    }

    // Skill animation manager using IntersectionObserver
    class SkillAnimator {
        constructor() {
            this.skillLevels = document.querySelectorAll('.skill-level');
            this.observer = new IntersectionObserver(this.handleIntersection.bind(this), {
                threshold: 0.1
            });
            this.init();
        }

        animateBar(bar) {
            const level = bar.dataset.level;
            bar.style.setProperty('--level-width', '0%');
            setTimeout(() => {
                bar.style.setProperty('--level-width', `${level}%`);
                // Force reflow to ensure transition works
                void bar.offsetWidth;
                bar.classList.add('animated');
            }, 100);
        }

        handleIntersection(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.skillLevels.forEach(bar => {
                        if (entry.target.contains(bar) && !bar.classList.contains('animated')) {
                            this.animateBar(bar);
                        }
                    });
                    this.observer.unobserve(entry.target);
                }
            });
        }

        init() {
            const skillsSection = document.getElementById('skills');
            if (skillsSection) {
                this.observer.observe(skillsSection);
            }
        }
    }

    // Set current year in footer
    const setCurrentYear = () => {
        const yearElement = document.getElementById('year');
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }
    };

    // Initialize all components
    const init = () => {
        initAnimations();
        new ThemeManager();
        new SmoothScroller();
        initParticles();
        new FormHandler('contactForm');
        new SkillAnimator();
        setCurrentYear();
    };

    init();
});