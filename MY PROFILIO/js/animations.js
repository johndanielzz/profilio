// Animations and Effects
export function initAnimations() {
    // Initialize skill bars
    initSkillBars();
    
    // Initialize counters
    initCounters();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Initialize hover effects
    initHoverEffects();
    
    // Initialize particle effects
    initParticleEffects();
    
    // Initialize typing effect
    initTypingEffect();
}

function initSkillBars() {
    const skillItems = document.querySelectorAll('.skill-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillItem = entry.target;
                const level = skillItem.dataset.level;
                const skillBar = skillItem.querySelector('.skill-level');
                
                if (skillBar) {
                    skillBar.style.width = `${level}%`;
                    skillBar.style.transition = 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)';
                }
                
                observer.unobserve(skillItem);
            }
        });
    }, { threshold: 0.5 });
    
    skillItems.forEach(item => observer.observe(item));
}

function initCounters() {
    const counters = document.querySelectorAll('.counter, .stat-value[data-value]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.dataset.count || counter.dataset.value || 0);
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
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.scroll-animate');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Add staggered delay for children
                const children = entry.target.querySelectorAll('.child-animate');
                children.forEach((child, index) => {
                    child.style.animationDelay = `${index * 0.1}s`;
                    child.classList.add('animate-slide-in-up');
                });
            }
        });
    }, { threshold: 0.1 });
    
    animatedElements.forEach(element => observer.observe(element));
}

function initHoverEffects() {
    // Add hover effects to interactive elements
    const hoverElements = document.querySelectorAll('.control-btn, .action-btn, .project-btn, .tech-icon, .social-icon');
    
    hoverElements.forEach(element => {
        element.addEventListener('mouseenter', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            element.style.setProperty('--mouse-x', `${x}px`);
            element.style.setProperty('--mouse-y', `${y}px`);
            
            // Add ripple effect
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            element.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.removeProperty('--mouse-x');
            element.style.removeProperty('--mouse-y');
        });
    });
    
    // Add CSS for ripple effect
    const style = document.createElement('style');
    style.textContent = `
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .control-btn, .action-btn, .project-btn, .tech-icon, .social-icon {
            position: relative;
            overflow: hidden;
        }
    `;
    document.head.appendChild(style);
}

function initParticleEffects() {
    // Create floating particles
    const particlesContainer = document.querySelector('.floating-particles');
    if (!particlesContainer) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random position
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        
        // Random size
        const size = Math.random() * 4 + 1;
        
        // Random animation delay and duration
        const delay = Math.random() * 5;
        const duration = Math.random() * 10 + 10;
        
        // Set styles
        particle.style.cssText = `
            position: absolute;
            left: ${left}%;
            top: ${top}%;
            width: ${size}px;
            height: ${size}px;
            background: var(--primary);
            border-radius: 50%;
            opacity: ${Math.random() * 0.3 + 0.1};
            animation: floatParticles ${duration}s linear ${delay}s infinite;
            box-shadow: 0 0 ${size * 2}px var(--primary);
        `;
        
        particlesContainer.appendChild(particle);
    }
}

function initTypingEffect() {
    const dynamicTitle = document.getElementById('dynamicTitle');
    if (!dynamicTitle) return;
    
    const titles = [
        'WEB DEVELOPER',
        'AI SPECIALIST',
        'FULL-STACK ENGINEER',
        'PROBLEM SOLVER',
        'TECH ENTHUSIAST'
    ];
    
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isPaused = false;
    
    function type() {
        if (isPaused) return;
        
        const currentTitle = titles[titleIndex];
        
        if (!isDeleting) {
            // Typing forward
            dynamicTitle.textContent = currentTitle.substring(0, charIndex + 1);
            charIndex++;
            
            if (charIndex === currentTitle.length) {
                isPaused = true;
                setTimeout(() => {
                    isPaused = false;
                    isDeleting = true;
                    setTimeout(type, 100);
                }, 2000); // Pause at end
            } else {
                setTimeout(type, 100);
            }
        } else {
            // Deleting backward
            dynamicTitle.textContent = currentTitle.substring(0, charIndex - 1);
            charIndex--;
            
            if (charIndex === 0) {
                isDeleting = false;
                titleIndex = (titleIndex + 1) % titles.length;
                setTimeout(type, 500); // Pause before next title
            } else {
                setTimeout(type, 50);
            }
        }
    }
    
    // Start typing effect
    setTimeout(type, 1000);
}

// Export animation utilities
export function fadeIn(element, duration = 600) {
    element.style.opacity = '0';
    element.style.transition = `opacity ${duration}ms ease`;
    
    requestAnimationFrame(() => {
        element.style.opacity = '1';
    });
}

export function slideIn(element, direction = 'up', duration = 600) {
    const directions = {
        up: 'translateY(20px)',
        down: 'translateY(-20px)',
        left: 'translateX(20px)',
        right: 'translateX(-20px)'
    };
    
    element.style.opacity = '0';
    element.style.transform = directions[direction] || directions.up;
    element.style.transition = `opacity ${duration}ms ease, transform ${duration}ms ease`;
    
    requestAnimationFrame(() => {
        element.style.opacity = '1';
        element.style.transform = 'translate(0)';
    });
}

export function shake(element, intensity = 5) {
    element.style.animation = 'none';
    
    requestAnimationFrame(() => {
        element.style.animation = `shake 0.5s ease-in-out`;
        
        // Create shake keyframes
        const style = document.createElement('style');
        if (!document.querySelector('#shake-keyframes')) {
            style.id = 'shake-keyframes';
            style.textContent = `
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-${intensity}px); }
                    75% { transform: translateX(${intensity}px); }
                }
            `;
            document.head.appendChild(style);
        }
        
        setTimeout(() => {
            element.style.animation = '';
        }, 500);
    });
}

export function pulse(element, count = 3) {
    element.style.animation = 'none';
    
    requestAnimationFrame(() => {
        element.style.animation = `pulse 0.5s ease ${count}`;
        
        setTimeout(() => {
            element.style.animation = '';
        }, 500 * count);
    });
}