# Grandma Elara Chat Widget - Setup Instructions

## 🌸 Overview

The Grandma Elara chat widget is a warm, supportive parenting advice chatbot integrated into the TaleWeaver website. It uses FastRouter API with Google's Gemini 2.0 Flash model for cost-effective, intelligent responses while maintaining a consistent "wise grandmother" persona.

## 🔧 Setup Instructions

### 1. API Integration

The chat widget is already configured to use FastRouter API with Gemini 2.0 Flash model. No additional setup is required - the API key is included in the code.

### 2. Testing the Chat Widget

The chat widget is ready to use immediately:

1. **Open any TaleWeaver page** in your web browser
2. **Click the "Ask Grandma Elara" button** (tea cup icon in bottom-right corner)
3. **Try sample questions** like:
   - "My 4-year-old won't go to bed"
   - "My child is having tantrums"
   - "My kid won't eat vegetables"
   - "Help with sibling rivalry"

### 3. API Configuration Details

The chat widget uses FastRouter API with the following configuration:

```javascript
const API_URL = 'https://go.fastrouter.ai/api/v1/chat/completions';
const API_KEY = 'sk-v1-771318eb243e47cd8732b0e3a539f8ca4f392a886878aee3a8d0f74f8adaa4f3';
const MODEL = 'google/gemini-2.0-flash-001';
```

**Request Format:**
```javascript
{
  "model": "google/gemini-2.0-flash-001",
  "messages": [
    {
      "role": "system",
      "content": "Grandma Elara system prompt..."
    },
    {
      "role": "user", 
      "content": "User's question"
    }
  ],
  "temperature": 0.8,
  "max_tokens": 300,
  "stream": false
}
```

## 🎨 Customization

### Changing the Persona

To modify Grandma Elara's personality, edit the `getSystemPrompt()` function in `chat-widget.js`:

```javascript
getSystemPrompt() {
    return `**ROLE:** You are "Grandpa Oren," a wise, experienced grandfather...
    
    **CORE PRINCIPLES:**
    1. **Warm & Encouraging:** Use phrases like "That's a great question, sport!"
    2. **Practical Wisdom:** Focus on hands-on solutions and outdoor activities
    ...`;
}
```

### Styling Customization

Modify the CSS variables in `styles.css`:

```css
:root {
    --chat-primary: #3B82F6;    /* Chat header color */
    --chat-accent: #F59E0B;     /* Chat button color */
    --chat-bg: #FEF7ED;         /* Chat background */
}
```

### Adding New Topics

Extend the fallback responses in `getFallbackResponse()`:

```javascript
// Add new topic handling
if (lowerMessage.includes('homework') || lowerMessage.includes('schoolwork')) {
    return "Oh, homework struggles! That's so common, dear. This reminds me of when my grandson would get overwhelmed with his studies...";
}
```

## 🛡️ Safety Features

### Built-in Safety Filters

The widget automatically detects and redirects:
- Medical emergencies (fever, injury, etc.)
- Mental health crises (self-harm, abuse, etc.)
- Developmental concerns requiring professional help

### Custom Safety Rules

Add custom safety keywords in `isUnsafeMessage()`:

```javascript
const customKeywords = ['your_custom_keyword'];
if (customKeywords.some(keyword => lowerMessage.includes(keyword))) {
    return true;
}
```

## 📱 Features

### Core Functionality
- ✅ Warm, grandmotherly persona
- ✅ Context-aware responses
- ✅ Safety filters and disclaimers
- ✅ Conversation history (local storage)
- ✅ Typing indicators
- ✅ Mobile-responsive design
- ✅ Fallback responses when API unavailable

### Advanced Features
- ✅ Conversation persistence across sessions
- ✅ Automatic safety detection
- ✅ Professional redirection for serious concerns
- ✅ Cost-effective Gemini API integration
- ✅ Customizable persona and responses

## 🔍 Testing

### Test the Widget
1. Open any TaleWeaver page
2. Click the "Ask Grandma Elara" button
3. Try these test messages:
   - "My 4-year-old won't go to bed"
   - "My child is having tantrums"
   - "My kid won't eat vegetables"
   - "My child has a fever of 104" (should trigger safety response)

### Test Safety Features
Try messages that should trigger safety responses:
- "My child has a high fever"
- "My kid is talking about hurting themselves"
- "I think my child has autism"

## 💰 Cost Considerations

### FastRouter API Pricing
- **Gemini 2.0 Flash**: Competitive pricing through FastRouter
- **Typical conversation**: ~$0.001-0.005 per exchange
- **Monthly estimate**: $5-20 for moderate usage

### Cost Optimization
- Use `max_tokens: 300` to limit response length
- Implement conversation summarization for long chats
- Add rate limiting to prevent abuse
- Fallback responses reduce API calls

## 🚀 Deployment

### Static Hosting (Netlify, Vercel)
1. Upload all files to your hosting platform
2. Set environment variables in platform settings
3. Configure serverless functions for API endpoint

### Traditional Hosting
1. Upload files to your web server
2. Set up Node.js server with API endpoint
3. Configure environment variables
4. Set up SSL certificate for HTTPS

## 🔧 Troubleshooting

### Common Issues

**Widget not appearing:**
- Check browser console for JavaScript errors
- Ensure `chat-widget.js` is loaded after DOM

**API not responding:**
- Verify API key is correct
- Check network requests in browser dev tools
- Ensure CORS is configured for cross-origin requests

**Styling issues:**
- Check CSS file is loaded
- Verify CSS variables are defined
- Test on different screen sizes

### Debug Mode
Enable debug logging:

```javascript
// Add to chat-widget.js
const DEBUG = true;

if (DEBUG) {
    console.log('Chat widget initialized');
    console.log('API key set:', !!this.apiKey);
}
```

## 📞 Support

For technical support or customization requests, refer to:
- Google Gemini API documentation
- TaleWeaver website documentation
- Browser developer tools for debugging

---

**Remember:** Always test thoroughly before deploying to production, and ensure your API keys are kept secure!
