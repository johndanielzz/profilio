// Terminal Implementation
export function initTerminal() {
    const terminal = document.getElementById('codeTerminal');
    const terminalOutput = document.getElementById('terminalOutput');
    const commandInput = document.getElementById('commandInput');
    const terminalToggle = document.getElementById('terminalToggle');
    
    if (!terminal || !terminalOutput || !commandInput) return;
    
    // Command history
    let commandHistory = [];
    let historyIndex = -1;
    
    // Available commands
    const commands = {
        help: () => {
            const helpText = `
Available commands:
• help - Show this help message
• clear - Clear terminal screen
• about - Show about information
• skills - List technical skills
• experience - Show work experience
• projects - Show project list
• testimonials - Show client testimonials
• contact - Show contact information
• theme [name] - Change theme (cyberpunk, synthwave, matrix, dark-matter, neon-dream)
• date - Show current date and time
• echo [text] - Echo back text
• neofetch - Show system information
            `;
            return helpText.trim();
        },
        
        clear: () => {
            terminalOutput.innerHTML = '';
            return '';
        },
        
        about: () => {
            return `
John Okoye - Web & AI Developer
===============================
Experienced full-stack developer specializing in modern web technologies and artificial intelligence.
With 2+ years of experience building scalable applications and intelligent systems.

Location: Nigeria
Status: Available for projects
            `.trim();
        },
        
        skills: () => {
            return `
Technical Skills:
• Frontend: React.js, Vue.js, TypeScript, Next.js (95%)
• Backend: Node.js, Python, Express.js, MongoDB (90%)
• AI/ML: TensorFlow, PyTorch, OpenAI API (75%)
• DevOps: AWS, Docker, Kubernetes, CI/CD (85%)
• Tools: Git, VS Code, Figma, Postman (90%)
            `.trim();
        },
        
        experience: () => {
            return `
Work Experience:
• Senior Full-Stack Developer at TechInnovate Solutions (2023-Present)
  - Leading AI-powered web applications using React, Node.js, and ML models
  - Architected scalable solutions serving 100K+ users

• AI/ML Engineer at DataFlow Analytics (2022-2023)
  - Developed ML models for predictive analytics and NLP
  - Built real-time data pipelines handling millions of data points

• Frontend Developer at MobileFirst Apps (2021-2022)
  - Created responsive web applications and mobile-first designs
  - Optimized UX across all devices

• Junior Developer at StartupXYZ (2020-2021)
  - Built web applications and learned modern development practices
  - Focused on performance optimization and user experience
            `.trim();
        },
        
        projects: () => {
            return `
Recent Projects:
1. AI-Powered E-commerce Platform
2. Real-time Analytics Dashboard
3. Smart Chatbot Framework
4. Mobile Health Application
5. Blockchain Voting System
6. Cloud Management Platform

Type 'projects view [id]' for details
            `.trim();
        },
        
        testimonials: () => {
            return `
Client Testimonials:
• "John delivered exceptional work on our AI-powered dashboard." - Sarah Johnson, CEO
• "His expertise in full-stack development helped us scale rapidly." - Michael Chen, CTO
• "The user experience he created significantly improved our product adoption." - Emily Rodriguez
• "His deep understanding of machine learning is impressive." - David Kim
• "Code quality and problem-solving skills are outstanding." - Lisa Thompson
• "Innovative approach to complex problems." - Robert Garcia

Type 'testimonials next' or 'testimonials prev' to navigate
            `.trim();
        },
        
        contact: () => {
            return `
Contact Information:
• Email: zgifantasy@gmail.com
• Phone: +220 6785326
• Location: Banjul, Gambia
• GitHub: github.com/johnokoye
• LinkedIn: linkedin.com/in/johnokoye

Type 'contact send' to send a message
            `.trim();
        },
        
        theme: (args) => {
            if (!args[0]) {
                return 'Usage: theme [cyberpunk|synthwave|matrix|dark-matter|neon-dream]';
            }
            
            const themes = ['cyberpunk', 'synthwave', 'matrix', 'dark-matter', 'neon-dream'];
            const theme = args[0].toLowerCase();
            
            if (!themes.includes(theme)) {
                return `Invalid theme. Available themes: ${themes.join(', ')}`;
            }
            
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem('portfolio-theme', theme);
            
            return `Theme changed to ${theme}`;
        },
        
        date: () => {
            return new Date().toLocaleString();
        },
        
        echo: (args) => {
            return args.join(' ');
        },
        
        neofetch: () => {
            return `
██████╗ ██████╗  ██████╗ ███████╗    ██╗    ██╗███████╗██████╗ 
██╔══██╗██╔══██╗██╔═══██╗██╔════╝    ██║    ██║██╔════╝██╔══██╗
██████╔╝██████╔╝██║   ██║█████╗      ██║ █╗ ██║█████╗  ██║  ██║
██╔═══╝ ██╔══██╗██║   ██║██╔══╝      ██║███╗██║██╔══╝  ██║  ██║
██║     ██║  ██║╚██████╔╝███████╗    ╚███╔███╔╝███████╗██████╔╝
╚═╝     ╚═╝  ╚═╝ ╚═════╝ ╚══════╝     ╚══╝╚══╝ ╚══════╝╚═════╝ 

Portfolio System Information:
─────────────────────────────
OS: Quantum Portfolio OS v2.0
Host: John Okoye's Portfolio
Kernel: Web 3.0
Uptime: 2+ years
Shell: Quantum Terminal v1.0
Theme: ${document.documentElement.getAttribute('data-theme')}
Resolution: ${window.innerWidth}x${window.innerHeight}
            `.trim();
        },
        
        // Easter eggs
        sudo: () => {
            return 'Nice try! You need admin privileges for that.';
        },
        
        ls: () => {
            return 'about.txt  skills.md  projects/  contact.json  theme.config';
        },
        
        cat: (args) => {
            if (args[0] === 'about.txt') {
                return commands.about();
            }
            return `cat: ${args[0]}: No such file or directory`;
        },
        
        whoami: () => {
            return 'guest';
        },
        
        // Project commands
        'projects view': (args) => {
            if (!args[0]) {
                return 'Usage: projects view [id]';
            }
            
            const projectId = parseInt(args[0]);
            if (isNaN(projectId) || projectId < 1 || projectId > 6) {
                return 'Invalid project ID. Available IDs: 1-6';
            }
            
            const projects = [
                '1. AI-Powered E-commerce Platform - Intelligent recommendations system',
                '2. Real-time Analytics Dashboard - Live data visualization',
                '3. Smart Chatbot Framework - NLP-powered customer service',
                '4. Mobile Health Application - AI symptom analysis',
                '5. Blockchain Voting System - Decentralized voting platform',
                '6. Cloud Management Platform - Multi-cloud resource management'
            ];
            
            return projects[projectId - 1];
        },
        
        // Contact commands
        'contact send': () => {
            setTimeout(() => {
                document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
            }, 500);
            return 'Opening contact form...';
        }
    };
    
    // Initialize terminal
    function init() {
        // Focus input when terminal is opened
        terminalToggle?.addEventListener('click', () => {
            setTimeout(() => {
                commandInput.focus();
            }, 100);
        });
        
        // Handle command input
        commandInput.addEventListener('keydown', handleKeyDown);
        
        // Auto-focus on click
        terminal.addEventListener('click', () => {
            commandInput.focus();
        });
        
        // Welcome message
        addOutput('> Welcome to John Okoye\'s Portfolio Terminal');
        addOutput('> Type \'help\' for available commands');
    }
    
    // Handle keyboard input
    function handleKeyDown(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            const command = commandInput.value.trim();
            
            if (command) {
                // Add to history
                commandHistory.push(command);
                historyIndex = commandHistory.length;
                
                // Add command to output
                addOutput(`$> ${command}`);
                
                // Process command
                processCommand(command);
                
                // Clear input
                commandInput.value = '';
            }
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (commandHistory.length > 0) {
                historyIndex = Math.max(0, historyIndex - 1);
                commandInput.value = commandHistory[historyIndex] || '';
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (commandHistory.length > 0) {
                historyIndex = Math.min(commandHistory.length, historyIndex + 1);
                commandInput.value = commandHistory[historyIndex] || '';
                if (historyIndex === commandHistory.length) {
                    commandInput.value = '';
                }
            }
        } else if (e.key === 'Tab') {
            e.preventDefault();
            autoComplete();
        }
    }
    
    // Auto-complete command
    function autoComplete() {
        const input = commandInput.value.trim();
        if (!input) return;
        
        const availableCommands = Object.keys(commands);
        const matches = availableCommands.filter(cmd => cmd.startsWith(input));
        
        if (matches.length === 1) {
            commandInput.value = matches[0];
        } else if (matches.length > 1) {
            addOutput(`> ${matches.join(' ')}`);
        }
    }
    
    // Process command
    function processCommand(input) {
        const parts = input.split(' ');
        const command = parts[0].toLowerCase();
        const args = parts.slice(1);
        
        if (commands[command]) {
            try {
                const result = commands[command](args);
                if (result) {
                    addOutput(result);
                }
            } catch (error) {
                addOutput(`Error: ${error.message}`);
            }
        } else {
            addOutput(`Command not found: ${command}. Type 'help' for available commands.`);
        }
    }
    
    // Add output to terminal
    function addOutput(text) {
        const lines = text.split('\n');
        
        lines.forEach(line => {
            if (line.trim()) {
                const outputLine = document.createElement('div');
                outputLine.className = 'output-line';
                outputLine.textContent = line;
                
                // Add typing effect
                outputLine.style.opacity = '0';
                terminalOutput.appendChild(outputLine);
                
                setTimeout(() => {
                    outputLine.style.transition = 'opacity 0.3s ease';
                    outputLine.style.opacity = '1';
                }, 10);
            }
        });
        
        // Scroll to bottom
        setTimeout(() => {
            terminalOutput.scrollTop = terminalOutput.scrollHeight;
        }, 50);
    }
    
    // Add custom commands
    function addCommand(name, callback) {
        commands[name] = callback;
    }
    
    // Expose terminal API
    window.terminal = {
        addOutput,
        addCommand,
        processCommand,
        clear: () => commands.clear()
    };
    
    // Initialize
    init();
    
    // Cleanup
    return () => {
        commandInput.removeEventListener('keydown', handleKeyDown);
        terminalToggle?.removeEventListener('click', () => {});
        terminal.removeEventListener('click', () => {});
    };
}