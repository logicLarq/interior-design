# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### 1. Install Dependencies
\`\`\`bash
pnpm install
\`\`\`

### 2. Set Up Environment
\`\`\`bash
cp .env.example .env.local
\`\`\`

### 3. Run Development Server
\`\`\`bash
pnpm dev
\`\`\`

### 4. Open Browser
Navigate to [http://localhost:3000](http://localhost:3000)

---

## 📝 Before Going Live

### Update Content
1. Replace images in `/public/hero-images/`
2. Update video in `/public/videos/`
3. Update contact info in `components/Footer.tsx`
4. Update brand name in `components/Header.tsx`

### Configure Environment
\`\`\`env
NEXT_PUBLIC_SITE_URL=https://yoursite.com
NEXT_PUBLIC_SITE_NAME=Your Brand Name
\`\`\`

### Build & Test
\`\`\`bash
pnpm build
pnpm start
\`\`\`

---

## 🌐 Deploy to Vercel

### Option 1: GitHub Integration
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import repository
5. Add environment variables
6. Click "Deploy"

### Option 2: CLI
\`\`\`bash
npm i -g vercel
vercel
\`\`\`

---

## 📱 Test Checklist

- [ ] Home page loads
- [ ] Video plays and skip button works
- [ ] Mobile menu opens/closes
- [ ] All navigation links work
- [ ] Gallery scrolls smoothly
- [ ] Forms submit (if connected)
- [ ] Footer links work
- [ ] Responsive on mobile

---

## 🆘 Common Issues

### Build Fails
\`\`\`bash
pnpm clean
pnpm install
pnpm build
\`\`\`

### Images Not Loading
- Check file paths in `/public/`
- Verify image names match code

### Styles Not Applying
\`\`\`bash
# Clear Next.js cache
rm -rf .next
pnpm dev
\`\`\`

---

## 📚 Documentation

- Full docs: `README.md`
- Deployment guide: `DEPLOYMENT.md`
- Production checklist: `PRODUCTION_READY.md`

---

**Need Help?** Check the documentation or contact support.