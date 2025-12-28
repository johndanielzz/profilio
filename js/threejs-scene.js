// Three.js 3D Scene
export function initThreeScene() {
    // Check if Three.js is available
    if (typeof THREE === 'undefined') {
        console.warn('Three.js not loaded. Skipping 3D scene initialization.');
        return;
    }
    
    // Check if we should initialize (only on desktop)
    if (window.innerWidth < 768) {
        return;
    }
    
    const sceneContainer = document.querySelector('.profile-hologram');
    if (!sceneContainer) return;
    
    let scene, camera, renderer, particles;
    let mouseX = 0, mouseY = 0;
    let windowHalfX = window.innerWidth / 2;
    let windowHalfY = window.innerHeight / 2;
    
    function init() {
        // Create scene
        scene = new THREE.Scene();
        
        // Create camera
        camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
        camera.position.z = 5;
        
        // Create renderer
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(400, 400);
        renderer.setClearColor(0x000000, 0);
        
        // Add to container
        const canvasContainer = document.createElement('div');
        canvasContainer.className = 'threejs-canvas';
        canvasContainer.style.position = 'absolute';
        canvasContainer.style.top = '0';
        canvasContainer.style.left = '0';
        canvasContainer.style.width = '100%';
        canvasContainer.style.height = '100%';
        canvasContainer.style.zIndex = '1';
        canvasContainer.appendChild(renderer.domElement);
        sceneContainer.appendChild(canvasContainer);
        
        // Create particles
        createParticles();
        
        // Add lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        scene.add(ambientLight);
        
        const pointLight = new THREE.PointLight(0x00f5ff, 1);
        pointLight.position.set(5, 5, 5);
        scene.add(pointLight);
        
        // Handle window resize
        window.addEventListener('resize', onWindowResize);
        
        // Handle mouse movement
        document.addEventListener('mousemove', onDocumentMouseMove);
        
        // Start animation
        animate();
    }
    
    function createParticles() {
        const particlesGeometry = new THREE.BufferGeometry();
        const count = 5000;
        
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        
        for (let i = 0; i < count * 3; i += 3) {
            // Positions
            positions[i] = (Math.random() - 0.5) * 10;
            positions[i + 1] = (Math.random() - 0.5) * 10;
            positions[i + 2] = (Math.random() - 0.5) * 10;
            
            // Colors based on theme
            const theme = document.documentElement.getAttribute('data-theme') || 'cyberpunk';
            let color;
            
            switch(theme) {
                case 'cyberpunk': color = new THREE.Color(0x00f5ff); break;
                case 'synthwave': color = new THREE.Color(0xff00ff); break;
                case 'matrix': color = new THREE.Color(0x00ff41); break;
                case 'dark-matter': color = new THREE.Color(0x0066ff); break;
                case 'neon-dream': color = new THREE.Color(0xff00ff); break;
                default: color = new THREE.Color(0x00f5ff);
            }
            
            colors[i] = color.r;
            colors[i + 1] = color.g;
            colors[i + 2] = color.b;
        }
        
        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        
        const particlesMaterial = new THREE.PointsMaterial({
            size: 0.02,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
        });
        
        particles = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(particles);
    }
    
    function onWindowResize() {
        windowHalfX = window.innerWidth / 2;
        windowHalfY = window.innerHeight / 2;
        
        camera.aspect = 1;
        camera.updateProjectionMatrix();
        renderer.setSize(400, 400);
    }
    
    function onDocumentMouseMove(event) {
        mouseX = (event.clientX - windowHalfX) * 0.0005;
        mouseY = (event.clientY - windowHalfY) * 0.0005;
    }
    
    function animate() {
        requestAnimationFrame(animate);
        
        // Rotate particles
        if (particles) {
            particles.rotation.x += 0.001;
            particles.rotation.y += 0.002;
            
            // Mouse interaction
            particles.rotation.x += mouseY * 0.5;
            particles.rotation.y += mouseX * 0.5;
        }
        
        renderer.render(scene, camera);
    }
    
    // Update particles color on theme change
    function updateParticlesColor() {
        if (!particles) return;
        
        const theme = document.documentElement.getAttribute('data-theme') || 'cyberpunk';
        let color;
        
        switch(theme) {
            case 'cyberpunk': color = new THREE.Color(0x00f5ff); break;
            case 'synthwave': color = new THREE.Color(0xff00ff); break;
            case 'matrix': color = new THREE.Color(0x00ff41); break;
            case 'dark-matter': color = new THREE.Color(0x0066ff); break;
            case 'neon-dream': color = new THREE.Color(0xff00ff); break;
            default: color = new THREE.Color(0x00f5ff);
        }
        
        const colors = particles.geometry.attributes.color.array;
        for (let i = 0; i < colors.length; i += 3) {
            colors[i] = color.r;
            colors[i + 1] = color.g;
            colors[i + 2] = color.b;
        }
        
        particles.geometry.attributes.color.needsUpdate = true;
    }
    
    // Theme change observer
    const themeObserver = new MutationObserver(updateParticlesColor);
    themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme']
    });
    
    // Initialize on load
    window.addEventListener('load', init);
    
    // Cleanup
    return () => {
        window.removeEventListener('resize', onWindowResize);
        document.removeEventListener('mousemove', onDocumentMouseMove);
        window.removeEventListener('load', init);
        themeObserver.disconnect();
        
        if (renderer) {
            renderer.dispose();
        }
        if (scene) {
            scene.traverse(object => {
                if (object.geometry) object.geometry.dispose();
                if (object.material) object.material.dispose();
            });
        }
    };
}