// Theme Management
export function initTheme() {
    // Available themes
    const themes = [
        {
            id: 'cyberpunk',
            name: 'Cyberpunk',
            colors: ['#00f5ff', '#9d00ff', '#ff00ff'],
            description: 'Classic cyberpunk aesthetic'
        },
        {
            id: 'synthwave',
            name: 'Synthwave',
            colors: ['#ff00ff', '#ff6b6b', '#00ffff'],
            description: '80s retro synthwave style'
        },
        {
            id: 'matrix',
            name: 'Matrix',
            colors: ['#00ff41', '#008f11', '#00ff88'],
            description: 'Green digital rain effect'
        },
        {
            id: 'dark-matter',
            name: 'Dark Matter',
            colors: ['#0066ff', '#00ccff', '#ff3366'],
            description: 'Deep space and cosmic colors'
        },
        {
            id: 'neon-dream',
            name: 'Neon Dream',
            colors: ['#ff00ff', '#00ffff', '#ffff00'],
            description: 'Vibrant neon color scheme'
        }
    ];
    
    // Load saved theme or default
    function loadTheme() {
        const savedTheme = localStorage.getItem('portfolio-theme');
        const defaultTheme = 'cyberpunk';
        const themeToApply = savedTheme || defaultTheme;
        
        document.documentElement.setAttribute('data-theme', themeToApply);
        
        // Update theme selector if exists
        updateThemeSelector(themeToApply);
        
        return themeToApply;
    }
    
    // Change theme
    function changeTheme(themeId) {
        if (!themes.find(t => t.id === themeId)) {
            console.warn(`Theme ${themeId} not found`);
            return;
        }
        
        document.documentElement.setAttribute('data-theme', themeId);
        localStorage.setItem('portfolio-theme', themeId);
        
        updateThemeSelector(themeId);
        
        window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: themeId } }));
        
        showThemeNotification(themeId);
        
        return themeId;
    }
    
    function updateThemeSelector(themeId) {
        const themeToggle = document.getElementById('themeToggle');
        if (!themeToggle) return;
        
        // Update toggle tooltip
        const theme = themes.find(t => t.id === themeId);
        if (theme) {
            themeToggle.title = `Current theme: ${theme.name}. Click to change.`;
        }
        
        const icon = themeToggle.querySelector('i');
        if (icon) {
            switch(themeId) {
                case 'cyberpunk':
                    icon.className = 'fas fa-robot';
                    break;
                case 'synthwave':
                    icon.className = 'fas fa-sun';
                    break;
                case 'matrix':
                    icon.className = 'fas fa-code';
                    break;
                case 'dark-matter':
                    icon.className = 'fas fa-moon';
                    break;
                case 'neon-dream':
                    icon.className = 'fas fa-palette';
                    break;
            }
        }
    }
    
    // Show theme change notification
    function showThemeNotification(themeId) {
        const theme = themes.find(t => t.id === themeId);
        if (!theme) return;
        
        // Use portfolio notification system if available
        if (window.portfolio?.showNotification) {
            window.portfolio.showNotification(`Theme changed to ${theme.name}`, 'success');
        } else {
            // Fallback notification
            console.log(`Theme changed to ${theme.name}`);
        }
        
        // Add to terminal if available
        if (window.terminal?.addOutput) {
            window.terminal.addOutput(`> Theme changed to ${theme.name}`);
        }
    }
    
    // Cycle through themes
    function cycleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'cyberpunk';
        const currentIndex = themes.findIndex(t => t.id === currentTheme);
        const nextIndex = (currentIndex + 1) % themes.length;
        
        return changeTheme(themes[nextIndex].id);
    }
    
    // Create theme selector modal
    function createThemeSelector() {
        const modal = document.createElement('div');
        modal.className = 'theme-modal';
        modal.innerHTML = `
            <div class="theme-modal-content">
                <div class="theme-modal-header">
                    <h3>Select Theme</h3>
                    <p>Choose your preferred color scheme</p>
                </div>
                <div class="theme-grid">
                    ${themes.map(theme => `
                        <div class="theme-option ${theme.id === getCurrentTheme() ? 'active' : ''}" 
                             data-theme="${theme.id}">
                            <div class="theme-preview">
                                <div class="theme-colors">
                                    ${theme.colors.map(color => `
                                        <div class="theme-color" style="background: ${color}"></div>
                                    `).join('')}
                                </div>
                            </div>
                            <h4>${theme.name}</h4>
                            <p>${theme.description}</p>
                        </div>
                    `).join('')}
                </div>
                <div class="theme-modal-actions">
                    <button class="action-btn outline" id="closeThemeModal">Close</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add event listeners
        modal.querySelectorAll('.theme-option').forEach(option => {
            option.addEventListener('click', () => {
                const themeId = option.dataset.theme;
                changeTheme(themeId);
                modal.remove();
            });
        });
        
        modal.querySelector('#closeThemeModal').addEventListener('click', () => {
            modal.remove();
        });
        
        // Close on outside click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
        
        // Show modal with animation
        setTimeout(() => {
            modal.style.opacity = '1';
            modal.style.transform = 'scale(1)';
        }, 10);
    }
    
    // Get current theme
    function getCurrentTheme() {
        return document.documentElement.getAttribute('data-theme') || 'cyberpunk';
    }
    
    // Get all themes
    function getThemes() {
        return themes;
    }
    
    // Initialize theme system
    function init() {
        // Load saved theme
        loadTheme();
        
        // Set up theme toggle button
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            // Single click cycles theme
            themeToggle.addEventListener('click', cycleTheme);
            
            // Double click opens theme selector
            let clickCount = 0;
            themeToggle.addEventListener('click', () => {
                clickCount++;
                setTimeout(() => {
                    if (clickCount === 2) {
                        createThemeSelector();
                    }
                    clickCount = 0;
                }, 300);
            });
        }
        
        // Listen for theme changes from other modules
        window.addEventListener('themechange', (e) => {
            console.log(`Theme changed to: ${e.detail.theme}`);
        });
        
        // Export theme functions to window
        window.themeManager = {
            changeTheme,
            cycleTheme,
            getCurrentTheme,
            getThemes,
            createThemeSelector
        };
    }
    
    // Initialize on load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
    // Return public API
    return {
        changeTheme,
        cycleTheme,
        getCurrentTheme,
        getThemes
    };
}