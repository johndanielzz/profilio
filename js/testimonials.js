// Testimonials Module
export function initTestimonials() {
    const testimonialsData = [
        {
            name: "Sarah Johnson",
            role: "CEO, TechStart Inc.",
            company: "TechStart Inc.",
            content: "John delivered exceptional work on our AI-powered dashboard. His attention to detail and innovative approach exceeded our expectations. The project was completed on time and within budget.",
            rating: 5,
            avatar: "SJ"
        },
        {
            name: "Michael Chen",
            role: "CTO, InnovateLab",
            company: "InnovateLab",
            content: "Working with John was a game-changer for our startup. His expertise in full-stack development and AI integration helped us scale rapidly. Highly recommended!",
            rating: 5,
            avatar: "MC"
        },
        {
            name: "Emily Rodriguez",
            role: "Product Manager, DataFlow",
            company: "DataFlow",
            content: "John's ability to translate complex technical requirements into beautiful, functional interfaces is remarkable. The user experience he created has significantly improved our product adoption.",
            rating: 5,
            avatar: "ER"
        },
        {
            name: "David Kim",
            role: "Founder, NexGen Solutions",
            company: "NexGen Solutions",
            content: "The neural network implementation John built for our recommendation system increased our accuracy by 40%. His deep understanding of machine learning is impressive.",
            rating: 5,
            avatar: "DK"
        },
        {
            name: "Lisa Thompson",
            role: "VP Engineering, CloudTech",
            company: "CloudTech",
            content: "John's code quality and problem-solving skills are outstanding. He quickly adapted to our existing codebase and delivered features that our team couldn't implement efficiently.",
            rating: 5,
            avatar: "LT"
        },
        {
            name: "Robert Garcia",
            role: "Director, AI Research Lab",
            company: "AI Research Lab",
            content: "Collaborating with John on our quantum computing visualization project was enlightening. His innovative approach to complex problems is exactly what we needed.",
            rating: 5,
            avatar: "RG"
        }
    ];

    let currentTestimonialIndex = 0;
    let testimonialInterval;

    function createTestimonialCard(testimonial, index) {
        const card = document.createElement('div');
        card.className = `testimonial-card ${index === 0 ? 'active' : ''}`;
        card.innerHTML = `
            <div class="testimonial-content">
                <div class="testimonial-rating">
                    ${'★'.repeat(testimonial.rating)}
                </div>
                <blockquote class="testimonial-text">
                    "${testimonial.content}"
                </blockquote>
                <div class="testimonial-author">
                    <div class="author-avatar">
                        ${testimonial.avatar}
                    </div>
                    <div class="author-info">
                        <h4 class="author-name">${testimonial.name}</h4>
                        <p class="author-role">${testimonial.role}</p>
                        <p class="author-company">${testimonial.company}</p>
                    </div>
                </div>
            </div>
        `;
        return card;
    }

    function initTestimonialsSection() {
        const testimonialsSection = document.createElement('section');
        testimonialsSection.id = 'testimonials';
        testimonialsSection.className = 'testimonials-section';

        testimonialsSection.innerHTML = `
            <div class="section-header">
                <h2 class="section-title">
                    <span class="title-glow">CLIENT</span>
                    <span class="title-main">TESTIMONIALS</span>
                </h2>
                <p class="section-subtitle">What clients say about my work</p>
            </div>

            <div class="testimonials-container">
                <div class="testimonials-slider" id="testimonialsSlider">
                    <!-- Testimonials will be loaded here -->
                </div>

                <div class="testimonials-navigation">
                    <button class="testimonial-nav-btn" id="prevTestimonial">
                        <i class="fas fa-chevron-left"></i>
                    </button>
                    <div class="testimonial-indicators" id="testimonialIndicators"></div>
                    <button class="testimonial-nav-btn" id="nextTestimonial">
                        <i class="fas fa-chevron-right"></i>
                    </button>
                </div>
            </div>
        `;

        // Insert after projects section
        const projectsSection = document.getElementById('projects');
        projectsSection.parentNode.insertBefore(testimonialsSection, projectsSection.nextSibling);

        // Update navigation
        const navLinks = document.querySelector('.nav-links');
        const testimonialsNav = document.createElement('a');
        testimonialsNav.href = '#testimonials';
        testimonialsNav.className = 'nav-link';
        testimonialsNav.setAttribute('data-nav', 'testimonials');
        testimonialsNav.innerHTML = `
            <i class="fas fa-comments"></i>
            <span>TESTIMONIALS</span>
        `;
        navLinks.appendChild(testimonialsNav);
    }

    function loadTestimonials() {
        const slider = document.getElementById('testimonialsSlider');
        const indicators = document.getElementById('testimonialIndicators');

        testimonialsData.forEach((testimonial, index) => {
            const card = createTestimonialCard(testimonial, index);
            slider.appendChild(card);

            const indicator = document.createElement('button');
            indicator.className = `indicator ${index === 0 ? 'active' : ''}`;
            indicator.setAttribute('data-slide', index);
            indicators.appendChild(indicator);
        });
    }

    function showTestimonial(index) {
        const cards = document.querySelectorAll('.testimonial-card');
        const indicators = document.querySelectorAll('.indicator');

        cards.forEach((card, i) => {
            card.classList.toggle('active', i === index);
        });

        indicators.forEach((indicator, i) => {
            indicator.classList.toggle('active', i === index);
        });

        currentTestimonialIndex = index;
    }

    function nextTestimonial() {
        const nextIndex = (currentTestimonialIndex + 1) % testimonialsData.length;
        showTestimonial(nextIndex);
    }

    function prevTestimonial() {
        const prevIndex = currentTestimonialIndex === 0 ? testimonialsData.length - 1 : currentTestimonialIndex - 1;
        showTestimonial(prevIndex);
    }

    function startAutoSlide() {
        testimonialInterval = setInterval(nextTestimonial, 5000);
    }

    function stopAutoSlide() {
        clearInterval(testimonialInterval);
    }

    function initEventListeners() {
        const prevBtn = document.getElementById('prevTestimonial');
        const nextBtn = document.getElementById('nextTestimonial');
        const indicators = document.querySelectorAll('.indicator');

        prevBtn?.addEventListener('click', () => {
            prevTestimonial();
            stopAutoSlide();
            startAutoSlide();
        });

        nextBtn?.addEventListener('click', () => {
            nextTestimonial();
            stopAutoSlide();
            startAutoSlide();
        });

        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                showTestimonial(index);
                stopAutoSlide();
                startAutoSlide();
            });
        });

        // Pause on hover
        const testimonialsContainer = document.querySelector('.testimonials-container');
        testimonialsContainer?.addEventListener('mouseenter', stopAutoSlide);
        testimonialsContainer?.addEventListener('mouseleave', startAutoSlide);

        // Touch/swipe support for mobile
        let startX = 0;
        let endX = 0;

        testimonialsContainer?.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });

        testimonialsContainer?.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            const diffX = startX - endX;

            if (Math.abs(diffX) > 50) { // Minimum swipe distance
                if (diffX > 0) {
                    nextTestimonial();
                } else {
                    prevTestimonial();
                }
                stopAutoSlide();
                startAutoSlide();
            }
        });
    }

    // Initialize testimonials
    initTestimonialsSection();
    loadTestimonials();
    initEventListeners();
    startAutoSlide();
}