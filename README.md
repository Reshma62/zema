# Zema — Jewelry Landing Page

Modern luxury jewelry landing page built with:

- **React 19** + **React Router 7** (`react-router`, data router API)
- **Tailwind CSS 4** (theme tokens in `src/index.css`, no config file)
- **Vite 6**
- Fluid, fully responsive typography/spacing via `clamp()` (root font-size: `clamp(16px, 1.041vw, 20px)`)
- Free stock photos from [Pexels](https://www.pexels.com) (hot-linked from their CDN, with a graceful fallback placeholder)

## Getting started

```bash
npm install
npm run dev      # start dev server
npm run build    # production build
npm run preview  # preview the build
```

## Structure

```
src/
├── data/site.js            # all page content (nav, products, images…)
├── pages/Home.jsx          # landing page (section composition)
├── components/
│   ├── common/             # Img, SectionHeading, ProductCard
│   ├── layout/             # TopBar, Navbar, Footer
│   └── home/               # Hero, BestSellers, Discover, Partners,
│                           # Categories, PromoBanners, LatestProducts,
│                           # Testimonial, Features, Articles,
│                           # StoreInfo, Gallery
├── App.jsx                 # root layout (Outlet)
├── main.jsx                # router setup
└── index.css               # Tailwind theme + global styles
```

To swap any photo, edit the Pexels photo IDs in `src/data/site.js`.
# zema
# zema
