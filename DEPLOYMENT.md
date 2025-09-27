# TaleWeaver Deployment Guide

## 🚀 Deploying to Vercel

This guide will help you deploy the TaleWeaver website to Vercel with secure API key management.

### Prerequisites

1. **GitHub Account** - For hosting the code repository
2. **Vercel Account** - For deployment (free tier available)
3. **FastRouter API Key** - For the chat widget functionality

### Step 1: Prepare Your Repository

1. **Create a new GitHub repository**:
   - Go to [GitHub](https://github.com) and create a new repository
   - Name it `taleweaver-website` (or your preferred name)
   - Make it public or private (your choice)

2. **Update the story generator URL**:
   - Replace `https://your-story-generator-website.com` in all HTML files with your actual story generator website URL
   - Search for this URL in all files and update it

3. **Commit and push your code**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: TaleWeaver website with chat widget"
   git branch -M main
   git remote add origin https://github.com/yourusername/taleweaver-website.git
   git push -u origin main
   ```

### Step 2: Deploy to Vercel

1. **Go to [Vercel](https://vercel.com)** and sign in
2. **Click "New Project"**
3. **Import your GitHub repository**:
   - Select your `taleweaver-website` repository
   - Click "Import"

4. **Configure environment variables**:
   - In the "Environment Variables" section
   - Add: `FASTROUTER_API_KEY` = `your_actual_api_key_here`
   - Make sure it's available for Production, Preview, and Development

5. **Deploy**:
   - Click "Deploy"
   - Wait for deployment to complete (usually 1-2 minutes)

### Step 3: Configure Custom Domain (Optional)

1. **In Vercel dashboard**, go to your project
2. **Click "Settings"** → **"Domains"**
3. **Add your custom domain** (e.g., `taleweaver.com`)
4. **Follow DNS configuration instructions**

### Step 4: Test Your Deployment

1. **Visit your deployed URL** (e.g., `https://taleweaver-website.vercel.app`)
2. **Test the chat widget**:
   - Click "Ask Grandma Elara" button
   - Try asking: "My child won't go to bed"
   - Verify you get a warm, grandmotherly response

3. **Test all pages**:
   - Homepage
   - How It Works
   - Sample Stories
   - Pricing
   - All "Create Story" buttons should redirect to your external website

## 🔒 Security Features

### API Key Protection
- ✅ API key stored in Vercel environment variables
- ✅ Not exposed in client-side code
- ✅ Server-side API endpoint handles all requests
- ✅ CORS headers properly configured

### Safety Features
- ✅ Medical emergency detection
- ✅ Mental health crisis detection
- ✅ Professional redirection for serious concerns
- ✅ Input validation and sanitization

## 📁 Project Structure

```
taleweaver-website/
├── api/
│   └── chat.js              # Serverless API endpoint
├── index.html               # Homepage
├── how-it-works.html        # How it works page
├── sample-stories.html      # Sample stories gallery
├── pricing.html             # Pricing plans
├── styles.css               # All CSS styles
├── script.js                # Main JavaScript functionality
├── chat-widget.js           # Chat widget functionality
├── vercel.json              # Vercel configuration
├── package.json             # Project configuration
├── .gitignore               # Git ignore rules
├── env.example              # Environment variables example
└── README.md                # Project documentation
```

## 🔧 Environment Variables

### Required
- `FASTROUTER_API_KEY` - Your FastRouter API key for chat functionality

### Optional
- `GOOGLE_ANALYTICS_ID` - For analytics tracking
- `SENTRY_DSN` - For error monitoring

## 🚨 Important Security Notes

1. **Never commit API keys** to your repository
2. **Use environment variables** for all sensitive data
3. **Test in preview environment** before production
4. **Monitor API usage** to prevent abuse
5. **Set up rate limiting** if needed

## 🔄 Updating Your Deployment

1. **Make changes** to your local files
2. **Commit and push** to GitHub:
   ```bash
   git add .
   git commit -m "Update: description of changes"
   git push
   ```
3. **Vercel automatically redeploys** when you push to main branch

## 📊 Monitoring and Analytics

### Vercel Analytics
- Built-in analytics available in Vercel dashboard
- Page views, performance metrics, and more

### API Monitoring
- Monitor API usage in Vercel Functions tab
- Set up alerts for high usage or errors

## 🆘 Troubleshooting

### Common Issues

**Chat widget not working:**
- Check if `FASTROUTER_API_KEY` is set in environment variables
- Verify API key is valid and has proper permissions
- Check browser console for errors

**Story generator links not working:**
- Update all `https://your-story-generator-website.com` URLs
- Test links in a new tab to verify they work

**Deployment fails:**
- Check Vercel build logs for specific errors
- Ensure all files are committed to GitHub
- Verify `vercel.json` configuration is correct

### Getting Help

1. **Check Vercel documentation**: [vercel.com/docs](https://vercel.com/docs)
2. **GitHub Issues**: Create an issue in your repository
3. **Vercel Support**: Available in Vercel dashboard

## 🎉 Success!

Once deployed, your TaleWeaver website will be:
- ✅ Secure and production-ready
- ✅ Fast and globally distributed
- ✅ Automatically updated on code changes
- ✅ Monitored and scalable

Your website URL will be: `https://your-project-name.vercel.app`

---

**Remember**: Always test thoroughly in preview environment before promoting to production!
