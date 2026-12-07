# Med Talk with Evia

Website for the Med Talk with Evia channel. Plain HTML/CSS/JS — no build step.

- `index.html` – page content and tabs (Home, About, MedTalk, Our Goal, Project, Contact Us)
- `style.css` – black & white theme
- `script.js` – tab switching and form submission
- `images/logo.png` – channel logo

## Contact form
The form is delivered by email through [FormSubmit](https://formsubmit.co).
The **first** time someone submits it, FormSubmit sends an activation email to the
inbox address — click the link in it once, and every later submission arrives normally.

## Publishing
Hosted on GitHub Pages (Settings → Pages → deploy from `main`, root folder) at
https://eviamedtalk.org. The `CNAME` file tells GitHub Pages to serve the site on that domain.

DNS records at the domain registrar:

| Type  | Name | Value |
|-------|------|-------|
| A     | @    | 185.199.108.153 |
| A     | @    | 185.199.109.153 |
| A     | @    | 185.199.110.153 |
| A     | @    | 185.199.111.153 |
| CNAME | www  | eviakwan.github.io |
