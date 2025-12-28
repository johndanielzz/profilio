// Main JavaScript File
import { initQuantumEffects } from './quantum.js';
import { initNeuralNetwork } from './neural.js';
import { initVoiceCommands } from './voice.js';
import { initProjects } from './projects.js';
import { initAnimations } from './animations.js';
import { initTerminal } from './terminal.js';
import { initThreeScene } from './threejs-scene.js';
import { initTheme } from './theme.js';
import { initTestimonials } from './testimonials.js';

class Portfolio {
    constructor() {
        this.isLoading = true;
        this.currentSection = 'home';
        this.init();
    }

    async init() {
        // Initialize loading
        this.initLoading();
        
        // Initialize all modules
        await this.initModules();
        
        // Initialize event listeners
        this.initEvents();
        
        // Initialize scroll animations
        this.initScroll();
        
        // Complete loading
        this.completeLoading();
    }

    initLoading() {
        const loadingScreen = document.getElementById('loadingScreen');
        const loadingProgress = document.getElementById('loadingProgress');
        const loadingText = document.getElementById('loadingText');
        
        const loadingSteps = [
            "INITIALIZING QUANTUM CORE...",
            "LOADING NEURAL NETWORKS...",
            "CALIBRATING HOLOGRAPHIC INTERFACE...",
            "SYNCHRONIZING DATA STREAMS...",
            "READY FOR IMMERSION"
        ];
        
        let progress = 0;
        let step = 0;
        
        const updateProgress = () => {
            progress += Math.random() * 20;
            if (progress > 100) progress = 100;
            
            loadingProgress.style.width = `${progress}%`;
            
            // Update text based on progress
            if (progress >= 20 && step < 1) {
                step = 1;
                loadingText.textContent = loadingSteps[step];
            } else if (progress >= 40 && step < 2) {
                step = 2;
                loadingText.textContent = loadingSteps[step];
            } else if (progress >= 60 && step < 3) {
                step = 3;
                loadingText.textContent = loadingSteps[step];
            } else if (progress >= 80 && step < 4) {
                step = 4;
                loadingText.textContent = loadingSteps[step];
            }
            
            if (progress < 100) {
                requestAnimationFrame(updateProgress);
            }
        };
        
        requestAnimationFrame(updateProgress);
    }

    async initModules() {
        // Initialize all modules in parallel
        await Promise.all([
            initTheme(),
            initQuantumEffects(),
            initAnimations(),
            initProjects(),
            initTerminal(),
            initTestimonials()
        ]);
        
        // Initialize modules that depend on others
        initNeuralNetwork();
        initVoiceCommands();
        initThreeScene();
    }

    initEvents() {
        // Navigation
        this.initNavigation();
        
        // Theme toggle
        this.initThemeToggle();
        
        // Terminal toggle
        this.initTerminalToggle();
        
        // Assistant toggle
        this.initAssistantToggle();
        
        // Contact form
        this.initContactForm();
        
        // Project loading
        this.initProjectLoading();
        
        // Counter animations
        this.initCounters();
        
        // Dynamic title
        this.initDynamicTitle();
        
        // Back to top
        this.initBackToTop();
    }

    initNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        const menuToggle = document.getElementById('menuToggle');
        const navLinksContainer = document.querySelector('.nav-links');
        
        // Smooth scroll to sections
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    // Update active nav link
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                    
                    // Scroll to section
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // Update current section
                    this.currentSection = targetId.substring(1);
                    
                    // Close mobile menu if open
                    if (navLinksContainer.classList.contains('active')) {
                        navLinksContainer.classList.remove('active');
                    }
                }
            });
        });
        
        // Mobile menu toggle
        menuToggle?.addEventListener('click', () => {
            navLinksContainer.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.quantum-nav') && navLinksContainer.classList.contains('active')) {
                navLinksContainer.classList.remove('active');
            }
        });
        
        // Touch swipe navigation for mobile
        this.initTouchNavigation();
    }

    initTouchNavigation() {
        let startY = 0;
        let endY = 0;
        const sections = ['home', 'about', 'skills', 'experience', 'projects', 'testimonials', 'contact'];
        
        document.addEventListener('touchstart', (e) => {
            startY = e.touches[0].clientY;
        });
        
        document.addEventListener('touchend', (e) => {
            endY = e.changedTouches[0].clientY;
            const diffY = startY - endY;
            const minSwipeDistance = 100;
            
            if (Math.abs(diffY) > minSwipeDistance) {
                const currentIndex = sections.indexOf(this.currentSection);
                let nextIndex;
                
                if (diffY > 0 && currentIndex < sections.length - 1) {
                    // Swipe up - next section
                    nextIndex = currentIndex + 1;
                } else if (diffY < 0 && currentIndex > 0) {
                    // Swipe down - previous section
                    nextIndex = currentIndex - 1;
                }
                
                if (nextIndex !== undefined) {
                    const nextSection = sections[nextIndex];
                    const navLink = document.querySelector(`[data-nav="${nextSection}"]`);
                    if (navLink) {
                        navLink.click();
                    }
                }
            }
        });
    }

    initThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        themeToggle?.addEventListener('click', () => {
            const themes = ['cyberpunk', 'synthwave', 'matrix', 'dark-matter', 'neon-dream'];
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const currentIndex = themes.indexOf(currentTheme);
            const nextIndex = (currentIndex + 1) % themes.length;
            
            document.documentElement.setAttribute('data-theme', themes[nextIndex]);
            
            // Save theme preference
            localStorage.setItem('portfolio-theme', themes[nextIndex]);
            
            // Show notification
            this.showNotification(`Theme changed to ${themes[nextIndex]}`);
        });
        
        // Load saved theme
        const savedTheme = localStorage.getItem('portfolio-theme');
        if (savedTheme) {
            document.documentElement.setAttribute('data-theme', savedTheme);
        }
    }

    initTerminalToggle() {
        const terminalToggle = document.getElementById('terminalToggle');
        const codeTerminal = document.getElementById('codeTerminal');
        const termClose = document.getElementById('termClose');
        const termMinimize = document.getElementById('termMinimize');
        
        let isMinimized = false;
        
        terminalToggle?.addEventListener('click', () => {
            codeTerminal.classList.toggle('active');
        });
        
        termClose?.addEventListener('click', () => {
            codeTerminal.classList.remove('active');
        });
        
        termMinimize?.addEventListener('click', () => {
            isMinimized = !isMinimized;
            const terminalBody = codeTerminal.querySelector('.terminal-body');
            
            if (isMinimized) {
                terminalBody.style.display = 'none';
                termMinimize.innerHTML = '<i class="fas fa-plus"></i>';
            } else {
                terminalBody.style.display = 'block';
                termMinimize.innerHTML = '<i class="fas fa-minus"></i>';
            }
        });
    }

    initAssistantToggle() {
        const assistantOpen = document.getElementById('assistantOpen');
        const assistantToggle = document.getElementById('assistantToggle');
        const aiAssistant = document.getElementById('aiAssistant');
        
        assistantOpen?.addEventListener('click', () => {
            aiAssistant.classList.add('active');
        });
        
        assistantToggle?.addEventListener('click', () => {
            aiAssistant.classList.toggle('active');
        });
    }

    initBackToTop() {
        const backToTopBtn = document.getElementById('backToTop');
        
        // Show/hide button based on scroll position
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });
        
        // Scroll to top when clicked
        backToTopBtn?.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    initContactForm() {
        const contactForm = document.getElementById('contactForm');
        contactForm?.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Simple validation
            if (!data.name || !data.email || !data.message) {
                this.showNotification('Please fill in all required fields', 'error');
                return;
            }
            
            // Show loading state
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> SENDING...';
            submitBtn.disabled = true;
            
            try {
                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 1500));
                
                // Success
                this.showNotification('Message sent successfully!', 'success');
                contactForm.reset();
                
                // Add to terminal output
                const terminalOutput = document.getElementById('terminalOutput');
                if (terminalOutput) {
                    const message = `> Message sent: ${data.name} - ${data.subject || 'No Subject'}`;
                    terminalOutput.innerHTML += `<div class="output-line">${message}</div>`;
                    terminalOutput.scrollTop = terminalOutput.scrollHeight;
                }
            } catch (error) {
                this.showNotification('Failed to send message. Please try again.', 'error');
            } finally {
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    initProjectLoading() {
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        const viewProjectsBtn = document.getElementById('viewProjectsBtn');
        
        loadMoreBtn?.addEventListener('click', async () => {
            loadMoreBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> LOADING...';
            loadMoreBtn.disabled = true;
            
            // Simulate loading delay
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // Load more projects (this would be replaced with actual API call)
            this.showNotification('Loading more projects...');
            
            // Reset button
            loadMoreBtn.innerHTML = '<i class="fas fa-sync-alt"></i> LOAD MORE PROJECTS';
            loadMoreBtn.disabled = false;
        });
        
        viewProjectsBtn?.addEventListener('click', () => {
            document.querySelector('#projects').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    }

    initCounters() {
        const observerOptions = {
            threshold: 0.5,
            rootMargin: '0px 0px -100px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counters = entry.target.querySelectorAll('.counter, .stat-value');
                    
                    counters.forEach(counter => {
                        const target = parseInt(counter.getAttribute('data-count') || 
                                             counter.getAttribute('data-value') || 
                                             0);
                        const duration = 2000;
                        const increment = target / (duration / 16);
                        let current = 0;
                        
                        const updateCounter = () => {
                            current += increment;
                            if (current < target) {
                                counter.textContent = Math.floor(current);
                                requestAnimationFrame(updateCounter);
                            } else {
                                counter.textContent = target;
                            }
                        };
                        
                        updateCounter();
                    });
                    
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        // Observe sections with counters
        const sections = document.querySelectorAll('.hero-section, .skills-section');
        sections.forEach(section => observer.observe(section));
    }

    initDynamicTitle() {
        const dynamicTitle = document.getElementById('dynamicTitle');
        if (!dynamicTitle) return;
        
        const titles = [
            'WEB DEVELOPER',
            'AI SPECIALIST',
            'FULL-STACK ENGINEER',
            'PROBLEM SOLVER',
            'TECH ENTHUSIAST'
        ];
        
        let index = 0;
        
        const updateTitle = () => {
            dynamicTitle.style.opacity = '0';
            
            setTimeout(() => {
                dynamicTitle.textContent = titles[index];
                dynamicTitle.style.opacity = '1';
                index = (index + 1) % titles.length;
            }, 500);
        };
        
        // Initial update
        updateTitle();
        
        // Update every 3 seconds
        setInterval(updateTitle, 3000);
    }

    initScroll() {
        let lastScrollTop = 0;
        const quantumNav = document.getElementById('quantumNav');
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Show/hide navigation on scroll
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                quantumNav.style.transform = 'translateY(-100%)';
            } else {
                quantumNav.style.transform = 'translateY(0)';
            }
            
            lastScrollTop = scrollTop;
            
            // Update active nav link based on scroll position
            this.updateActiveNavLink();
            
            // Animate elements on scroll
            this.animateOnScroll();
        });
    }

    updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    animateOnScroll() {
        const elements = document.querySelectorAll('.scroll-animate');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('visible');
            }
        });
    }

    showNotification(message, type = 'info') {
        const notification = document.getElementById('notification');
        const notificationText = notification.querySelector('.notification-text');
        
        notificationText.textContent = message;
        notification.className = `notification active ${type}`;
        
        // Auto hide after 3 seconds
        setTimeout(() => {
            notification.classList.remove('active');
        }, 3000);
    }

    completeLoading() {
        setTimeout(() => {
            const loadingScreen = document.getElementById('loadingScreen');
            loadingScreen.classList.add('hidden');
            
            this.isLoading = false;
            
            // Show welcome notification
            this.showNotification('Portfolio loaded successfully! Welcome!', 'success');
            
            // Add to terminal
            const terminalOutput = document.getElementById('terminalOutput');
            if (terminalOutput) {
                terminalOutput.innerHTML += '<div class="output-line">> Portfolio initialization complete</div>';
                terminalOutput.innerHTML += '<div class="output-line">> Welcome to John Okoye\'s Portfolio</div>';
                terminalOutput.scrollTop = terminalOutput.scrollHeight;
            }
        }, 1000);
    }
}

// Initialize portfolio when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.portfolio = new Portfolio();
});

// Export for module usage
export default Portfolio;