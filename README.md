# SK Cleaning Co Website

Professional cleaning services website for SK Cleaning Co, a cleaning company serving Atlanta and surrounding areas. Founded by Konah Nana Sargbah with over 8 years of hospitality and accommodation experience.

**Live Site:** [skcleaningcollc.com](https://skcleaningcollc.com)

## Features

- Next.js 15 with TypeScript
- Responsive design for all devices
- Optimized images with Next.js Image component
- Mobile-friendly navigation
- Comprehensive SEO with JSON-LD structured data
- Smooth page load animations
- Interactive service modals
- PWA-ready with web manifest

## Services Offered

- Residential Home Cleaning
- Senior & Disability-Friendly Cleaning
- Airbnb & Short-Term Rental Cleaning
- Deep Cleaning
- Move-In / Move-Out Cleaning

## Project Structure

```
skcleaning/
├── app/
│   ├── layout.tsx          # Root layout with SEO metadata
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles & animations
│   └── sitemap.ts          # Dynamic XML sitemap
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── Hero.tsx            # Hero section with logo
│   ├── Services.tsx        # Services grid with modals
│   ├── About.tsx           # About section & values
│   ├── Contact.tsx         # Contact information
│   └── Footer.tsx          # Footer
├── public/
│   ├── logo.png            # Header logo
│   ├── robots.txt          # Search engine rules
│   └── img/
│       ├── logo-main.png   # Hero logo
│       ├── hero-bg.jpg     # Hero background
│       ├── about-img.jpg   # About section image
│       ├── favicon.ico     # Favicon
│       ├── favicon-16x16.png
│       ├── favicon-32x32.png
│       ├── apple-touch-icon.png
│       ├── android-chrome-192x192.png
│       ├── android-chrome-512x512.png
│       └── site.webmanifest
├── package.json
├── tsconfig.json
└── next.config.js
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd skcleaning
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000)

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## SEO Features

- **Meta Tags**: Title, description, keywords, Open Graph, Twitter Cards
- **JSON-LD Structured Data**: LocalBusiness schema with services, contact info, and ratings
- **Sitemap**: Auto-generated XML sitemap at `/sitemap.xml`
- **Robots.txt**: Search engine crawling rules
- **Canonical URLs**: Proper canonical link tags
- **PWA Manifest**: Web app manifest for mobile installation

## Customization

### Update Contact Information

Edit `components/Contact.tsx` and `app/layout.tsx` (JSON-LD) to update:
- Phone number
- Email address
- Service area

### Modify Services

Edit `components/Services.tsx` to add, remove, or modify service offerings. Each service includes:
- Icon
- Title
- Short description (card view)
- Full description (modal view)
- Lists (Ideal for, Includes, Best for)

### Change Colors

The main brand color is `#6ba3c3`. Update in `app/globals.css`:
- Primary: `#6ba3c3`
- Secondary: `#5a94b5`
- Dark: `#2c5a6e`

### Update SEO

Edit `app/layout.tsx` to modify:
- Page titles and descriptions
- Keywords
- Open Graph data
- JSON-LD structured data
- Business hours and location

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import repository to [Vercel](https://vercel.com)
3. Vercel auto-deploys on push

### Netlify

1. Push code to GitHub
2. Connect to [Netlify](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `.next`

### Other Platforms

Works with Railway, Render, AWS Amplify, or any Node.js hosting platform.

## Future Enhancements

- [ ] Contact form with email notifications
- [ ] Online booking/scheduling system
- [ ] Customer testimonials section
- [ ] Before/after photo gallery
- [ ] Blog for cleaning tips
- [ ] Google Analytics integration
- [ ] Live chat support

## Technologies

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: CSS3 with animations
- **Runtime**: React 18

## Contact

- **Email**: skcleaningcollc@gmail.com
- **Phone**: (555) 123-4567
- **Service Area**: Atlanta & Surrounding Areas

## License

Private - All rights reserved by SK Cleaning Co
