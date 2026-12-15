# Lakshmi Water Supply — static website

This is a static HTML/CSS/JavaScript website suitable for GitHub Pages and a custom domain.

## Files
- `index.html` — website content and sections
- `styles.css` — responsive styling
- `script.js` — mobile navigation and WhatsApp order form
- `assets/` — locally stored brand artwork and logo

## Preview locally
Open `index.html` in a browser. For a local web server, run:
`python3 -m http.server 8000`
Then visit `http://localhost:8000`.

## Publish free with GitHub Pages
1. Sign in to GitHub and create a new **public** repository, for example `lakshmi-water-supply`.
2. Extract this ZIP on your computer.
3. Upload the contents of the `lakshmi-water-supply-site` folder to the repository root. `index.html` must be at the repository root, not inside another nested folder.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then Save.
7. Wait for GitHub Pages to publish. GitHub will show the temporary `https://YOUR-USERNAME.github.io/REPOSITORY/` address.

## Connect lakshmiwatersupply.com
1. In repository **Settings → Pages → Custom domain**, enter `lakshmiwatersupply.com` and Save.
2. At your domain registrar's DNS page, add these A records for host `@`:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
3. Add a CNAME record for host `www` pointing to `YOUR-USERNAME.github.io` (replace with your actual GitHub username).
4. Remove conflicting old A/AAAA/CNAME records for `@` or `www` if they point to a previous host. Keep any email-related MX/TXT records.
5. Allow DNS time to update. Return to GitHub Pages and enable **Enforce HTTPS** when the option becomes available.
6. Test both `https://lakshmiwatersupply.com` and `https://www.lakshmiwatersupply.com`.

## Important content checks before going live
- Confirm every product size and can type with the manufacturing partner. The website lists 20 L cans as an enquiry item; verify availability.
- Add the manufacturer's legal name, address, FSSAI licence number, BIS/ISI details and other mandatory label information only after checking the actual documents and applicable packaging rules.
- Do not claim a licence or certification unless it is valid for the actual product, manufacturer and business arrangement. The current website avoids displaying unverified licence numbers.
- The product illustrations and hero artwork are visual concepts, not final approved package labels. Have the manufacturer and a packaging/compliance professional approve the actual label before printing.
- The order form opens WhatsApp; it does not store orders or accept online payments.
- YouTube, Instagram and Facebook links are placeholders. Replace `href="#"` in `index.html` with your official profile URLs when ready.
- The review section invites genuine feedback through WhatsApp; it does not publish fabricated testimonials.
- The contact email/address and phone numbers are based on the details supplied. Confirm them before launch.

## Update content later
Edit `index.html` for wording and links, `styles.css` for design, and `script.js` for form behaviour. Re-upload the changed files to the same GitHub repository.
