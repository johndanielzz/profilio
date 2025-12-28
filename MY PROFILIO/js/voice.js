// Voice Commands Implementation
export function initVoiceCommands() {
    const assistantVoice = document.getElementById('assistantVoice');
    const aiAssistant = document.getElementById('aiAssistant');
    const assistantChat = aiAssistant?.querySelector('.assistant-chat');
    
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
        console.warn('Voice recognition not supported in this browser');
        assistantVoice?.remove();
        return;
    }
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';
    
    let isListening = false;
    let currentCommand = '';
    
    // Commands database
    const commands = {
        'open home': () => {
            document.querySelector('a[href="#home"]').click();
            return 'Navigating to home section';
        },
        'open about': () => {
            document.querySelector('a[href="#about"]').click();
            return 'Navigating to about section';
        },
        'open skills': () => {
            document.querySelector('a[href="#skills"]').click();
            return 'Navigating to skills section';
        },
        'open experience': () => {
            document.querySelector('a[href="#experience"]').click();
            return 'Navigating to experience section';
        },
        'open experience': () => {
            document.querySelector('a[href="#experience"]').click();
            return 'Navigating to experience section';
        },
        'next testimonial': () => {
            document.getElementById('nextTestimonial')?.click();
            return 'Showing next testimonial';
        },
        'previous testimonial': () => {
            document.getElementById('prevTestimonial')?.click();
            return 'Showing previous testimonial';
        },
        'open projects': () => {
            document.querySelector('a[href="#projects"]').click();
            return 'Navigating to projects section';
        },
        'open contact': () => {
            document.querySelector('a[href="#contact"]').click();
            return 'Navigating to contact section';
        },
        'change theme': () => {
            document.getElementById('themeToggle').click();
            return 'Changing theme';
        },
        'open terminal': () => {
            document.getElementById('terminalToggle').click();
            return 'Opening terminal';
        },
        'close terminal': () => {
            const terminal = document.getElementById('codeTerminal');
            if (terminal.classList.contains('active')) {
                document.querySelector('#termClose').click();
            }
            return 'Closing terminal';
        },
        'show projects': () => {
            document.getElementById('viewProjectsBtn').click();
            return 'Showing projects';
        },
        'contact me': () => {
            document.getElementById('contactBtn').click();
            return 'Opening contact form';
        },
        'download resume': () => {
            document.getElementById('resumeBtn').click();
            return 'Downloading resume';
        },
        'help': () => {
            const helpText = 'Available commands: open home, open about, open skills, open experience, open projects, open testimonials, open contact, change theme, open terminal, close terminal, show projects, contact me, download resume';
            return helpText;
        },
        'what can you do': () => {
            return 'I can help you navigate the portfolio, change themes, open/close the terminal, show projects, and more. Just say "help" for a list of commands.';
        },
        'who are you': () => {
            return 'I am John\'s AI assistant, here to help you explore his portfolio and learn about his skills and projects.';
        },
        'what is this': () => {
            return 'This is John Okoye\'s portfolio website, showcasing his skills as a web developer and AI specialist.';
        },
        'thank you': () => {
            return 'You\'re welcome! Is there anything else I can help you with?';
        },
        'goodbye': () => {
            aiAssistant.classList.remove('active');
            return 'Goodbye! Feel free to ask for help anytime.';
        }
    };
    
    // Add message to chat
    function addMessage(text, type = 'assistant') {
        if (!assistantChat) return;
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${type}`;
        messageDiv.innerHTML = `<p>${text}</p>`;
        
        assistantChat.appendChild(messageDiv);
        assistantChat.scrollTop = assistantChat.scrollHeight;
        
        // Auto-close after response
        if (type === 'assistant') {
            setTimeout(() => {
                if (!assistantChat.querySelector('.chat-message:last-child .user')) {
                    aiAssistant.classList.remove('active');
                }
            }, 5000);
        }
    }
    
    // Process voice command
    function processCommand(command) {
        command = command.toLowerCase().trim();
        currentCommand = command;
        
        // Add user message
        addMessage(command, 'user');
        
        // Find matching command
        let response = 'Sorry, I didn\'t understand that. Try saying "help" for available commands.';
        
        for (const [key, action] of Object.entries(commands)) {
            if (command.includes(key)) {
                const result = action();
                response = result;
                break;
            }
        }
        
        // Add assistant response
        setTimeout(() => {
            addMessage(response);
        }, 500);
    }
    
    // Start listening
    function startListening() {
        if (isListening) return;
        
        isListening = true;
        recognition.start();
        assistantVoice.innerHTML = '<i class="fas fa-microphone-slash"></i>';
        assistantVoice.style.background = 'var(--danger)';
        assistantVoice.style.color = 'var(--dark)';
        
        addMessage('Listening...', 'assistant');
    }
    
    // Stop listening
    function stopListening() {
        if (!isListening) return;
        
        isListening = false;
        recognition.stop();
        assistantVoice.innerHTML = '<i class="fas fa-microphone"></i>';
        assistantVoice.style.background = '';
        assistantVoice.style.color = '';
    }
    
    // Toggle listening
    function toggleListening() {
        if (isListening) {
            stopListening();
        } else {
            startListening();
        }
    }
    
    // Event listeners
    recognition.onstart = () => {
        console.log('Voice recognition started');
    };
    
    recognition.onend = () => {
        console.log('Voice recognition ended');
        isListening = false;
        assistantVoice.innerHTML = '<i class="fas fa-microphone"></i>';
        assistantVoice.style.background = '';
        assistantVoice.style.color = '';
    };
    
    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        console.log('Voice command:', transcript);
        processCommand(transcript);
    };
    
    recognition.onerror = (event) => {
        console.error('Voice recognition error:', event.error);
        addMessage('Sorry, there was an error with voice recognition. Please try again.', 'assistant');
        stopListening();
    };
    
    // Button click event
    assistantVoice?.addEventListener('click', toggleListening);
    
    // Keyboard shortcut (Ctrl+Shift+V)
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.shiftKey && e.key === 'V') {
            e.preventDefault();
            toggleListening();
        }
    });
    
    // Cleanup
    return () => {
        stopListening();
        assistantVoice?.removeEventListener('click', toggleListening);
        document.removeEventListener('keydown', () => {});
    };
}