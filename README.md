# NOMAD NOIR — Travel Blog Website

A high-fashion travel blogger website. Ready to deploy to GitHub Pages.

## Files
- `index.html` — Homepage
- `journal.html` — Blog posts listing
- `style.html` — Style diaries & fashion edits
- `about.html` — About page
- `contact.html` — Work With Me / contact form
- `style.css` — All styles
- `main.js` — Interactions, animations, form handling

## Deploy to GitHub Pages

1. Create a new GitHub repo named `yourusername.github.io`
2. Upload all files to the root of the repo
3. Go to **Settings → Pages → Source → Deploy from branch → main**
4. Your site will be live at `https://yourusername.github.io`

## Customise

### Replace placeholder images
Every `<div class="image-placeholder ...">` is a stand-in for a real photo. Replace with:
```html
<img src="your-photo.jpg" alt="Description" style="width:100%;height:520px;object-fit:cover;" />
```

### Change the brand name
Search and replace `NOMAD NOIR` across all HTML files.

### Connect the contact form
Sign up at [Formspree](https://formspree.io), get your form ID, then change the contact form tag in `contact.html`:
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

### Connect the newsletter
Use [Mailchimp](https://mailchimp.com) or [ConvertKit](https://convertkit.com) and replace the newsletter `<form>` action in `index.html`.

### Add Google Analytics
Paste your GA4 script before `</head>` in each HTML file.

### Change colours
Edit the CSS variables at the top of `style.css`:
```css
:root {
  --gold: #c5a55a;  /* accent colour */
  ...
}
```
