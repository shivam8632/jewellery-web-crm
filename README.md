# Luxe Jewels - Jewellery E-Commerce Website

A production-ready frontend-only jewellery e-commerce website with admin panel, built with Next.js 16 and Shadcn UI.

## Features

### Public Website

- **Homepage** - Hero banner, featured products, live metal rate ticker, categories, trending collections
- **Live Metal Rates** - 24K/22K Gold, Silver, Platinum, Diamond rates with auto-refresh
- **Products** - Browse by category (Gold, Silver, Diamond, Platinum, Gemstone)
- **Product Detail** - Full specs, price breakdown, add to cart, buy now
- **Shopping Cart** - Add/remove items, quantity control, dynamic recalculation
- **Checkout** - Customer form, order summary, place order (saved to localStorage)

### Admin Panel

- **Authentication** - Login at `/admin/login` (demo: admin@luxejewels.com / admin123)
- **Product Management** - Add, edit, delete products; set making charges, stone cost
- **Order Management** - View orders, update status (Pending → Confirmed → Shipped → Delivered)
- **Metal Rate Management** - Toggle between live API rates or manual override
- **Banner Management** - Update homepage banners and featured products

### Pricing Logic

```
Final Price = (Metal Rate × Weight) + Making Charges + Stone Cost + GST (3%)
```

All calculations update dynamically based on live metal rates.

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Shadcn UI** (Radix primitives)
- **MetalpriceAPI** for live gold/silver/platinum rates

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Live Metal Rates (Optional)

For real-time metal rates, add your MetalpriceAPI key to `.env.local`:

```
NEXT_PUBLIC_METAL_PRICE_API_KEY=your_api_key_here
```

Get a free key at [metalpriceapi.com](https://metalpriceapi.com). Without it, fallback rates are used.

## Project Structure

```
src/
├── app/
│   ├── (public)/          # Customer-facing pages
│   │   ├── page.tsx       # Homepage
│   │   ├── products/
│   │   ├── cart/
│   │   ├── checkout/
│   │   └── rates/
│   ├── admin/             # Admin panel
│   └── api/metal-rates/   # Metal rates API route
├── components/
├── context/
├── lib/
└── types/
```

## Data Storage

All data is stored in **localStorage** (frontend-only):

- Products, Orders, Banners
- Admin settings (metal rate mode, manual rates)
- Cart, Admin auth

## Build

```bash
npm run build
npm start
```
