# Watercolor Clipart Website

Beautiful, high-performance website for watercolorclipart.org powered by Next.js 14, React, and Tailwind CSS.

## 🚀 Features

- **Next.js 14** - Modern React framework with App Router
- **Responsive Design** - Mobile-first, works on all devices
- **SEO Optimized** - Meta tags, sitemap, schema.org markup
- **Watercolor Aesthetic** - Custom color palette and animations
- **Fast Performance** - Optimized images, CSS, and JavaScript
- **Etsy Integration** - Direct links to Etsy shop and collections

## 📦 Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS 3
- Vercel (hosting)

## 🛠️ Installation & Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm build

# Start production server
npm start
```

## 📁 Project Structure

```
watercolorclipart/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   └── components/
│       ├── Navigation.tsx
│       ├── Hero.tsx
│       ├── CatClipart.tsx
│       ├── WomanArt.tsx
│       ├── About.tsx
│       └── Footer.tsx
├── public/
│   ├── sitemap.xml
│   └── robots.txt
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

## 🌐 Deployment to Vercel

1. Push this repository to GitHub
2. Go to vercel.com and sign in
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"
6. Configure domain to watercolorclipart.org

### Custom Domain Setup

In Vercel:
1. Project Settings → Domains
2. Add domain: watercolorclipart.org
3. Verify nameservers are set to Vercel's:
   - ns1.vercel-dns.com
   - ns2.vercel-dns.com

## 📊 SEO Optimization

- Meta tags with Open Graph
- Structured data (schema.org)
- Sitemap for search engines
- Robots.txt configuration
- Image optimization
- Performance optimized

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize the watercolor aesthetic colors.

### Fonts
Current fonts: Playfair Display (headers), Merriweather (body)
Change in `src/globals.css`

### Content
Edit React components in `src/components/` to update:
- Navigation links
- Hero section copy
- Collection descriptions
- About section

## 🔗 Important Links

- **Shop**: https://www.etsy.com/shop/suzyflowart
- **Email**: suzanpod@gmail.com

## 📝 License

© 2026 Watercolor Clipart. All rights reserved.

Created with ❤️ by SuzyFlowArt
