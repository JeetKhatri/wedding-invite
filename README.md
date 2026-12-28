# Wedding Invitation Website

Static site (HTML, CSS, JavaScript). No build step.

## Customize
- All content (Gujarati and English) is in the `CONFIG` block at the top of `script.js`: names, dates, events, venues, family names, tahuko, WhatsApp number. Interface labels are in `UI`.
- Images in `assets/`: `cover.jpg` (cover screen), and the kankotri photos `card-wedding.jpg`, `card-prewedding.jpg`, `card-envelope.jpg`.
- Background music: add `assets/music.mp3` (optional). It starts when the guest taps "Open the invitation"; the ♪ button appears only if the file plays.

## Sharing links
- Personalized greeting: `...?guest=Patel%20Family` shows "સ્નેહી શ્રી Patel Family," on the cover and hero, and pre-fills the RSVP name.
- English first: `...?lang=en`. Guests can switch with the EN / ગુ button at any time.
- A link with a section (e.g. `#venue`) skips the cover.

## Preview locally
Open `index.html` in a browser, or run `npx serve` in this folder.

## Deploy to GitHub Pages
1. Create an empty repo on GitHub (for example `my-wedding`).
2. In this folder run:
   ```
   git init
   git add .
   git commit -m "Wedding invitation"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
3. On GitHub: Settings → Pages → Source: **GitHub Actions**.
4. The site appears at `https://<username>.github.io/<repo>/` after the workflow finishes.
