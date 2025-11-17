# Interior Design Website

A modern, responsive interior design website built with Next.js 16, React 19, TypeScript, and Tailwind CSS.

## Features

- 🎨 Modern, responsive design optimized for all devices
- ⚡ Fast performance with Next.js 16 and React 19
- 🎭 Smooth animations with Framer Motion
- 📱 Mobile-optimized with hamburger menu
- 🖼️ Interactive 3D gallery with WebGL (OGL)
- 🎬 Video intro with skip functionality
- 📝 Blog, Services, About, and Contact pages
- 🔍 SEO optimized with metadata and sitemap
- 🎯 Production-ready configuration

## Tech Stack

- **Framework**: Next.js 16
- **UI Library**: React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4, Styled Components
- **Animations**: Framer Motion, GSAP
- **3D Graphics**: OGL (WebGL)
- **Fonts**: Geist Sans, Geist Mono

## Getting Started

### Prerequisites

- Node.js 18+ or higher
- pnpm (recommended) or npm

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd interior-des
\`\`\`

2. Install dependencies:
\`\`\`bash
pnpm install
# or
npm install
\`\`\`

3. Create environment file:
\`\`\`bash
cp .env.example .env.local
\`\`\`

4. Update environment variables in \`.env.local\`:
\`\`\`env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=Interior Design
\`\`\`

### Development

Run the development server:

\`\`\`bash
pnpm dev
# or
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

1. Build the application:
\`\`\`bash
pnpm build
# or
npm run build
\`\`\`

2. Start the production server:
\`\`\`bash
pnpm start
# or
npm start
\`\`\`

## Project Structure

\`\`\`
interior-des/
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── blog/              # Blog page
│   ├── contact/           # Contact page
│   ├── services/          # Services page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── globals.css        # Global styles
│   ├── sitemap.ts         # SEO sitemap
│   └── metadata.ts        # SEO metadata
├── components/            # React components
│   ├── Button.tsx
│   ├── CircularGallery.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── ImageCarousel.tsx
│   ├── Loader.tsx
│   ├── Pattern.tsx
│   ├── ScrollFloat.tsx
│   └── ScrollVelocity.tsx
├── hooks/                 # Custom React hooks
├── lib/                   # Utility libraries
├── public/                # Static assets
│   ├── hero-images/
│   ├── videos/
│   └── robots.txt
├── next.config.js         # Next.js configuration
├── tailwind.config.ts     # Tailwind configuration
└── tsconfig.json          # TypeScript configuration
\`\`\`

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Configure environment variables
4. Deploy

### Other Platforms

The application can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render
- Self-hosted with Docker

## Environment Variables

Required environment variables for production:

\`\`\`env
NEXT_PUBLIC_SITE_URL=https://yoursite.com
NEXT_PUBLIC_SITE_NAME=Interior Design
\`\`\`

## Performance Optimizations

- ✅ Image optimization with Next.js Image component
- ✅ Code splitting and lazy loading
- ✅ Minification and compression
- ✅ Mobile-optimized rendering
- ✅ Reduced DPR on mobile for better performance
- ✅ Optimized animations with GPU acceleration
- ✅ Efficient WebGL rendering

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

Private - All rights reserved

## Contact

For inquiries, please contact: info@interiordesign.com