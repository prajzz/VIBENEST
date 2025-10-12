# SEO & Meta Tags Recommendations

## HTML Head Section

Add these meta tags to your `index.html` file for optimal SEO:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <!-- Primary Meta Tags -->
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>MindfulYouth - Mental Health Wellness Platform for Youth</title>
  <meta name="title" content="MindfulYouth - Mental Health Wellness Platform for Youth" />
  <meta name="description" content="A comprehensive mental health wellness platform for youth aged 15-25. Access meditation tools, mood tracking, community support, and mental health resources." />
  <meta name="keywords" content="mental health, wellness, youth support, meditation, mood tracking, mental health resources, teen mental health, young adult wellness" />
  <meta name="author" content="MindfulYouth Team" />
  <meta name="robots" content="index, follow" />

  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://mindfulyouth.com/" />
  <meta property="og:title" content="MindfulYouth - Mental Health Wellness Platform for Youth" />
  <meta property="og:description" content="A comprehensive mental health wellness platform for youth aged 15-25. Access meditation tools, mood tracking, community support, and mental health resources." />
  <meta property="og:image" content="https://mindfulyouth.com/og-image.jpg" />
  <meta property="og:site_name" content="MindfulYouth" />

  <!-- Twitter -->
  <meta property="twitter:card" content="summary_large_image" />
  <meta property="twitter:url" content="https://mindfulyouth.com/" />
  <meta property="twitter:title" content="MindfulYouth - Mental Health Wellness Platform for Youth" />
  <meta property="twitter:description" content="A comprehensive mental health wellness platform for youth aged 15-25. Access meditation tools, mood tracking, community support, and mental health resources." />
  <meta property="twitter:image" content="https://mindfulyouth.com/twitter-image.jpg" />

  <!-- Favicon -->
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
  <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
  <link rel="manifest" href="/site.webmanifest" />

  <!-- Theme Color -->
  <meta name="theme-color" content="#4a90a4" media="(prefers-color-scheme: light)" />
  <meta name="theme-color" content="#0a0f1a" media="(prefers-color-scheme: dark)" />

  <!-- Canonical URL -->
  <link rel="canonical" href="https://mindfulyouth.com/" />

  <!-- Preconnect for Performance -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
</head>
<body>
  <div id="root"></div>
</body>
</html>
```

---

## Structured Data (JSON-LD)

Add this script to your HTML for rich search results:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "MindfulYouth",
  "description": "A comprehensive mental health wellness platform for youth aged 15-25",
  "applicationCategory": "HealthApplication",
  "operatingSystem": "Any",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "1250"
  },
  "audience": {
    "@type": "PeopleAudience",
    "suggestedMinAge": "15",
    "suggestedMaxAge": "25"
  },
  "featureList": [
    "Mood Tracking",
    "Meditation Tools",
    "Community Support",
    "Resource Library",
    "Habit Management",
    "24/7 Crisis Support"
  ]
}
</script>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "MindfulYouth",
  "url": "https://mindfulyouth.com",
  "logo": "https://mindfulyouth.com/logo.png",
  "sameAs": [
    "https://twitter.com/mindfulyouth",
    "https://facebook.com/mindfulyouth",
    "https://instagram.com/mindfulyouth"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "Customer Support",
    "email": "support@mindfulyouth.com"
  }
}
</script>
```

---

## robots.txt

Create a `robots.txt` file in your public directory:

```
User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/

Sitemap: https://mindfulyouth.com/sitemap.xml
```

---

## sitemap.xml

Create a `sitemap.xml` file in your public directory:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://mindfulyouth.com/</loc>
    <lastmod>2025-10-11</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://mindfulyouth.com/resources</loc>
    <lastmod>2025-10-11</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://mindfulyouth.com/help</loc>
    <lastmod>2025-10-11</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
```

---

## Content Security Policy (CSP)

Add these headers to your server configuration or meta tag:

```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline' https://trusted-cdn.com;
               style-src 'self' 'unsafe-inline';
               img-src 'self' data: https:;
               font-src 'self' data:;
               connect-src 'self' https://api.mindfulyouth.com;" />
```

---

## Performance Headers

Recommended HTTP headers for production:

```
# Security Headers
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin

# Cache Control
Cache-Control: public, max-age=31536000, immutable
```

---

## Social Media Image Recommendations

### Open Graph Image
- **Size**: 1200 x 630 pixels
- **Format**: JPG or PNG
- **File size**: < 300 KB
- **Content**: Platform logo + tagline

### Twitter Card Image
- **Size**: 1200 x 675 pixels
- **Format**: JPG or PNG
- **File size**: < 1 MB
- **Aspect ratio**: 16:9

### Favicon
- **Sizes needed**:
  - 16x16 (browser tab)
  - 32x32 (browser tab)
  - 180x180 (Apple touch icon)
  - 192x192 (Android)
  - 512x512 (Android)
- **Format**: PNG or ICO
- **Design**: Simple, recognizable at small sizes

---

## Web App Manifest (site.webmanifest)

Create this for PWA support:

```json
{
  "name": "MindfulYouth - Mental Health Wellness Platform",
  "short_name": "MindfulYouth",
  "description": "A comprehensive mental health wellness platform for youth",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#f8fcff",
  "theme_color": "#4a90a4",
  "orientation": "portrait-primary",
  "icons": [
    {
      "src": "/icons/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icons/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    }
  ],
  "categories": ["health", "lifestyle", "wellness"],
  "screenshots": [
    {
      "src": "/screenshots/home.png",
      "sizes": "1280x720",
      "type": "image/png"
    }
  ]
}
```

---

## Accessibility Statement

Add an accessibility statement page at `/accessibility`:

```markdown
# Accessibility Statement

MindfulYouth is committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and applying the relevant accessibility standards.

## Conformance Status

We aim to conform to WCAG 2.1 Level AA standards.

## Features

- Keyboard navigation support
- Screen reader compatibility
- Color contrast compliance
- Alternative text for images
- Clear focus indicators
- Resizable text
- Dark mode support

## Feedback

We welcome your feedback on the accessibility of MindfulYouth. Please contact us at accessibility@mindfulyouth.com
```

---

## Privacy Policy Essentials

Key sections to include:

1. **Information We Collect**
   - Personal information (email, name)
   - Usage data (mood logs, activity)
   - Technical data (IP, browser)

2. **How We Use Information**
   - Provide services
   - Improve platform
   - Send notifications

3. **Data Security**
   - Encryption methods
   - Access controls
   - Regular audits

4. **User Rights**
   - Access your data
   - Delete your account
   - Export your data
   - Opt-out of communications

5. **Third-Party Services**
   - Analytics providers
   - Hosting services
   - Payment processors

---

## Analytics Setup

### Google Analytics 4

```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX', {
    'anonymize_ip': true,
    'cookie_flags': 'SameSite=None;Secure'
  });
</script>
```

### Privacy-Focused Alternative (Plausible)

```html
<script defer data-domain="mindfulyouth.com" src="https://plausible.io/js/script.js"></script>
```

---

## Performance Optimization

### Image Optimization
```html
<!-- Use modern formats -->
<picture>
  <source srcset="image.webp" type="image/webp">
  <source srcset="image.jpg" type="image/jpeg">
  <img src="image.jpg" alt="Description" loading="lazy">
</picture>
```

### Lazy Loading
```html
<img src="image.jpg" loading="lazy" alt="Description">
<iframe src="video.html" loading="lazy"></iframe>
```

### Preload Critical Assets
```html
<link rel="preload" href="/fonts/main.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/css/critical.css" as="style">
```

---

## Email Configuration

For transactional emails (password reset, notifications):

### SendGrid Setup
```javascript
// Example configuration
const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const msg = {
  to: 'user@example.com',
  from: 'noreply@mindfulyouth.com',
  subject: 'Welcome to MindfulYouth',
  text: 'Welcome message',
  html: '<strong>Welcome message</strong>',
};
```

---

## Error Tracking

### Sentry Setup
```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  integrations: [
    new Sentry.BrowserTracing(),
    new Sentry.Replay()
  ],
  tracesSampleRate: 1.0,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
});
```

---

## Deployment Checklist

Before going live:

- [ ] All meta tags configured
- [ ] Structured data added
- [ ] robots.txt created
- [ ] sitemap.xml generated
- [ ] Social media images created
- [ ] Favicon set added
- [ ] Web manifest configured
- [ ] Analytics installed
- [ ] Error tracking set up
- [ ] HTTPS enabled
- [ ] CSP headers configured
- [ ] Privacy policy published
- [ ] Terms of service published
- [ ] Accessibility statement added
- [ ] Contact page created
- [ ] 404 page designed

---

**Note**: Replace all placeholder URLs, emails, and IDs with your actual production values.
