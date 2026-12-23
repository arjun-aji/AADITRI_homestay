# Aaditri Villa Inn – Varkala

Sister hospitality website for **Sree Adhinath Group LLP**, built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion, Embla Carousel, and Lucide Icons.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## How to Customize Content

All site copy, room tariffs, packages, image paths, contact details, and external links are centralized in **`lib/data.ts`**.

### 1. Contact Details & Main-Site Link
Edit `SITE_CONFIG` in `lib/data.ts`:
- `mainSiteUrl`: Update with the live **Sree Adhinath Group LLP** Travel & Forex website URL (used by the header **"Travel & Forex ↗"** button and footer link).
- `phoneDisplay`, `phoneHref`, `whatsappNumber`: Update phone and WhatsApp enquiry number (used by the booking modal, footer, and floating WhatsApp button).
- `email`, `location`, and `social`: Update email address, Varkala address, and social URLs.

### 2. Rooms & Tariffs
Edit the `ROOMS` array in `lib/data.ts`:
- Add, remove, or reorder room objects (`id`, `name`, `pricePerNight`, `priceFormatted`, `description`, `image`, `highlights`, `amenities`).
- The **Rooms & Stays** carousel (`components/RoomsCarousel.tsx`) and the **Booking Modal** room dropdown (`components/BookingModal.tsx`) update automatically from `ROOMS`.

### 3. Tour Packages
Edit the `PACKAGES` array in `lib/data.ts`:
- Update `title`, `subtitle`, `duration`, or `image` for each package card.

### 4. Images
All imagery lives in `public/images/` and is mapped in `IMAGES` inside `lib/data.ts`:
- `hero-1.jpg`, `hero-2.jpg` — Hero slider images
- `about-1.jpg`, `about-2.jpg` — About section veranda & garden photos
- `room-duplex.jpg` — Duplex room showcase photo
- `pkg-varkala.jpg`, `pkg-daytrip.jpg`, `pkg-sightseeing.jpg`, `pkg-adventure.jpg` — Tour package cards
- `banner-pool.jpg` — Experience the Stay banner background

To swap an image, either replace the matching file in `public/images/` or update its `src` and `alt` inside `IMAGES` in `lib/data.ts`.

---

## Admin CMS (MongoDB Atlas + Cloudflare R2)

Visit **`/admin`** (sign-in at `/admin/login`) to manage:
- **Booking Enquiries** submitted via the website's "Book Your Stay" modal (stored in MongoDB `enquiries` collection with status tracking & one-click WhatsApp reply).
- **Rooms & Tour Packages** (stored in MongoDB `rooms`, `packages`, and `package_items` collections; auto-seeded from `lib/data.ts` on first load).
- **Site Settings & Photography** (stored in MongoDB `settings`, with direct uploads to Cloudflare R2).

### Environment Variables (`.env.local`)
- `MONGODB_URI`, `MONGODB_DB`: MongoDB Atlas connection string and database (`adhinath_homestay`).
- `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`: Credentials and HMAC session secret for `/admin`. Update `ADMIN_PASSWORD` before deploying.
- `R2_ACCOUNT_ID`, `R2_BUCKET_NAME`, `R2_PUBLIC_URL`, `R2_S3_ENDPOINT`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`: Cloudflare R2 S3-compatible object storage credentials (`aaditri` bucket) used by `/api/upload` and the CMS Media Library.
