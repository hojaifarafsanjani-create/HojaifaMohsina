# Hojaifa & Mohsina Wedding Reception Invitation

A single-page, mobile-first wedding reception invitation with a tactile interactive envelope, formal invitation card, countdown, venue details, RSVP links, and background music.

## Project files

- `index.html` - page structure and invitation content
- `styles.css` - visual design, envelope animation, responsive layout, and print-safe matte textures
- `script.js` - opening interaction, countdown, music, guest personalisation, and RSVP storage
- `reception.ics` - downloadable calendar invitation
- `Candlelit Rose Garden Wedding Dance.png` - supplied couple photograph and hero image
- `texture1.jpg` - supplied ivory botanical paper texture
- `texture.png` - supplied decorative texture
- `Ed_Sheeran – Perfect ( Lyrics ).mp3` - supplied reception music

## Editing content

Names, relationship text, date, venue, and phone number are in `index.html` and `script.js`.

- Couple names: update `index.html` and the WhatsApp messages in `script.js`.
- Date: update `index.html`, `script.js`, `reception.ics`, and Google Calendar links.
- Time: the event is 1:00 PM Asia/Dhaka. The JavaScript countdown uses `2027-01-29T13:00:00+06:00`.
- Venue: update the address and map query in `index.html`.
- Phone: the public number is `01790005324`; update both `tel:` and WhatsApp values in `index.html` and `script.js`.

## Replacing photographs and music

Keep replacement files in the project root and update the matching `src` or `href` values:

- Hero photograph: replace `Candlelit Rose Garden Wedding Dance.png` or change it in `index.html`.
- Music: replace `Ed_Sheeran – Perfect ( Lyrics ).mp3` or update the `<audio src>` value in `index.html`.

Keep filenames URL-safe, or percent-encode spaces and Unicode characters if the original names must remain.

## Colours and typography

The main palette is defined as CSS variables near the top of `styles.css`. Primary fonts are loaded from Google Fonts:

- Cormorant Garamond
- Pinyon Script
- Jost

For a completely static setup, move the font files into the project and replace the Google Fonts stylesheet and `@import` with local `@font-face` rules.

## Guest-specific links

Append a guest name to the URL:

```text
https://your-username.github.io/your-repository/?guest=Samira
```

Names are trimmed, safely cleaned, limited to 50 characters, and URL-encoded before use in WhatsApp messages. Missing or malformed names use the generic greeting.

## Publishing with GitHub Pages

1. Create a GitHub repository and upload all project files without renaming the assets.
2. Open **Settings > Pages** in the repository.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the main branch and the `/ (root)` folder, then save.
5. Wait for GitHub Pages to publish, then open the generated URL.

No backend or build step is required. The page works directly as static HTML, CSS, and JavaScript.
