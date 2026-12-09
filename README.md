# Tattoosh static website

Plain HTML/CSS/JS. You don't need to install or build anything: upload this folder as it is to any static host.

## Pages
| File | Page |
|---|---|
| index.html | Home |
| gallery.html | Photo gallery (filters + full-screen viewer) |
| events.html | Book Us: event types, why Tattoosh, FAQ, enquiry form |
| about.html | Our Story: timeline and a short history of tattoos |
| join-us.html | Join the Crew, with application form |
| contact.html | Contact |
| thanks.html | Shown after a form is sent |
| 404.html | "Page not found" |

## Adding gallery photos
1. Resize the photo to about 1400px wide. In Preview on a Mac: Tools → Adjust Size.
2. Put it in `images/gallery/`. Use a simple file name with no spaces, e.g. `latitude-2027-face-paint.jpg`.
3. Open `assets/js/gallery-data.js` in any text editor and copy one line, then change the file name, the description and the tags. The file has full instructions at the top.
4. Add `feature: true` to a photo to show it in the 4-photo strip on the home page.

## Changing text
Open the `.html` file in a text editor (VS Code, BBEdit or TextEdit in plain-text mode) and edit the words between the tags. The menu and footer are repeated in every page, so if you rename a page, update the menu in each file.

Colours and fonts are at the top of `assets/css/style.css`.

## Forms (contact, event enquiry, crew application)
The forms use the free FormSubmit service to email you at **contact@tattoosh.com**. You don't need an account.
- **The first time** someone submits a form on the live site, FormSubmit sends an activation email to that address. Click the link in it once, and from then on every submission arrives as an email.
- To change the email address, search all the .html files for `formsubmit.co/contact@tattoosh.com` and replace it.

## Publishing on Cloudflare Pages
1. Go to the Cloudflare dashboard → Workers & Pages → Create → Pages → **Upload assets**.
2. Name the project (e.g. `tattoosh`) and drag in **the contents of this folder**.
3. Under Custom domains, add `www.tattoosh.com` (and `tattoosh.com`). If your domain's DNS is on Cloudflare, it's set up automatically. Otherwise Cloudflare tells you which records to add at your registrar or Wix.
4. To update the site later, upload the folder again as a new deployment.

`_headers` adds caching and security headers on Cloudflare; other hosts ignore it. Cloudflare also serves clean URLs, so `/about` works as well as `/about.html`.

## Before going live
- Check the email address, the FAQ answers (how long tattoos last, removal) and the timeline years on the About page.
- Previewing locally: double-click `index.html`. Everything works except form submission, which needs the live site.
