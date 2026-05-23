# Deployment Guide: Om Shree Sales Corporation

Follow these steps to deploy the application to a production environment (Vercel or Netlify is recommended).

## 1. Prerequisites
- A GitHub account.
- A Vercel or Netlify account.
- Google Gemini API Key (get it from [aistudio.google.com](https://aistudio.google.com)).

## 2. Environment Variables
Add the following variables to your deployment platform:

```env
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
```

## 3. GitHub Connection
1. Push your code to a private or public GitHub repository.
2. For Vercel, click "Add New" -> "Project" and import your repository.
3. For Netlify, click "Add a new site" -> "Import an existing project".

## 4. Configuration (Vercel/Netlify)
- **Framework Preset:** Next.js
- **Root Directory:** `./`
- **Build Command:** `npm run build`
- **Output Directory:** `.next`

## 5. Domain Setup
1. Once deployed, go to the project "Settings" -> "Domains".
2. Add your custom domain (e.g., `omshree.corp`).
3. Update your DNS records (A and CNAME) as provided by Vercel.

## 6. Post-Deployment Checklist
- [ ] **Google Search Console:** Submit your sitemap (`/sitemap.xml`).
- [ ] **Google Analytics:** Add your G-Tag in `app/layout.tsx`.
- [ ] **Google AdSense:** Follow the `ADSENSE_CHECKLIST.md` to prepare for approval.
- [ ] **PWA Audit:** Run Lighthouse to ensure the PWA manifest is correctly detected.

## 7. Local Development
To run this project locally for further development:

```bash
# Install dependencies
npm install

# Run the dev server
npm run dev
```

The application will be available at `http://localhost:3000`.
