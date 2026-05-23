# Google AdSense Approval Checklist

To ensure your site is approved for Google AdSense, follow this comprehensive checklist before applying.

### 1. Mandatory Legal Pages
- [ ] **Privacy Policy:** Must include mentions of Google AdSense and Cookies.
- [ ] **Terms of Service:** Clearly defined user agreements.
- [ ] **Disclaimer:** Crucial for financial/business tools to protect against liability.
- [ ] **Contact Us:** Must have a real email address and physical location (Surat, Gujarat).
- [ ] **About Us:** Professional story and team introduction.

### 2. High-Quality Content
- [ ] **Tools functionality:** Ensure all 20+ tools work perfectly without errors.
- [ ] **Unique Content:** Have at least 15-20 original blog posts (300-500 words each).
- [ ] **No Copy-Paste:** Ensure text isn't scraped from other sites.
- [ ] **Valuable Utility:** The tools must solve actual problems for users.

### 3. Technical Requirements
- [ ] **Custom Domain:** Use a `.com`, `.in`, or `.corp` domain (not a subdomain like `.vercel.app`).
- [ ] **SSL (HTTPS):** Site must be secure.
- [ ] **Mobile-Friendly:** Test using Google's Mobile-Friendly Test.
- [ ] **Page Speed:** Ensure Lighthouse score is 70+ for performance.
- [ ] **Sitemap:** Ensure `sitemap.xml` is present and submitted to Search Console.
- [ ] **robots.txt:** Ensure search engines are not blocked.
- [ ] **ads.txt:** Upload the `public/ads.txt` file with your publisher ID.

### 4. User Experience (UX)
- [ ] **Navigation:** Header and Footer must have working links to all major categories.
- [ ] **No Broken Links:** Verify every button and link.
- [ ] **Readability:** Clear typography (Inter/Space Grotesk) and high contrast.
- [ ] **No Popups:** Avoid aggressive popups (except for cookie consent if needed).

### 5. Final Step
Once everything is checked, log in to [Google AdSense](https://adsense.google.com/), add your site, and paste the verification code into `app/layout.tsx` (using Next.js `Script` component with `strategy="afterInteractive"`).

**Good luck!**
