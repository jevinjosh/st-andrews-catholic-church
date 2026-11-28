# St. Andrew's Catholic Church, Choolai, Chennai
### Official Parish Website (React + Vite)

A modern, reverent, and premium website for **St. Andrew's Catholic Church, Choolai, Chennai** (Archdiocese of Madras-Mylapore, Established in 1830).

---

## 🏛️ Website Features

1. **Faith & Heritage Design System**:
   - Curated palette: Primary Burgundy (`#7A1E2C`), Dark Burgundy (`#5A1520`), Gold (`#C8A951`), Cream (`#FFF8EE`), and Navy (`#17324D`).
   - Elegant typography pairing **Cormorant Garamond** (headings) with **Inter** (body & UI).
   - Micro-interactions, soft parallax, card lifts, and sticky header with scroll shrink.

2. **Full Two-Way Bilingual Support (`EN | தமிழ்`)**:
   - English ↔ Tamil seamless toggle with `localStorage` persistence.
   - Authoritative Tamil translations for all history, prayers, clergy blessings, and 24 Anbiyams.

3. **Complete 24 Anbiyams with Street Coverage & Maps**:
   - Real-time instant search across all 24 Anbiyams, street names, and patrons.
   - Text highlight matching search queries.
   - Smooth expanding accordion.
   - Dynamic Google Maps search button for every street (`Choolai, Chennai`).

4. **Liturgical & Mass Schedule**:
   - Daily Masses (6:30 AM alternating Tamil/English).
   - Saturday Anticipated Mass (6:30 PM).
   - Sunday Masses (5:30 AM Tamil, 7:15 AM Tamil, 9:00 AM English, 5:30 PM English).
   - Eucharistic Adoration (Fridays in Tamil, 1st Wednesdays in English, 1st Friday Special).
   - St. Andrew's Special Car Procession (every month 30th at 6:30 PM).

5. **Clergy, History & Leadership**:
   - Welcome messages from Parish Priest **Rev. Fr. Francis Xavier** & Asst. Parish Priest **Rev. Fr. Johnson, SDM**.
   - Foundation timeline (1830 by Rev. Fr. Felix, Mother Parish of Chennai, Msgr. D. Raju landmark).
   - Parish Pastoral Council hierarchy and dedicated Ministries/Groups.

6. **Institutions & News**:
   - **St. Andrew's Higher Secondary School, Choolai** (Estd. 1995).
   - News & Events with Feast of St. Andrew (Nov 27–29) and interactive "Read More" modal.

7. **Gallery & Lightbox**:
   - Categorized by **Interiors**, **Exteriors**, and **Events**.
   - Full-screen lightbox with Next, Previous, and Keyboard Navigation (`Escape`, `ArrowLeft`, `ArrowRight`).

8. **Sacred Prayers**:
   - Official Prayer to St. Andrew the Apostle in English and Tamil.

9. **Contact & Prayer Petitions**:
   - Exact church address: `123, Kalathiappa St, Choolai, Chennai, Tamil Nadu 600007, India`.
   - Direct phone (`044 6567281`) and email (`st.andrewscatholicchruch2026@gmail.com`).
   - Interactive Google Map embed + directions link.
   - Frontend-ready prayer intention and mass service request form.

---

## 🚀 Running Locally

When you open this project folder in VS Code, the **Start St. Andrew's website** task starts the Vite development server and opens the site in your browser automatically. If VS Code asks whether to allow automatic tasks, choose **Allow**. The URL is normally `http://localhost:5173/`.

Opening only `index.html` does not start the project; open the project folder as a VS Code workspace.

```bash
# 1. Install dependencies
npm.cmd install

# 2. Run Vite dev server
npm.cmd run dev
```

Visit: `http://localhost:5173/`

---

## 📦 Building for Production

```bash
# Build optimized static distribution
npm run build

# Preview build locally
npm run preview
```

The compiled static assets will be in the `dist/` directory, ready to deploy to any static hosting provider (Vercel, Netlify, GitHub Pages, Firebase Hosting, Cloudflare Pages, or traditional Apache/Nginx web servers).

---

## 📂 Asset Replacement Guide

To replace placeholders with your actual media:

- **Hero Background**: Place `hero-bg.jpg` in `public/assets/images/`
- **Priests' Portraits**:
  - `public/assets/images/clergy/parish-priest.jpg`
  - `public/assets/images/clergy/asst-parish-priest.jpg`
- **School Photo**: `public/assets/images/institutions/school.jpg`
- **Gallery Images**:
  - `public/assets/images/gallery/interior-1.jpg`, `interior-2.jpg`, etc.
  - `public/assets/images/gallery/exterior-1.jpg`, `exterior-2.jpg`, etc.
  - `public/assets/images/gallery/event-1.jpg`, `event-2.jpg`, etc.
- **Social Links**: Update `SOCIAL_LINKS` in `src/data/config.js`.
