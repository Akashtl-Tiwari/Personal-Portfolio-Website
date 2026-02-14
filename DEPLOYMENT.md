# Deployment Guide - GitHub Pages

## Quick Start Deployment

### Step 1: Prepare Your Repository

1. **Create a GitHub account** (if you don't have one)
   - Go to https://github.com
   - Sign up for free

2. **Create a new repository**
   - Click the "+" icon in top right → "New repository"
   - Repository name: `portfolio` (or any name you prefer)
   - Make it Public
   - Don't initialize with README (we already have one)
   - Click "Create repository"

### Step 2: Upload Your Files

**Option A: Using Git Command Line**

```bash
# Navigate to your project folder
cd path/to/your/portfolio-website

# Initialize Git
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit - Portfolio website"

# Add remote repository (replace USERNAME with your GitHub username)
git remote add origin https://github.com/USERNAME/portfolio.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Option B: Using GitHub Desktop**

1. Download and install GitHub Desktop
2. File → Add Local Repository
3. Choose your portfolio folder
4. Publish repository to GitHub
5. Select "Public" and click "Publish Repository"

**Option C: Direct Upload (Easiest for beginners)**

1. Go to your repository on GitHub
2. Click "Add file" → "Upload files"
3. Drag and drop all your project files
4. Write commit message: "Add portfolio files"
5. Click "Commit changes"

### Step 3: Enable GitHub Pages

1. **Go to repository Settings**
   - Click "Settings" tab in your repository

2. **Navigate to Pages**
   - Scroll down to "Pages" in the left sidebar
   - Or go directly to: `https://github.com/USERNAME/REPO/settings/pages`

3. **Configure Source**
   - Under "Source", select "Deploy from a branch"
   - Branch: Select "main" (or "master")
   - Folder: Select "/ (root)"
   - Click "Save"

4. **Wait for deployment**
   - GitHub will build and deploy your site
   - This usually takes 1-2 minutes
   - A green checkmark will appear when ready

5. **Visit your site**
   - Your site will be live at:
   - `https://USERNAME.github.io/REPO-NAME/`
   - Example: `https://akashtl-tiwari.github.io/portfolio/`

### Step 4: Custom Domain (Optional)

If you want a custom domain (e.g., www.yourname.com):

1. **Buy a domain** from providers like:
   - Namecheap
   - GoDaddy
   - Google Domains
   - Cloudflare

2. **Configure DNS**
   - Add these A records to your domain:
     ```
     185.199.108.153
     185.199.109.153
     185.199.110.153
     185.199.111.153
     ```

3. **Add Custom Domain in GitHub**
   - Go to repository Settings → Pages
   - Under "Custom domain", enter your domain
   - Click "Save"

4. **Enable HTTPS**
   - Check "Enforce HTTPS" (recommended)
   - Wait for SSL certificate to provision (can take up to 24 hours)

## Updating Your Portfolio

Whenever you make changes:

### Using Git
```bash
git add .
git commit -m "Update portfolio content"
git push
```

### Using GitHub Web Interface
1. Navigate to the file you want to edit
2. Click the pencil icon (Edit)
3. Make your changes
4. Scroll down and click "Commit changes"

Your site will automatically rebuild and deploy!

## Troubleshooting

### Site not loading?
- Check if GitHub Pages is enabled in Settings
- Verify the branch and folder are correct
- Clear your browser cache
- Wait a few minutes (deployment takes time)

### Images not showing?
- Check image file names match exactly (case-sensitive)
- Verify images are in the correct folder
- Check file extensions (.jpg, .png, etc.)

### CSS not applying?
- Make sure CSS files are in the `/css/` folder
- Check the `<link>` tags in index.html
- Clear browser cache

### 404 Error?
- Verify the repository name
- Check if the site URL is correct
- Ensure index.html is in the root directory

## Performance Optimization

Before deployment, optimize your site:

1. **Compress Images**
   - Use TinyPNG or similar tools
   - Reduce image file sizes
   - Convert to WebP format (optional)

2. **Minify CSS/JS**
   - Use online minifiers
   - Reduces file size
   - Faster loading times

3. **Test Responsiveness**
   - Use Chrome DevTools
   - Test on various screen sizes
   - Fix any layout issues

## Testing Before Deployment

1. **Local Testing**
   - Open index.html in browsers
   - Test all links and buttons
   - Verify form validation
   - Check responsive design

2. **Cross-Browser Testing**
   - Chrome
   - Firefox
   - Safari
   - Edge

3. **Mobile Testing**
   - Test on actual devices
   - Or use browser DevTools
   - Check touch interactions

## Security Best Practices

1. **Never commit sensitive data**
   - API keys
   - Passwords
   - Personal information

2. **Use HTTPS**
   - Always enable HTTPS in GitHub Pages
   - Secure your custom domain

3. **Keep dependencies updated**
   - Bootstrap
   - Font Awesome
   - Other libraries

## Monitoring and Analytics

Add Google Analytics (optional):

1. Create Google Analytics account
2. Get tracking ID
3. Add tracking code before `</head>`:
   ```html
   <!-- Google Analytics -->
   <script async src="https://www.googletagmanager.com/gtag/js?id=YOUR-ID"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'YOUR-ID');
   </script>
   ```

## Backup Your Code

Always keep backups:
1. GitHub serves as cloud backup
2. Keep local copy on your computer
3. Consider secondary backup (Google Drive, Dropbox)

## Getting Help

If you encounter issues:
1. Check GitHub Pages documentation
2. Search GitHub Community forums
3. Ask on Stack Overflow
4. Check repository Issues section

## Next Steps

After deployment:
1. Share your portfolio link
2. Add to LinkedIn profile
3. Include in resume
4. Share on social media
5. Get feedback and iterate

---

**Congratulations! Your portfolio is now live! 🎉**

Remember to keep it updated with new projects and skills!
