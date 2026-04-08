// AI Chatbot Agent for Karim Opticals
class KarimChatbot {
    constructor() {
        this.isOpen = false;
        this.messages = [];
        this.init();
    }

    init() {
        this.createChatWidget();
        this.attachEventListeners();
    }

    createChatWidget() {
        // Create chat container
        const chatHTML = `
            <div id="karim-chatbot" class="karim-chatbot">
                <!-- Chat toggle button -->
                <button id="chat-toggle" class="chat-toggle" title="Chat with us">
                    <i class="fas fa-comments"></i>
                    <span class="notification-badge" id="notification-badge">1</span>
                </button>

                <!-- Chat window -->
                <div class="chat-window" id="chat-window">
                    <!-- Chat header -->
                    <div class="chat-header">
                        <div class="chat-header-content">
                            <h3>Karim Assistant</h3>
                            <p class="status">Online - Always here to help</p>
                        </div>
                        <button class="close-btn" id="close-chat">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>

                    <!-- Chat messages -->
                    <div class="chat-messages" id="chat-messages">
                        <div class="message bot-message">
                            <div class="message-content">
                                <p>👋 Hello! I'm Karim's AI Assistant. How can I help you today?</p>
                                <p style="font-size: 0.85rem; margin-top: 0.5rem; opacity: 0.8;">
                                    Ask me about frames, lenses, pricing, or book an eye test!
                                </p>
                            </div>
                            <span class="message-time">Just now</span>
                        </div>
                    </div>

                    <!-- Chat input -->
                    <div class="chat-input-area">
                        <input 
                            type="text" 
                            id="chat-input" 
                            class="chat-input" 
                            placeholder="Type your question..." 
                            autocomplete="off"
                        >
                        <button class="send-btn" id="send-btn">
                            <i class="fas fa-paper-plane"></i>
                        </button>
                    </div>
                </div>
            </div>

            <style>
                /* Chatbot Styles */
                .karim-chatbot {
                    position: fixed;
                    bottom: 20px;
                    right: 20px;
                    font-family: 'Poppins', sans-serif;
                    z-index: 9999;
                }

                .chat-toggle {
                    width: 60px;
                    height: 60px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #0f4c5c, #1a6b7e);
                    color: white;
                    border: none;
                    cursor: pointer;
                    font-size: 24px;
                    box-shadow: 0 4px 20px rgba(15, 76, 92, 0.4);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
                    position: relative;
                    animation: bounce 2s infinite;
                }

                .chat-toggle:hover {
                    transform: scale(1.1);
                    box-shadow: 0 6px 30px rgba(15, 76, 92, 0.5);
                }

                .chat-toggle.active {
                    animation: none;
                    background: linear-gradient(135deg, #d4af37, #e6c555);
                    color: #0f4c5c;
                }

                .notification-badge {
                    position: absolute;
                    top: -5px;
                    right: -5px;
                    background: #ff4757;
                    color: white;
                    width: 24px;
                    height: 24px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 12px;
                    font-weight: 600;
                    animation: pulse 2s infinite;
                }

                @keyframes bounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }

                @keyframes pulse {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.2); }
                }

                .chat-window {
                    position: absolute;
                    bottom: 80px;
                    right: 0;
                    width: 380px;
                    height: 550px;
                    background: white;
                    border-radius: 15px;
                    box-shadow: 0 10px 50px rgba(0, 0, 0, 0.2);
                    display: none;
                    flex-direction: column;
                    overflow: hidden;
                    animation: slideUp 0.3s ease-out;
                }

                .chat-window.open {
                    display: flex;
                }

                @keyframes slideUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .chat-header {
                    background: linear-gradient(135deg, #0f4c5c, #1a6b7e);
                    color: white;
                    padding: 1.5rem;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .chat-header-content h3 {
                    margin: 0;
                    font-size: 1.1rem;
                    color: white;
                }

                .status {
                    font-size: 0.75rem;
                    opacity: 0.9;
                    margin: 0.3rem 0 0 0;
                    color: #d4af37;
                }

                .close-btn {
                    background: none;
                    border: none;
                    color: white;
                    font-size: 1.3rem;
                    cursor: pointer;
                    transition: transform 0.2s;
                }

                .close-btn:hover {
                    transform: rotate(90deg);
                }

                .chat-messages {
                    flex: 1;
                    overflow-y: auto;
                    padding: 1.5rem;
                    background: #f8f9fa;
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }

                .chat-messages::-webkit-scrollbar {
                    width: 6px;
                }

                .chat-messages::-webkit-scrollbar-track {
                    background: transparent;
                }

                .chat-messages::-webkit-scrollbar-thumb {
                    background: #d4af37;
                    border-radius: 3px;
                }

                .message {
                    display: flex;
                    flex-direction: column;
                    gap: 0.3rem;
                    animation: fadeIn 0.3s ease-out;
                }

                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .bot-message {
                    align-items: flex-start;
                }

                .bot-message .message-content {
                    background: white;
                    padding: 1rem;
                    border-radius: 12px;
                    border-left: 4px solid #d4af37;
                    max-width: 85%;
                }

                .user-message {
                    align-items: flex-end;
                }

                .user-message .message-content {
                    background: linear-gradient(135deg, #0f4c5c, #1a6b7e);
                    color: white;
                    padding: 1rem;
                    border-radius: 12px;
                    max-width: 85%;
                }

                .message-content p {
                    margin: 0;
                    font-size: 0.9rem;
                    line-height: 1.4;
                }

                .message-content p:not(:last-child) {
                    margin-bottom: 0.5rem;
                }

                .message-time {
                    font-size: 0.75rem;
                    color: #999;
                    padding: 0 0.5rem;
                }

                .user-message .message-time {
                    color: #666;
                }

                .typing-indicator {
                    display: flex;
                    gap: 4px;
                    padding: 1rem;
                    background: white;
                    border-radius: 12px;
                    width: fit-content;
                }

                .typing-dot {
                    width: 8px;
                    height: 8px;
                    background: #999;
                    border-radius: 50%;
                    animation: typingAnimation 1.4s infinite;
                }

                .typing-dot:nth-child(2) {
                    animation-delay: 0.2s;
                }

                .typing-dot:nth-child(3) {
                    animation-delay: 0.4s;
                }

                @keyframes typingAnimation {
                    0%, 60%, 100% {
                        opacity: 0.5;
                        transform: translateY(0);
                    }
                    30% {
                        opacity: 1;
                        transform: translateY(-10px);
                    }
                }

                .chat-input-area {
                    display: flex;
                    gap: 0.5rem;
                    padding: 1rem;
                    background: white;
                    border-top: 1px solid #eee;
                }

                .chat-input {
                    flex: 1;
                    border: 2px solid #eee;
                    border-radius: 8px;
                    padding: 0.8rem 1rem;
                    font-family: 'Poppins', sans-serif;
                    font-size: 0.9rem;
                    transition: border-color 0.2s;
                }

                .chat-input:focus {
                    outline: none;
                    border-color: #d4af37;
                }

                .send-btn {
                    background: linear-gradient(135deg, #0f4c5c, #1a6b7e);
                    color: white;
                    border: none;
                    border-radius: 8px;
                    width: 40px;
                    height: 40px;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.2s;
                    font-size: 1rem;
                }

                .send-btn:hover {
                    background: #d4af37;
                    color: #0f4c5c;
                    transform: translateY(-2px);
                }

                .send-btn:active {
                    transform: translateY(0);
                }

                @media (max-width: 480px) {
                    .chat-window {
                        width: 100vw;
                        height: 100vh;
                        border-radius: 0;
                        bottom: 0;
                        right: 0;
                    }

                    .karim-chatbot {
                        bottom: 10px;
                        right: 10px;
                    }
                }
            </style>
        `;

        document.body.insertAdjacentHTML('beforeend', chatHTML);
    }

    attachEventListeners() {
        const toggleBtn = document.getElementById('chat-toggle');
        const closeBtn = document.getElementById('close-chat');
        const chatInput = document.getElementById('chat-input');
        const sendBtn = document.getElementById('send-btn');
        const chatWindow = document.getElementById('chat-window');

        toggleBtn.addEventListener('click', () => this.toggleChat(toggleBtn, chatWindow));
        closeBtn.addEventListener('click', () => this.closeChat(toggleBtn, chatWindow));
        sendBtn.addEventListener('click', () => this.sendMessage(chatInput));
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage(chatInput);
        });
    }

    toggleChat(toggleBtn, chatWindow) {
        this.isOpen = !this.isOpen;
        toggleBtn.classList.toggle('active');
        chatWindow.classList.toggle('open');
        document.getElementById('notification-badge').style.display = 'none';
    }

    closeChat(toggleBtn, chatWindow) {
        this.isOpen = false;
        toggleBtn.classList.remove('active');
        chatWindow.classList.remove('open');
    }

    sendMessage(chatInput) {
        const userMessage = chatInput.value.trim();
        if (!userMessage) return;

        // Add user message to chat
        this.addMessage(userMessage, 'user');
        chatInput.value = '';

        // Show typing indicator
        this.showTypingIndicator();

        // Get bot response
        setTimeout(() => {
            const botResponse = this.getBotResponse(userMessage);
            this.removeTypingIndicator();
            this.addMessage(botResponse, 'bot');
        }, 800);
    }

    addMessage(text, sender) {
        const messagesContainer = document.getElementById('chat-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;

        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.innerHTML = `<p>${text}</p>`;

        const timeSpan = document.createElement('span');
        timeSpan.className = 'message-time';
        timeSpan.textContent = this.getCurrentTime();

        messageDiv.appendChild(contentDiv);
        messageDiv.appendChild(timeSpan);
        messagesContainer.appendChild(messageDiv);

        // Scroll to bottom
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    showTypingIndicator() {
        const messagesContainer = document.getElementById('chat-messages');
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message';
        typingDiv.id = 'typing-indicator';
        typingDiv.innerHTML = `
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        `;
        messagesContainer.appendChild(typingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    removeTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) typingIndicator.remove();
    }

    getBotResponse(userMessage) {
        const message = userMessage.toLowerCase();

        // Frames related questions
        if (message.includes('frame') || message.includes('glasses') || message.includes('spectacle')) {
            if (message.includes('price') || message.includes('cost')) {
                return '💰 Our frames range from $120 to $160. We have designer frames, classic styles, and modern designs. Visit our <strong>Frames</strong> page to explore the collection or create your own custom frames!';
            }
            if (message.includes('custom') || message.includes('design')) {
                return '🎨 Yes! You can design your own frames on our <strong>Frames</strong> page. Choose from different shapes, materials, colors, and sizes. It\'s fully customizable!';
            }
            return '👓 We offer premium designer frames in various styles and materials. Visit our <strong>Frames</strong> page to explore our collection or create your own custom design!';
        }

        // Lenses related questions
        if (message.includes('lens') || message.includes('lense')) {
            if (message.includes('blue light') || message.includes('screen')) {
                return '💻 Our Blue Light Filter lenses are perfect for screen time! They protect your eyes from digital strain. Price: $95. You can also customize lenses with multiple features!';
            }
            if (message.includes('price') || message.includes('cost')) {
                return '💰 Our premium lenses start from $80. We offer Anti-Glare, Blue Light Filter, Polarized, and Progressive lenses. Create your custom lens on our <strong>Lenses</strong> page!';
            }
            if (message.includes('outdoor') || message.includes('driving') || message.includes('sun')) {
                return '☀️ Our <strong>Polarized Lenses</strong> ($110) are ideal for outdoor activities and driving. They reduce glare and provide crystal-clear vision. Check our Lenses page!';
            }
            return '👁️ We offer high-quality lenses with advanced technology. Visit our <strong>Lenses</strong> page to explore our collection or design custom lenses!';
        }

        // Eye test / Appointment
        if (message.includes('eye test') || message.includes('appointment') || message.includes('booking') || message.includes('book')) {
            return '📅 You can book an eye test using the <strong>"Book Eye Test"</strong> button on our website. We offer comprehensive vision testing and personalized recommendations. Click the button or visit our Contact page!';
        }

        // Reviews and testimonials
        if (message.includes('review') || message.includes('rating') || message.includes('testimonial')) {
            return '⭐ Check out our <strong>Reviews</strong> page to see what our customers say! We\'re proud of our 5-star ratings and premium service quality.';
        }

        // Contact information
        if (message.includes('contact') || message.includes('address') || message.includes('phone') || message.includes('whatsapp')) {
            return '📞 Visit our <strong>Contact</strong> page for complete contact information, address, and phone numbers. You can also reach us via WhatsApp for quick queries!';
        }

        // Greetings
        if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
            return '👋 Hello! Welcome to Karim Opticals. How can I assist you today? Ask me about frames, lenses, appointments, or anything else!';
        }

        // Thank you
        if (message.includes('thanks') || message.includes('thankyou') || message.includes('thank you')) {
            return '😊 You\'re welcome! If you have any more questions, feel free to ask. We\'re here to help!';
        }

        // Default response
        return '🤔 Great question! For more information, please visit our relevant page or contact us directly. Our team is always happy to help! Is there anything specific about frames, lenses, or appointments?';
    }

    getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    }
}

// Initialize chatbot when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new KarimChatbot();
    });
} else {
    new KarimChatbot();
}
