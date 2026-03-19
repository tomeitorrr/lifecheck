# tomasgalarza.com

Personal site — Vite + React, deployed on Vercel.

## Quick start

```bash
npm install
npm run dev
```

## Deploy to Vercel

### Option A: Via GitHub (recommended)

1. Create a new repo on GitHub:
   ```bash
   git init
   git add .
   git commit -m "initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/tomas-site.git
   git push -u origin main
   ```

2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the GitHub repo
4. Vercel auto-detects Vite — click **Deploy**
5. Add your custom domain in Project Settings → Domains

### Option B: Via Vercel CLI

```bash
npm i -g vercel
vercel
```

## Custom domain

In Vercel dashboard:
1. Go to your project → Settings → Domains
2. Add `tomasgalarza.com` (or whatever domain you choose)
3. Update your domain's DNS:
   - Type: `CNAME`
   - Name: `@`
   - Value: `cname.vercel-dns.com`

## Structure

```
├── public/
│   └── images/
│       ├── hero.jpeg          # Portrait (suit, event)
│       ├── hongkong.jpeg      # HK skyline photo
│       └── tapago-card.jpeg   # Tapago Mastercard selfie
├── src/
│   ├── App.jsx                # Main component
│   ├── styles.css             # All styles
│   └── main.jsx               # Entry point
├── index.html
├── package.json
└── vite.config.js
```

## Customization

- **Images**: Replace files in `public/images/` — filenames must match
- **Content**: Edit data arrays at the top of `src/App.jsx`
- **Colors**: CSS variables in `:root` in `src/styles.css`
- **Fonts**: Google Fonts import in `src/styles.css`
