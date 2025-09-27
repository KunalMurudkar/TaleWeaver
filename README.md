# TaleWeaver - Personalized Therapeutic Stories for Children

A beautiful, responsive website for TaleWeaver, a platform that creates custom, illustrated storybooks to help children aged 3-8 build resilience, emotional intelligence, and problem-solving skills through personalized adventures.

## 🌟 Features

### Complete Website Structure
- **Homepage** - Hero section, problem/solution, how it works, social proof, and CTAs
- **How It Works** - Detailed step-by-step process with visual guides
- **Sample Stories** - Interactive gallery with 3 full example stories
- **Pricing** - Clear pricing plans (Free, Premium, Family) with feature comparison
- **Story Generator** - Multi-step form to create personalized stories

### Interactive Chat Widget
- **Grandma Elara Chatbot** - Warm, supportive parenting advice using FastRouter API with Gemini 2.0 Flash
- **Safety Filters** - Automatic detection of medical/mental health concerns
- **Conversation History** - Persistent chat sessions with local storage
- **Mobile Responsive** - Full-screen chat on mobile devices
- **Fallback Responses** - Works even when API is unavailable

### Design & User Experience
- **Warm Color Palette** - Cream background (#FEF7ED), trust-building blue (#3B82F6), creative orange (#F59E0B)
- **Custom Illustrations** - Watercolor-inspired digital illustrations throughout
- **Responsive Design** - Mobile-first approach with smooth animations
- **Accessibility** - Clean typography with Nunito headlines and Inter body text

### Interactive Features
- **Story Modal Reader** - Full-screen story viewer with page navigation
- **Multi-Step Form** - Guided story creation process with validation
- **Dynamic Story Generation** - Creates personalized stories based on child's needs
- **Tabbed Content** - Different use cases for parents, educators, and therapists
- **Smooth Scrolling** - Enhanced navigation experience

## 📁 Project Structure

```
├── api/
│   └── chat.js             # Serverless API endpoint for chat widget
├── index.html              # Homepage/Landing page
├── how-it-works.html       # Detailed process explanation
├── sample-stories.html     # Story gallery with examples
├── pricing.html            # Pricing plans and features
├── styles.css              # Complete CSS styling
├── script.js               # Interactive functionality
├── chat-widget.js          # Grandma Elara chatbot
├── vercel.json             # Vercel deployment configuration
├── package.json            # Project configuration
├── .gitignore              # Git ignore rules
├── env.example             # Environment variables example
├── DEPLOYMENT.md           # Comprehensive deployment guide
├── CHAT_SETUP.md           # Chat widget setup instructions
└── README.md               # This file
```

## 🎨 Design System

### Colors
- **Primary Background**: #FEF7ED (Warm cream)
- **Text Primary**: #1F2937 (Near black)
- **Accent Blue**: #3B82F6 (Trust-building)
- **Accent Orange**: #F59E0B (Creative highlight)
- **Accent Purple**: #8B5CF6 (Magic/mystery)
- **Accent Green**: #10B981 (Success/growth)

### Typography
- **Headlines**: Nunito (Friendly, rounded)
- **Body Text**: Inter (Clean, readable)
- **Sizes**: Responsive scaling from mobile to desktop

### Components
- **Buttons**: Gradient backgrounds with hover animations
- **Cards**: Soft shadows with rounded corners (12px radius)
- **Forms**: Clean inputs with focus states
- **Modals**: Full-screen overlays with smooth transitions

## 🚀 Key Pages

### Homepage (`index.html`)
- Hero section with animated illustrations
- Problem/solution messaging
- 3-step process overview
- Social proof testimonials
- Key differentiators comparison
- Story snippet gallery
- Multiple CTAs throughout

### How It Works (`how-it-works.html`)
- Detailed 3-step process with visuals
- Feature deep-dive with 6 key capabilities
- Tabbed use cases for different audiences
- Technical details and reading tips

### Sample Stories (`sample-stories.html`)
- 3 interactive story cards
- Full story reader modal
- Page-by-page navigation
- Story themes: School anxiety, bedtime fears, making friends

### Pricing (`pricing.html`)
- 3 pricing tiers (Free, Premium, Family)
- Feature comparison table
- FAQ section
- Money-back guarantee

### Story Generator (`story-generator.html`)
- 4-step guided form
- Challenge selection with visual cards
- Story preferences and customization
- Review summary before generation
- Dynamic story creation and display

## 💡 Technical Features

### JavaScript Functionality
- **Form Validation** - Real-time validation with user feedback
- **Step Navigation** - Smooth transitions between form steps
- **Story Generation** - Dynamic content creation based on user input
- **Modal Management** - Full-screen story reader with page controls
- **Tab Switching** - Dynamic content switching for use cases
- **Smooth Scrolling** - Enhanced navigation experience

### CSS Features
- **CSS Grid & Flexbox** - Modern layout techniques
- **CSS Variables** - Consistent theming system
- **Animations** - Hover effects, transitions, and keyframe animations
- **Responsive Design** - Mobile-first approach with breakpoints
- **Custom Properties** - Maintainable color and spacing system

## 🎯 User Journey

1. **Landing** - User arrives at homepage, sees value proposition
2. **Exploration** - Browses sample stories, learns how it works
3. **Decision** - Reviews pricing, understands different plans
4. **Creation** - Uses story generator to create personalized story
5. **Engagement** - Reads generated story with child

## 🔧 Setup Instructions

### Basic Setup
1. **Clone/Download** the project files
2. **Open** `index.html` in a web browser
3. **Navigate** through the different pages using the navigation menu
4. **Test** the story generator by filling out the form
5. **View** sample stories by clicking "Read Story" buttons

### Chat Widget Setup
1. **No Setup Required** - Chat widget is ready to use immediately
2. **Test Chat Widget** by clicking "Ask Grandma Elara" button
3. **Try Sample Questions** like "My child won't go to bed" or "Tantrum help"
4. **API Integration** uses FastRouter with Gemini 2.0 Flash model

## 🚀 Deployment

### Quick Deploy to Vercel
1. **Fork this repository** on GitHub
2. **Update story generator URLs** in all HTML files (replace `https://your-story-generator-website.com`)
3. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variable: `FASTROUTER_API_KEY=your_api_key`
   - Deploy!

### Detailed Deployment Guide
See [DEPLOYMENT.md](DEPLOYMENT.md) for comprehensive deployment instructions including:
- GitHub repository setup
- Vercel configuration
- Environment variable setup
- Custom domain configuration
- Security best practices

## 📱 Browser Compatibility

- **Modern Browsers** - Chrome, Firefox, Safari, Edge (latest versions)
- **Mobile Responsive** - iOS Safari, Chrome Mobile, Samsung Internet
- **Features Used** - CSS Grid, Flexbox, CSS Variables, ES6 JavaScript

## 🎨 Customization

### Colors
Update CSS variables in `:root` section of `styles.css`:
```css
:root {
    --bg-primary: #FEF7ED;
    --accent-blue: #3B82F6;
    --accent-orange: #F59E0B;
    /* ... other variables */
}
```

### Content
- **Stories**: Modify story templates in `script.js` `generateStoryPages()` function
- **Testimonials**: Update testimonial content in HTML files
- **Pricing**: Adjust pricing plans in `pricing.html`

### Branding
- **Logo**: Replace "✨ TaleWeaver" with your logo
- **Fonts**: Update Google Fonts links in HTML head sections
- **Images**: Replace placeholder illustrations with custom artwork

## 🌟 Key Highlights

- **Complete User Flow** - From landing to story creation
- **Professional Design** - Warm, trustworthy, child-friendly aesthetic
- **Interactive Elements** - Engaging forms, modals, and animations
- **Responsive Layout** - Works beautifully on all device sizes
- **Accessibility Focused** - Clean typography, good contrast, logical navigation
- **Extensible Architecture** - Easy to add new stories, features, or pages

This website provides a complete foundation for TaleWeaver, ready for integration with backend services for user accounts, payment processing, and AI story generation.
