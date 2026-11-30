# Castle Creative Solutions — Website

**SAVE TIME. CUT COSTS. MAKE PROFIT.**
*Founded on Christ. Built with Purpose.* (Psalm 47:7)

This is a static, single-page website built with HTML5, CSS3, Bootstrap 5.3.3, Bootstrap Icons, vanilla JavaScript, Google Fonts and Formspree. There is no build step, no Node.js and no database. Upload the files to any static host and it works.

---

## 1. File structure

```
index.html                  The whole website (all 12 sections)
css/styles.css              Brand styles (colors, fonts, layout, animation)
js/script.js                Navbar, animations, service preselect, contact form
assets/images/
  logo-light.svg            Horizontal logo for dark backgrounds (navbar, footer)
  logo-dark.svg             Stacked logo for light backgrounds (spare, for future use)
  castle-icon.svg           The cyan castle rook on its own
  portfolio/                Put project screenshots here
assets/fonts/
  garet-bold.woff2          ← YOU PROVIDE (licensed font, see below)
favicon.svg                 Browser tab icon (cyan rook on deep blue)
robots.txt                  Search engine instructions
README.md                   This file
Media Deck.pdf              Your original brand deck (not used by the site, safe to keep or remove)
```

> **Where the logos came from:** the three logo SVGs were taken directly from the vector artwork in `Media Deck.pdf`, using the exact rook outline and the Garet / Montserrat / Prompt letterforms from your deck. They are not redrawn. If you have official master logo files from your designer, you can drop them in with the same filenames.

---

## 2. Assets you need to provide or replace

| Item | Where | Status |
|---|---|---|
| **Garet Bold web font** | `assets/fonts/garet-bold.woff2` | **Needed.** Until added, headings use Montserrat ExtraBold automatically. |
| Chop It Up screenshot | `assets/images/portfolio/chop-it-up.webp` | Placeholder showing |
| Chop It Up Team Portal screenshot | `assets/images/portfolio/chop-it-up-portal.webp` | Placeholder showing |
| Wedding website screenshot | `assets/images/portfolio/wedding-website.webp` | Placeholder showing |
| Social sharing image (1200×630) | `assets/images/social-share.jpg` | Needed before launch (see section 5) |
| Formspree form ID | `index.html` (search for `YOUR_FORM_ID`) | **Needed.** The form will not send without it |
| Social media URLs | `index.html` footer (search for `SOCIAL MEDIA`) | Optional. Icons stay hidden until filled in |
| Final domain | `index.html` `<head>` + `robots.txt` | Needed before launch |

### Adding the Garet Bold font
1. Garet is a commercial font. Use the web license from wherever you bought it (for example Type Forward / the font vendor).
2. If you only have `.otf` or `.ttf`, convert it to `.woff2` with a converter your license allows (for example the Font Squirrel Webfont Generator).
3. Name it exactly `garet-bold.woff2` and place it in `assets/fonts/`.
4. Refresh the site. Headlines should now match your brand deck exactly.

---

## 3. Formspree setup (contact form)

The form sends with JavaScript (no page reload) and falls back to a normal form post if JavaScript is off. **Until you add your form ID, the form shows a "Form not configured" error and sends nothing.**

### Create the form
1. Go to [formspree.io](https://formspree.io) and create a free account.
2. Verify your account email address (check your inbox for Formspree's verification email).
3. Click **+ New Form**, name it `Castle Website Inquiries`, and choose the email address that should receive inquiries.
4. Copy the form endpoint. It looks like `https://formspree.io/f/abcdwxyz`. The part after `/f/` is your **form ID**.

### Connect it to the website
1. Open `index.html` and search for `YOUR_FORM_ID`.
2. Replace it so the line reads:
   ```html
   <form id="contactForm" class="contact-form" action="https://formspree.io/f/abcdwxyz" method="POST">
   ```
3. Save and upload the updated `index.html`.

### Test it
1. Open the live site (or a local preview, see section 6) and fill out the form with test details.
2. You should see the success message: *"Thank you for reaching out to Castle Creative Solutions!..."*
3. **The very first submission** may ask you to confirm the form in your Formspree dashboard or by email. Do that, then submit again.
4. Check the notification email. Every field (name, business_name, email, phone, website, industry, service, message, contact_method, consent) should be listed.
5. Test an error: turn off Wi-Fi and submit. You should see an error message, and everything you typed should still be in the form.

### Good to know
- Uses only free Formspree features. The hidden `_gotcha` field is Formspree's free honeypot spam filter, and `_subject` sets the email subject line.
- Formspree's free plan has a monthly submission limit. If you hit it, visitors see a "too many submissions" message. Check your plan in the Formspree dashboard.
- No passwords or secret keys are stored in the website.

---

## 4. Privacy wording — please review

The privacy notice under the form and the **Privacy Information** popup (footer link) explain that inquiry information is used only to respond and is processed by Formspree, Google Fonts and jsDelivr. **Please review this wording before publishing** and adjust it to match how you actually handle inquiries. It is a plain-language notice, not legal advice. If you later add analytics, cookies or advertising, update it.

The ESV copyright notice in the footer is the attribution Crossway requires when quoting the ESV on a website. Keep it as long as an ESV verse appears on the site.

---

## 5. Before you publish (SEO & sharing)

Open `index.html` and look at the top of the `<head>` section:

1. **Canonical URL:** uncomment the `<link rel="canonical" ...>` line and put in your real domain, e.g. `https://www.castlecreativesolutions.com/`.
2. **Social sharing:** uncomment the `og:url`, `og:image` and `og:image:alt` lines. Use **full** URLs (starting with `https://`). Create a 1200×630 image (logo + slogan on deep blue works well) and save it as `assets/images/social-share.jpg`.
3. **Structured data:** in the `application/ld+json` block, add only verified information, for example:
   ```json
   "url": "https://www.YOUR-DOMAIN.com/",
   "logo": "https://www.YOUR-DOMAIN.com/assets/images/castle-icon.svg",
   "sameAs": ["https://www.instagram.com/yourhandle"]
   ```
   Do not add an address, phone, hours or ratings unless they are real and public.
4. **robots.txt:** if you create a sitemap, uncomment the `Sitemap:` line with your domain.
5. **Social icons:** in the footer, paste real profile URLs into the empty `href=""` of Instagram / Facebook / LinkedIn. Icons with an empty link stay hidden automatically.

---

## 6. Previewing locally

Double-clicking `index.html` works for a quick look, but some browsers block images in that mode. For a proper preview, open Terminal in this folder and run:

```bash
python3 -m http.server 8765
```

Then visit `http://localhost:8765` in your browser. Press `Ctrl + C` in Terminal to stop.

---

## 7. Deploying (pick one)

All of these have free tiers and work with a plain folder of files.

**Netlify (easiest):** go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag the whole project folder onto the page. Then connect your domain under *Domain management*.

**Cloudflare Pages:** create a project, choose *Direct Upload*, upload the folder. No build command and no framework preset needed.

**GitHub Pages:** put the files in a GitHub repository, then *Settings → Pages → Deploy from branch → main / root*.

After deploying: connect your custom domain, make sure HTTPS is on, then complete section 5 and run the checklist in section 10.

---

## 8. Adding a new portfolio project

1. Save a screenshot as `.webp` (about 1200×800, under ~200 KB) in `assets/images/portfolio/`. Remove anything private: employee names, wedding names/dates/addresses, logins.
2. In `index.html`, find the **6. FEATURED WORK** section. Copy one whole block that starts with `<div class="col-md-6 col-lg-4 reveal">` and ends with its matching `</div>`.
3. Paste it just above the comment `<!-- ADD NEW PROJECTS ABOVE THIS LINE -->`.
4. Update the category, title, description and tags.
5. To show the screenshot, delete the `<div class="preview-placeholder" ...> ... </div>` and use:
   ```html
   <img src="assets/images/portfolio/your-project.webp" alt="Short description of what the screenshot shows" width="1200" height="800" loading="lazy">
   ```
The grid adjusts automatically (3 per row on desktop, 2 on tablet, 1 on phones). Only describe features as completed when they really are.

---

## 9. Common edits

- **Colors / fonts:** `css/styles.css`, section *02. BRAND VARIABLES*.
- **Text:** edit directly in `index.html`. Every section starts with a labeled comment like `<!-- 4. OUR SOLUTIONS -->`.
- **Service dropdown preselect:** links with `data-service="..."` select the matching option in the contact form. The value must exactly match an `<option>` in the "What Can We Help You With?" dropdown.
- **Scripture:** in section *9. OUR CHRISTIAN FOUNDATION*. The site uses the ESV, with attribution in the footer.

---

## 10. Pre-launch checklist

**Content & brand**
- [ ] Garet Bold font file added and headlines look like the brand deck
- [ ] Real project screenshots added (or placeholders are acceptable for now)
- [ ] No pricing, fake reviews, invented stats or invented contact details anywhere
- [ ] Copy proofread, especially names and scripture

**Contact form**
- [ ] `YOUR_FORM_ID` replaced, test submission received by email
- [ ] All fields show up in the notification email
- [ ] Error message appears when offline, and entered data is kept
- [ ] Service links ("Let's Explore Your Solution", footer links) preselect the right service

**SEO & sharing**
- [ ] Canonical URL, `og:url` and `og:image` set with the final domain
- [ ] Shared link previews correctly (test with the Facebook Sharing Debugger or LinkedIn Post Inspector)
- [ ] Structured data checked at [validator.schema.org](https://validator.schema.org)
- [ ] Privacy wording reviewed (section 4)

**Devices & accessibility**
- [ ] Checked on an iPhone, an Android phone, a tablet and a desktop
- [ ] Mobile menu opens, closes when a link is tapped, and lands on the right section
- [ ] Whole page usable with keyboard only (Tab / Shift+Tab / Enter), with visible focus
- [ ] "Skip to main content" appears on the first Tab press
- [ ] Lighthouse (Chrome DevTools) scores checked for Performance, Accessibility, Best Practices and SEO
- [ ] No horizontal scrolling at any screen size

**Hosting**
- [ ] HTTPS active on the custom domain
- [ ] `www` and non-`www` both reach the site
- [ ] Social icon links added (optional) and open the correct profiles
