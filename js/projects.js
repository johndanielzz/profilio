// Projects Management
export function initProjects() {
    const projectsGrid = document.getElementById('projectsGrid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    if (!projectsGrid) return;
    
    // Projects data
    const projects = [
        {
            id: 1,
            title: 'AI-Powered E-commerce Platform',
            description: 'Intelligent e-commerce platform with machine learning recommendations and real-time analytics.',
            tags: ['React', 'Node.js', 'TensorFlow', 'MongoDB'],
            category: 'ai',
            image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
        },
        {
            id: 2,
            title: 'Real-time Analytics Dashboard',
            description: 'Interactive dashboard for monitoring business metrics with WebSocket updates.',
            tags: ['Vue.js', 'D3.js', 'WebSocket', 'Express'],
            category: 'web',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
        },
        {
            id: 3,
            title: 'Smart Chatbot Framework',
            description: 'Customizable chatbot framework with NLP capabilities and multi-platform support.',
            tags: ['Python', 'TensorFlow', 'FastAPI', 'React'],
            category: 'ai',
            image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
        },
        {
            id: 4,
            title: 'Mobile Health Application',
            description: 'Health monitoring app with AI-powered symptom analysis and doctor consultation.',
            tags: ['React Native', 'GraphQL', 'AWS', 'Python'],
            category: 'mobile',
            image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
        },
        {
            id: 5,
            title: 'Blockchain Voting System',
            description: 'Decentralized voting platform with smart contracts and transparent results.',
            tags: ['Solidity', 'Web3.js', 'React', 'IPFS'],
            category: 'web',
            image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
        },
        {
            id: 6,
            title: 'Cloud Management Platform',
            description: 'Centralized platform for managing cloud resources across multiple providers.',
            tags: ['AWS', 'Kubernetes', 'React', 'Node.js'],
            category: 'fullstack',
            image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
        }
    ];
    
    // Render projects
    function renderProjects(filter = 'all') {
        projectsGrid.innerHTML = '';
        
        const filteredProjects = filter === 'all' 
            ? projects 
            : projects.filter(project => project.category === filter);
        
        filteredProjects.forEach(project => {
            const projectCard = createProjectCard(project);
            projectsGrid.appendChild(projectCard);
        });
        
        // Add scroll animation
        setTimeout(() => {
            const cards = projectsGrid.querySelectorAll('.project-card');
            cards.forEach((card, index) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 100);
            });
        }, 100);
    }
    
    // Create project card element
    function createProjectCard(project) {
        const card = document.createElement('div');
        card.className = 'project-card scroll-animate';
        card.dataset.category = project.category;
        
        card.innerHTML = `
            <div class="project-image" style="background: linear-gradient(45deg, var(--primary), var(--secondary));">
                <div class="project-overlay">
                    <div class="project-tech">
                        ${project.tags.map(tag => `<span>${tag}</span>`).join('')}
                    </div>
                </div>
            </div>
            <div class="project-content">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-actions">
                    <button class="project-btn" onclick="viewProject(${project.id})">
                        <i class="fas fa-eye"></i>
                        VIEW DETAILS
                    </button>
                    <button class="project-btn outline" onclick="viewCode(${project.id})">
                        <i class="fab fa-github"></i>
                        VIEW CODE
                    </button>
                </div>
            </div>
        `;
        
        // Add hover effect
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px)';
            card.style.boxShadow = '0 20px 40px rgba(0, 245, 255, 0.3)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = 'none';
        });
        
        return card;
    }
    
    // Filter projects
    function initFilters() {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                // Filter projects
                const filter = button.dataset.filter;
                renderProjects(filter);
                
                // Add to terminal output
                const terminalOutput = document.getElementById('terminalOutput');
                if (terminalOutput) {
                    terminalOutput.innerHTML += `<div class="output-line">> Filtering projects: ${filter}</div>`;
                    terminalOutput.scrollTop = terminalOutput.scrollHeight;
                }
            });
        });
    }
    
    // View project details
    window.viewProject = function(projectId) {
        const project = projects.find(p => p.id === projectId);
        if (!project) return;
        
        // Create modal or show details
        const modal = document.createElement('div');
        modal.className = 'project-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${project.title}</h3>
                    <button class="modal-close" onclick="this.parentElement.parentElement.remove()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="project-image-large" style="background: linear-gradient(45deg, var(--primary), var(--secondary));"></div>
                    <div class="project-details">
                        <p>${project.description}</p>
                        <div class="project-tech">
                            ${project.tags.map(tag => `<span>${tag}</span>`).join('')}
                        </div>
                        <div class="project-features">
                            <h4>Features:</h4>
                            <ul>
                                <li>Real-time data processing</li>
                                <li>Machine learning integration</li>
                                <li>Responsive design</li>
                                <li>Cloud deployment ready</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div class="modal-actions">
                    <button class="action-btn primary" onclick="window.open('https://github.com', '_blank')">
                        <i class="fab fa-github"></i>
                        VIEW ON GITHUB
                    </button>
                    <button class="action-btn secondary" onclick="window.open('https://demo.com', '_blank')">
                        <i class="fas fa-external-link-alt"></i>
                        LIVE DEMO
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add animation
        setTimeout(() => {
            modal.style.opacity = '1';
            modal.style.transform = 'scale(1)';
        }, 10);
    };
    
    // View project code
    window.viewCode = function(projectId) {
        const project = projects.find(p => p.id === projectId);
        if (!project) return;
        
        // Add to terminal output
        const terminalOutput = document.getElementById('terminalOutput');
        if (terminalOutput) {
            terminalOutput.innerHTML += `<div class="output-line">> Opening ${project.title} repository...</div>`;
            terminalOutput.innerHTML += `<div class="output-line">> Redirecting to GitHub...</div>`;
            terminalOutput.scrollTop = terminalOutput.scrollHeight;
        }
        
        // Simulate redirect (in real app, this would open GitHub)
        setTimeout(() => {
            window.open('https://github.com', '_blank');
        }, 1000);
    };
    
    // Initialize
    renderProjects();
    initFilters();
    
    // Cleanup
    return () => {
        filterButtons.forEach(button => {
            button.removeEventListener('click', () => {});
        });
    };
}