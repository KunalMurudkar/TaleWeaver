// API endpoint for Grandma Elara chat widget
// This file should be placed in: /api/chat.js

export default async function handler(req, res) {
    // Set CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    // Handle preflight requests
    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    // Only allow POST requests
    if (req.method !== 'POST') {
        res.status(405).json({ error: 'Method not allowed' });
        return;
    }

    try {
        const { message, conversationHistory = [] } = req.body;

        if (!message || typeof message !== 'string') {
            res.status(400).json({ error: 'Message is required' });
            return;
        }

        // Check for safety concerns
        if (isUnsafeMessage(message)) {
            res.status(200).json({
                response: "Oh dear, that sounds like something that needs professional attention. " +
                         "I'd strongly recommend reaching out to your pediatrician or a child therapist " +
                         "for guidance on this matter. They have the proper training to help with situations like this. " +
                         "Is there anything else I can help you with regarding everyday parenting challenges? 🌸"
            });
            return;
        }

        // Get API key from environment variables
        const apiKey = process.env.FASTROUTER_API_KEY;
        if (!apiKey) {
            console.error('FASTROUTER_API_KEY not found in environment variables');
            res.status(500).json({ error: 'API configuration error' });
            return;
        }

        // Prepare messages array with system prompt and conversation history
        const messages = [
            {
                role: "system",
                content: getSystemPrompt()
            }
        ];

        // Add conversation history (last 10 messages to keep context manageable)
        const recentHistory = conversationHistory.slice(-10);
        messages.push(...recentHistory);

        // Add current user message
        messages.push({
            role: "user",
            content: message
        });

        const requestBody = {
            model: "google/gemini-2.0-flash-001",
            messages: messages,
            temperature: 0.8,
            max_tokens: 300,
            stream: false
        };

        const response = await fetch('https://go.fastrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            console.error('FastRouter API error:', response.status, response.statusText);
            res.status(500).json({ error: 'Failed to generate response' });
            return;
        }

        const data = await response.json();

        // Handle response format
        let responseText;
        if (data.choices && data.choices[0] && data.choices[0].message) {
            responseText = data.choices[0].message.content;
        } else if (data.content) {
            responseText = data.content;
        } else {
            console.error('Unexpected API response format:', data);
            res.status(500).json({ error: 'Unexpected response format' });
            return;
        }

        res.status(200).json({ response: responseText });

    } catch (error) {
        console.error('Chat API error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

function isUnsafeMessage(message) {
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

function getSystemPrompt() {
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
