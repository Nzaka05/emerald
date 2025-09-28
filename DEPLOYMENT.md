# 🚀 Deployment Guide - Emerald Pearland Events

This guide provides step-by-step instructions for deploying the Emerald Pearland Events website to various hosting platforms.

## 📋 Pre-Deployment Checklist

### ✅ Required Files Check
- [ ] `index.html` - Main website file
- [ ] `css/style.css` - Main stylesheet
- [ ] `css/animations.css` - Animation styles
- [ ] `js/main.js` - Core JavaScript
- [ ] `js/booking.js` - Booking system
- [ ] `js/gallery.js` - Gallery functionality
- [ ] `js/animations.js` - Animation controller
- [ ] `images/` directory - For logo and media files
- [ ] `README.md` - Project documentation

### ✅ Configuration Updates
- [ ] Update WhatsApp phone number in `js/main.js`
- [ ] Update email addresses in `index.html`
- [ ] Replace placeholder images with actual brand assets
- [ ] Update company information and social media links
- [ ] Test all forms and booking functionality locally

### ✅ Content Review
- [ ] Proofread all text content
- [ ] Verify service prices and descriptions
- [ ] Check contact information accuracy
- [ ] Ensure all links work correctly
- [ ] Validate responsive design on multiple devices

## 🌐 Deployment Options

### Option 1: GitHub Pages (Free)

Perfect for hosting static websites with version control.

#### Steps:
1. **Create GitHub Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/emerald-pearland-events.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Select "Deploy from a branch"
   - Choose "main" branch and "/ (root)"
   - Click Save

3. **Access Your Site**
   - URL: `https://yourusername.github.io/emerald-pearland-events`
   - Custom domain available in settings

#### Pros:
- Free hosting
- Automatic deployments
- Version control
- Custom domain support

#### Cons:
- Public repository (unless GitHub Pro)
- Limited to static content

### Option 2: Netlify (Recommended)

Excellent for static sites with advanced features.

#### Steps:
1. **Prepare Files**
   - Ensure all files are in a single folder
   - Create `_redirects` file for SPA routing (optional)

2. **Deploy via Drag & Drop**
   - Visit [netlify.com](https://netlify.com)
   - Drag your project folder to the deploy area
   - Site will be live immediately

3. **Deploy via Git**
   - Connect your GitHub repository
   - Set build command: (leave empty for static sites)
   - Set publish directory: `/` or root
   - Deploy automatically on git push

4. **Custom Domain**
   - Go to Domain settings in Netlify dashboard
   - Add your custom domain
   - Configure DNS records as instructed

#### Pros:
- Instant deploys
- Form handling
- Custom domain and SSL
- Branch previews
- Analytics

#### Cons:
- Build limits on free plan

### Option 3: Vercel

Great for performance-optimized deployments.

#### Steps:
1. **Install Vercel CLI** (optional)
   ```bash
   npm i -g vercel
   ```

2. **Deploy via Web**
   - Visit [vercel.com](https://vercel.com)
   - Import from Git repository
   - Configure build settings (leave default for static)
   - Deploy

3. **Deploy via CLI**
   ```bash
   vercel
   ```

#### Pros:
- Excellent performance
- Global CDN
- Automatic HTTPS
- Git integration

#### Cons:
- Limited build time on free plan

### Option 4: Traditional Web Hosting

For shared hosting providers like GoDaddy, Hostinger, etc.

#### Steps:
1. **Access cPanel/File Manager**
   - Log into your hosting provider
   - Open File Manager or cPanel

2. **Upload Files**
   - Navigate to `public_html` or `www` directory
   - Upload all project files maintaining folder structure
   - Ensure `index.html` is in root directory

3. **Set File Permissions**
   - HTML files: 644
   - Directories: 755
   - Ensure web server can read all files

4. **Test Website**
   - Visit your domain
   - Test all functionality
   - Check mobile responsiveness

#### Pros:
- Full control
- Can add server-side features later
- Often includes email hosting

#### Cons:
- Manual deployments
- Server maintenance
- Usually costs more

## 🛠 Post-Deployment Setup

### 1. Domain Configuration
```dns
# Add these DNS records for custom domain:
A record: @ → [hosting IP]
CNAME: www → yourdomain.com
```

### 2. SSL Certificate
- Most modern hosts provide free SSL
- Ensure HTTPS redirect is enabled
- Update any hardcoded HTTP links

### 3. Performance Optimization
- Enable gzip compression
- Set proper cache headers
- Optimize images before upload
- Consider using a CDN for images

### 4. Analytics Setup
Add Google Analytics tracking:

```html
<!-- Add to <head> section in index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_TRACKING_ID');
</script>
```

### 5. Search Engine Optimization

#### Add to index.html head:
```html
<!-- SEO Meta Tags -->
<meta name="description" content="Emerald Pearland Events - Professional event management services in Nairobi. Creating unforgettable moments with excellence for weddings, corporate events, and celebrations.">
<meta name="keywords" content="event management, wedding planning, corporate events, Nairobi, Kenya, party planning">
<meta name="author" content="Emerald Pearland Events">

<!-- Open Graph for social sharing -->
<meta property="og:title" content="Emerald Pearland Events - Creating Moments, Delivering Excellence">
<meta property="og:description" content="Professional event management services for weddings, corporate functions, and celebrations in Nairobi, Kenya.">
<meta property="og:image" content="https://yourdomain.com/images/og-image.jpg">
<meta property="og:url" content="https://yourdomain.com">
<meta property="og:type" content="website">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Emerald Pearland Events">
<meta name="twitter:description" content="Creating Moments, Delivering Excellence">
<meta name="twitter:image" content="https://yourdomain.com/images/twitter-card.jpg">
```

## 🔧 Configuration Files

### Create robots.txt (optional)
```txt
User-agent: *
Allow: /

Sitemap: https://yourdomain.com/sitemap.xml
```

### Create sitemap.xml (optional)
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yourdomain.com</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

## 📊 Monitoring & Maintenance

### Performance Monitoring
- **Google PageSpeed Insights**: Check loading performance
- **GTmetrix**: Analyze page speed and optimization
- **Lighthouse**: Audit performance, accessibility, SEO

### Uptime Monitoring
- **UptimeRobot**: Free uptime monitoring
- **Pingdom**: Website performance monitoring
- **StatusCake**: Real-time website monitoring

### Regular Maintenance
- [ ] Update content regularly
- [ ] Check for broken links monthly
- [ ] Monitor site performance
- [ ] Update contact information as needed
- [ ] Review and update service prices
- [ ] Backup website files regularly

## 🚨 Troubleshooting

### Common Issues

#### Images Not Loading
- Check file paths are correct
- Ensure images are uploaded to correct directory
- Verify image file permissions (644)
- Check for typos in file names

#### WhatsApp Integration Not Working
- Verify phone number format (+254722446937)
- Check if WhatsApp Web is accessible in target region
- Test on different devices and browsers

#### Forms Not Submitting
- Ensure JavaScript files are loading correctly
- Check browser console for error messages
- Verify all form field names match JavaScript code

#### Mobile Display Issues
- Test on actual devices, not just browser dev tools
- Check viewport meta tag is present
- Verify responsive CSS is loading

#### Slow Loading
- Optimize and compress images
- Enable gzip compression on server
- Check for large JavaScript files
- Consider using a CDN

### Getting Help
1. Check browser console for error messages
2. Validate HTML using W3C validator
3. Test on multiple browsers and devices
4. Review network tab for failed resource loads
5. Contact hosting provider support if server-related

## 📞 Support Contacts

### Technical Support
- **Hosting Provider**: Contact your hosting provider's support
- **Domain Registrar**: For DNS and domain issues
- **CDN Provider**: For content delivery issues

### Development Support
- Check project README.md for detailed documentation
- Review code comments for implementation details
- Test changes locally before deploying to production

---

**Deployment Checklist Complete!** 🎉

Your Emerald Pearland Events website is ready to go live and start creating memorable moments for clients worldwide.

*Remember: Always test thoroughly before making your site public, and keep regular backups of your files.*