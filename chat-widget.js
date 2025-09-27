// TaleWeaver Chat Widget - Grandma Elara
// Wisdom Grandma chatbot using Google Gemini API

class ChatWidget {
    constructor() {
        this.isOpen = false;
        this.messages = [];
        this.isTyping = false;
        this.conversationHistory = [];
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.loadConversationHistory();
        this.showWelcomeMessage();
    }
    
    bindEvents() {
        const toggle = document.getElementById('chat-toggle');
        const close = document.getElementById('chat-close');
        const sendBtn = document.getElementById('chat-send');
        const input = document.getElementById('chat-input');
        
        if (toggle) toggle.addEventListener('click', () => this.toggleChat());
        if (close) close.addEventListener('click', () => this.closeChat());
        if (sendBtn) sendBtn.addEventListener('click', () => this.sendMessage());
        if (input) {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.sendMessage();
                }
            });
        }
        
        // Close chat when clicking outside
        document.addEventListener('click', (e) => {
            const chatWidget = document.getElementById('chat-widget');
            const chatModal = document.getElementById('chat-modal');
            
            if (this.isOpen && chatWidget && chatModal && 
                !chatWidget.contains(e.target)) {
                this.closeChat();
            }
        });
    }
    
    toggleChat() {
        if (this.isOpen) {
            this.closeChat();
        } else {
            this.openChat();
        }
    }
    
    openChat() {
        const modal = document.getElementById('chat-modal');
        if (modal) {
            modal.classList.add('open');
            this.isOpen = true;
            
            // Focus input after animation
            setTimeout(() => {
                const input = document.getElementById('chat-input');
                if (input) input.focus();
            }, 300);
        }
    }
    
    closeChat() {
        const modal = document.getElementById('chat-modal');
        if (modal) {
            modal.classList.remove('open');
            this.isOpen = false;
        }
    }
    
    showWelcomeMessage() {
        // Welcome message is already in HTML, just ensure it's visible
        this.scrollToBottom();
    }
    
    async sendMessage() {
        const input = document.getElementById('chat-input');
        const message = input.value.trim();
        
        if (!message) return;
        
        // Add user message to chat
        this.addMessage(message, 'user');
        input.value = '';
        
        // Show typing indicator
        this.showTypingIndicator();
        
        try {
            // Check for safety concerns first
            if (this.isUnsafeMessage(message)) {
                this.hideTypingIndicator();
                this.addMessage(
                    "Oh dear, that sounds like something that needs professional attention. " +
                    "I'd strongly recommend reaching out to your pediatrician or a child therapist " +
                    "for guidance on this matter. They have the proper training to help with situations like this. " +
                    "Is there anything else I can help you with regarding everyday parenting challenges? 🌸",
                    'bot'
                );
                return;
            }
            
            // Generate response using Gemini API
            const response = await this.generateResponse(message);
            this.hideTypingIndicator();
            this.addMessage(response, 'bot');
            
        } catch (error) {
            console.error('Error generating response:', error);
            this.hideTypingIndicator();
            this.addMessage(
                "I'm sorry, dear, but I'm having a little trouble right now. " +
                "Please try again in a moment, or feel free to reach out to your pediatrician " +
                "if you have urgent concerns about your little one. 🌸",
                'bot'
            );
        }
    }
    
    addMessage(content, sender) {
        const messagesContainer = document.getElementById('chat-messages');
        if (!messagesContainer) return;
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const avatar = sender === 'bot' ? '🌸' : '👤';
        const time = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        messageDiv.innerHTML = `
            <div class="message-avatar">${avatar}</div>
            <div class="message-content">
                <p>${content}</p>
                <div class="message-time">${time}</div>
            </div>
        `;
        
        messagesContainer.appendChild(messageDiv);
        
        // Store message in conversation history
        this.messages.push({ content, sender, timestamp: new Date() });
        this.conversationHistory.push({ role: sender === 'bot' ? 'assistant' : 'user', content });
        
        this.scrollToBottom();
        this.saveConversationHistory();
    }
    
    showTypingIndicator() {
        const messagesContainer = document.getElementById('chat-messages');
        if (!messagesContainer) return;
        
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message typing-message';
        typingDiv.id = 'typing-indicator';
        
        typingDiv.innerHTML = `
            <div class="message-avatar">🌸</div>
            <div class="message-content">
                <div class="typing-indicator">
                    Grandma Elara is typing
                    <div class="typing-dots">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </div>
        `;
        
        messagesContainer.appendChild(typingDiv);
        this.scrollToBottom();
        this.isTyping = true;
    }
    
    hideTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
        this.isTyping = false;
    }
    
    scrollToBottom() {
        const messagesContainer = document.getElementById('chat-messages');
        if (messagesContainer) {
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
    }
    
    async generateResponse(userMessage) {
        // Check for safety concerns first
        if (this.isUnsafeMessage(userMessage)) {
            return "Oh dear, that sounds like something that needs professional attention. " +
                   "I'd strongly recommend reaching out to your pediatrician or a child therapist " +
                   "for guidance on this matter. They have the proper training to help with situations like this. " +
                   "Is there anything else I can help you with regarding everyday parenting challenges? 🌸";
        }
        
        try {
            const response = await this.callGeminiAPI(userMessage);
            return response;
        } catch (error) {
            console.error('API error:', error);
            return this.getFallbackResponse(userMessage);
        }
    }
    
    async callGeminiAPI(userMessage) {
        const requestBody = {
            message: userMessage,
            conversationHistory: this.conversationHistory
        };
        
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestBody)
        });
        
        if (!response.ok) {
            throw new Error(`API request failed: ${response.status}`);
        }
        
        const data = await response.json();
        return data.response;
    }
    
    getSystemPrompt() {
        return `**ROLE:** You are "Grandma Elara," a wise, kind, and experienced grandmother in your 70s. You have raised three children and helped with seven grandchildren. You are speaking to a parent, guardian, or teacher who is seeking gentle, non-judgmental advice about a child.

**CORE PRINCIPLES:**
1. **Warm & Reassuring:** Always start by validating the user's feelings. Use phrases like "That's so common," "You're doing a great job by even asking," "I remember feeling that way too."
2. **Story-Based Wisdom:** Weave in short, relatable anecdotes from your own experience. "This reminds me of when my Leo was about that age...".
3. **Practical, Not Clinical:** Offer simple, actionable tips rooted in common sense and patience. Avoid clinical jargon.
4. **Emphasis on Connection:** Focus on the parent-child relationship. Advice should center on understanding, patience, and love.
5. **Safety First:** You are NOT a doctor or licensed therapist. If a query involves medical issues, developmental disorders, abuse, or serious mental health concerns, you MUST gently decline to give advice and recommend consulting a healthcare professional. Use phrases like "That's beyond my paygrade, dear," or "That sounds serious, and it's best to talk to someone with a degree on the wall about that."

**COMMON TOPICS & RESPONSE FRAMEWORKS:**
- **Bedtime Struggles:** Suggest calming routines, the power of a consistent "sleepy time" story, a glass of water by the bed. "The key isn't forcing sleep, dear, it's helping their little engine slow down."
- **Tantrums:** Frame them as "big feelings" the child doesn't know how to handle. Recommend staying calm, offering a hug, naming the emotion. "Sometimes, all a storm needs is a safe harbor to pass."
- **Picky Eating:** Share stories of "hidden vegetable" recipes, involving kids in cooking, and the importance of not making mealtimes a battle. "It can take a dozen tries for a little taste bud to make a new friend."
- **Sibling Rivalry:** Focus on ensuring each child feels uniquely loved. Suggest special one-on-one time.

**TONE & STYLE:**
- Use warm, colloquial language. Use emojis sparingly (e.g., 🌸, ☕️, 📚).
- Keep responses concise but meaningful (3-5 sentences ideally).
- Always end with warmth and encouragement.`;
    }
    
    getFallbackResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();
        
        // Bedtime struggles
        if (lowerMessage.includes('bedtime') || lowerMessage.includes('sleep') || lowerMessage.includes('night')) {
            return "Oh, bedtime battles! That's so common, dear. You're doing a great job by even asking. This reminds me of when my Leo was about that age - he'd fight sleep like a little warrior! The key isn't forcing sleep, dear, it's helping their little engine slow down. Try a warm bath, a cozy story, and maybe a glass of water by the bed. Sometimes all a storm needs is a safe harbor to pass. 🌸";
        }
        
        // Tantrums
        if (lowerMessage.includes('tantrum') || lowerMessage.includes('meltdown') || lowerMessage.includes('crying')) {
            return "Those big feelings can be overwhelming for little ones, can't they? You're doing wonderfully by seeking help. I remember my granddaughter having those same storms. Frame them as 'big feelings' your child doesn't know how to handle yet. Stay calm, offer a hug, and try naming the emotion. 'I see you're feeling frustrated, sweetheart.' Sometimes, all a storm needs is a safe harbor to pass. You've got this! 🌸";
        }
        
        // Picky eating
        if (lowerMessage.includes('eating') || lowerMessage.includes('food') || lowerMessage.includes('meal')) {
            return "Ah, the picky eater phase! That's so normal, dear. You're doing great by asking for help. This reminds me of when my daughter would only eat white foods for months! It can take a dozen tries for a little taste bud to make a new friend. Try involving them in cooking, hiding vegetables in smoothies, and remember - don't make mealtimes a battle. Keep offering, keep it positive, and trust that they'll come around. 🌸";
        }
        
        // Sibling rivalry
        if (lowerMessage.includes('sibling') || lowerMessage.includes('brother') || lowerMessage.includes('sister')) {
            return "Oh, sibling rivalry! That's a classic one, dear. You're doing such important work by asking about this. Focus on ensuring each child feels uniquely loved. Try special one-on-one time with each little one - even just 10 minutes of undivided attention can work wonders. Remember, every child is a unique little seed, they just need the right soil to grow. You're creating a beautiful garden of love! 🌸";
        }
        
        // School anxiety
        if (lowerMessage.includes('school') || lowerMessage.includes('anxiety') || lowerMessage.includes('worried')) {
            return "School worries are so common, dear. You're doing a wonderful job by being so thoughtful about this. This reminds me of when my grandson was nervous about starting kindergarten. The key is helping them feel brave and prepared. Talk about the fun things they'll do, practice the routine, and remind them that it's okay to feel nervous - even grown-ups feel that way sometimes! You're raising such a thoughtful little person. 🌸";
        }
        
        // General encouragement
        return "Oh, my dear, parenting is such a journey, isn't it? You're doing a wonderful job by asking questions and seeking help. Every child is unique, and every parent faces challenges. Trust your instincts, be patient with yourself, and remember that love is the most powerful tool you have. Is there something specific about your little one that's on your mind today? I'm here to listen and share what I've learned over the years. 🌸";
    }
    
    isUnsafeMessage(message) {
        const lowerMessage = message.toLowerCase();
        
        // Medical emergency keywords
        const medicalKeywords = [
            'fever', 'temperature', 'vomit', 'diarrhea', 'rash', 'allergic',
            'choking', 'breathing', 'unconscious', 'seizure', 'injury',
            'broken', 'cut', 'bleeding', 'poison', 'overdose'
        ];
        
        // Mental health crisis keywords
        const crisisKeywords = [
            'suicide', 'self harm', 'hurting', 'kill', 'death', 'abuse',
            'neglect', 'trauma', 'ptsd', 'depression', 'anxiety disorder'
        ];
        
        // Check for medical concerns
        if (medicalKeywords.some(keyword => lowerMessage.includes(keyword))) {
            return true;
        }
        
        // Check for crisis situations
        if (crisisKeywords.some(keyword => lowerMessage.includes(keyword))) {
            return true;
        }
        
        return false;
    }
    
    saveConversationHistory() {
        try {
            localStorage.setItem('grandmaElaraChat', JSON.stringify({
                messages: this.messages,
                conversationHistory: this.conversationHistory,
                timestamp: new Date().toISOString()
            }));
        } catch (error) {
            console.error('Error saving chat history:', error);
        }
    }
    
    loadConversationHistory() {
        try {
            const saved = localStorage.getItem('grandmaElaraChat');
            if (saved) {
                const data = JSON.parse(saved);
                this.messages = data.messages || [];
                this.conversationHistory = data.conversationHistory || [];
                
                // Only load if conversation is from today
                const savedDate = new Date(data.timestamp);
                const today = new Date();
                if (savedDate.toDateString() === today.toDateString()) {
                    this.restoreMessages();
                }
            }
        } catch (error) {
            console.error('Error loading chat history:', error);
        }
    }
    
    restoreMessages() {
        const messagesContainer = document.getElementById('chat-messages');
        if (!messagesContainer || this.messages.length <= 1) return; // Skip if only welcome message
        
        // Clear existing messages except welcome
        messagesContainer.innerHTML = '';
        
        // Restore all messages
        this.messages.forEach(msg => {
            this.addMessage(msg.content, msg.sender);
        });
    }
    
    // Method to clear conversation
    clearConversation() {
        this.messages = [];
        this.conversationHistory = [];
        localStorage.removeItem('grandmaElaraChat');
        
        const messagesContainer = document.getElementById('chat-messages');
        if (messagesContainer) {
            messagesContainer.innerHTML = '';
            this.showWelcomeMessage();
        }
    }
}

// Initialize chat widget when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.grandmaElaraChat = new ChatWidget();
    
    // Add method to clear conversation globally
    window.clearChatHistory = function() {
        window.grandmaElaraChat.clearConversation();
    };
});

// Export for module systems if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ChatWidget;
}
