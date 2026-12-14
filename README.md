# Fuad Hasan — Monochrome Editorial Portfolio

A responsive, single-page personal portfolio built with plain HTML, CSS and JavaScript. It is ready to deploy on Cloudflare Pages as a static site.

## Preview locally

Open `index.html` in a browser. For a local development server, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to Cloudflare Pages

1. Create a GitHub repository, for example `fuad-portfolio`.
2. Upload `index.html` and `README.md` to the repository root.
3. In Cloudflare Dashboard, open **Workers & Pages → Create → Pages → Connect to Git**.
4. Select the repository.
5. Choose **None** as the framework preset. Leave the build command blank and set the build output directory to `/`.
6. Deploy. Cloudflare will provide a `*.pages.dev` address.

## Before publishing

- Review the wording in the Experience and About sections.
- Replace the sample project descriptions with verified project details, screenshots and repository/demo links.
- Add a public email or LinkedIn URL if you want those contact methods displayed.
- The page currently links to `https://github.com/fuwad7`.

Fonts load from Google Fonts; system fallbacks are included. The site itself has no build dependencies.
