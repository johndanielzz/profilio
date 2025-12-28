// Quantum Background Effects
export function initQuantumEffects() {
    const canvas = document.getElementById('quantumCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;
    
    // Set canvas size
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    // Particle class
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = Math.random() * 3 - 1.5;
            this.speedY = Math.random() * 3 - 1.5;
            this.color = this.getRandomColor();
            this.alpha = Math.random() * 0.5 + 0.2;
            this.waveOffset = Math.random() * Math.PI * 2;
        }
        
        getRandomColor() {
            const theme = document.documentElement.getAttribute('data-theme') || 'cyberpunk';
            const colors = {
                cyberpunk: ['#00f5ff', '#9d00ff', '#ff00ff'],
                synthwave: ['#ff00ff', '#ff6b6b', '#00ffff'],
                matrix: ['#00ff41', '#008f11', '#00ff88'],
                'dark-matter': ['#0066ff', '#00ccff', '#ff3366'],
                'neon-dream': ['#ff00ff', '#00ffff', '#ffff00']
            };
            
            const palette = colors[theme] || colors.cyberpunk;
            return palette[Math.floor(Math.random() * palette.length)];
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            // Wave motion
            this.x += Math.sin(this.waveOffset + this.y * 0.01) * 0.5;
            this.waveOffset += 0.05;
            
            // Bounce off edges
            if (this.x > canvas.width) this.speedX = -Math.abs(this.speedX);
            if (this.x < 0) this.speedX = Math.abs(this.speedX);
            if (this.y > canvas.height) this.speedY = -Math.abs(this.speedY);
            if (this.y < 0) this.speedY = Math.abs(this.speedY);
            
            // Alpha pulse
            this.alpha = 0.2 + Math.sin(Date.now() * 0.001 + this.x * 0.01) * 0.3;
        }
        
        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            
            // Glow effect
            ctx.shadowBlur = 15;
            ctx.shadowColor = this.color;
            ctx.fill();
            ctx.restore();
        }
        
        connect(particles) {
            particles.forEach(particle => {
                const dx = this.x - particle.x;
                const dy = this.y - particle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    ctx.beginPath();
                    ctx.strokeStyle = this.color;
                    ctx.globalAlpha = (1 - distance / 100) * 0.2;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(this.x, this.y);
                    ctx.lineTo(particle.x, particle.y);
                    ctx.stroke();
                }
            });
        }
    }
    
    // Create particles
    function createParticles() {
        particles = [];
        const particleCount = Math.min(100, Math.floor((canvas.width * canvas.height) / 15000));
        
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw gradient background
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        const theme = document.documentElement.getAttribute('data-theme') || 'cyberpunk';
        
        switch(theme) {
            case 'cyberpunk':
                gradient.addColorStop(0, 'rgba(5, 5, 16, 0.1)');
                gradient.addColorStop(1, 'rgba(0, 245, 255, 0.05)');
                break;
            case 'synthwave':
                gradient.addColorStop(0, 'rgba(26, 26, 46, 0.1)');
                gradient.addColorStop(1, 'rgba(255, 0, 255, 0.05)');
                break;
            case 'matrix':
                gradient.addColorStop(0, 'rgba(0, 0, 0, 0.1)');
                gradient.addColorStop(1, 'rgba(0, 255, 65, 0.05)');
                break;
            case 'dark-matter':
                gradient.addColorStop(0, 'rgba(10, 10, 15, 0.1)');
                gradient.addColorStop(1, 'rgba(0, 102, 255, 0.05)');
                break;
            case 'neon-dream':
                gradient.addColorStop(0, 'rgba(17, 0, 17, 0.1)');
                gradient.addColorStop(1, 'rgba(255, 0, 255, 0.05)');
                break;
        }
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Update and draw particles
        particles.forEach(particle => {
            particle.update();
            particle.draw();
            particle.connect(particles);
        });
        
        animationId = requestAnimationFrame(animate);
    }
    
    // Initialize
    function init() {
        resizeCanvas();
        createParticles();
        animate();
    }
    
    // Event listeners
    window.addEventListener('resize', () => {
        resizeCanvas();
        createParticles();
    });
    
    // Theme change observer
    const themeObserver = new MutationObserver(() => {
        createParticles();
    });
    
    themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme']
    });
    
    // Start quantum effects
    init();
    
    // Cleanup function
    return () => {
        if (animationId) {
            cancelAnimationFrame(animationId);
        }
        themeObserver.disconnect();
        window.removeEventListener('resize', resizeCanvas);
    };
}