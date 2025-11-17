# Production Deployment Checklist

## Pre-Deployment

### 1. Environment Variables
- [ ] Set `NEXT_PUBLIC_SITE_URL` to production URL
- [ ] Set `NEXT_PUBLIC_SITE_NAME` to your brand name
- [ ] Configure any API keys or secrets
- [ ] Add analytics tracking IDs (if using)

### 2. Content Updates
- [ ] Replace placeholder images in `/public/hero-images/`
- [ ] Update video file in `/public/videos/`
- [ ] Update contact information in Footer component
- [ ] Update social media links in Footer
- [ ] Update brand name and logo in Header
- [ ] Review and update all page content

### 3. SEO Optimization
- [ ] Update metadata in `app/metadata.ts`
- [ ] Update sitemap URLs in `app/sitemap.ts`
- [ ] Update `robots.txt` with production URL
- [ ] Add Google Search Console verification
- [ ] Add favicon and app icons (192x192, 512x512)
- [ ] Test Open Graph tags
- [ ] Test Twitter Card tags

### 4. Performance Testing
- [ ] Run `pnpm build` locally
- [ ] Test on mobile devices
- [ ] Check Lighthouse scores
- [ ] Optimize images (compress, convert to WebP/AVIF)
- [ ] Test loading times
- [ ] Verify animations are smooth

### 5. Code Quality
- [ ] Run `pnpm lint` and fix issues
- [ ] Run `pnpm type-check` for TypeScript errors
- [ ] Remove console.logs from production code
- [ ] Test all forms and interactions
- [ ] Test all navigation links
- [ ] Verify responsive design on all breakpoints

### 6. Security
- [ ] Review security headers in `next.config.js`
- [ ] Ensure no sensitive data in client-side code
- [ ] Add rate limiting for forms (if needed)
- [ ] Configure CORS if using external APIs
- [ ] Enable HTTPS on production domain

## Deployment Steps

### Vercel Deployment

1. **Connect Repository**
   \`\`\`bash
   # Push to GitHub
   git add .
   git commit -m "Production ready"
   git push origin main
   \`\`\`

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure environment variables
   - Deploy

3. **Configure Domain**
   - Add custom domain in Vercel settings
   - Update DNS records
   - Enable automatic HTTPS

### Alternative Platforms

#### Netlify
\`\`\`bash
# Install Netlify CLI
npm install -g netlify-cli

# Build and deploy
pnpm build
netlify deploy --prod
\`\`\`

#### Self-Hosted (Docker)
\`\`\`bash
# Build Docker image
docker build -t interior-design .

# Run container
docker run -p 3000:3000 interior-design
\`\`\`

## Post-Deployment

### 1. Verification
- [ ] Test all pages load correctly
- [ ] Verify forms submit properly
- [ ] Check mobile responsiveness
- [ ] Test all navigation links
- [ ] Verify images load correctly
- [ ] Test video playback and skip button

### 2. Monitoring
- [ ] Set up error tracking (Sentry, LogRocket)
- [ ] Configure analytics (Google Analytics, Plausible)
- [ ] Set up uptime monitoring
- [ ] Configure performance monitoring

### 3. SEO Submission
- [ ] Submit sitemap to Google Search Console
- [ ] Submit to Bing Webmaster Tools
- [ ] Verify structured data
- [ ] Check indexing status

### 4. Marketing
- [ ] Update social media profiles with website link
- [ ] Create social media posts announcing launch
- [ ] Send email to mailing list (if applicable)
- [ ] Update business listings with website URL

## Maintenance

### Regular Tasks
- [ ] Monitor error logs weekly
- [ ] Review analytics monthly
- [ ] Update dependencies quarterly
- [ ] Backup database/content regularly
- [ ] Test forms and functionality monthly
- [ ] Update blog content regularly

### Performance Optimization
- [ ] Review and optimize images
- [ ] Monitor Core Web Vitals
- [ ] Optimize bundle size
- [ ] Review and remove unused dependencies
- [ ] Update caching strategies

## Rollback Plan

If issues occur after deployment:

1. **Vercel**: Use instant rollback feature
   - Go to Deployments
   - Find previous working deployment
   - Click "Promote to Production"

2. **Git**: Revert to previous commit
   \`\`\`bash
   git revert HEAD
   git push origin main
   \`\`\`

3. **Manual**: Restore from backup
   - Restore database backup
   - Deploy previous version
   - Verify functionality

## Support Contacts

- **Hosting Support**: [Platform support link]
- **Domain Support**: [Domain registrar support]
- **Development Team**: [Team contact]

## Notes

- Always test in staging environment first
- Keep backups of all content and data
- Document any custom configurations
- Maintain changelog of updates