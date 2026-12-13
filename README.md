# Sarath Kumar Srinivasan — Portfolio

A responsive portfolio for GitHub Pages with switchable light and dark themes. Built with HTML, CSS and vanilla JavaScript; no build step or framework is required.

## Files

- `index.html` — page content and metadata
- `styles.css` — layout, visual styling and responsive breakpoints
- `script.js` — accessible mobile navigation and persistent light/dark theme toggle
- `assets/favicon.svg` — browser tab icon

## Publish with GitHub Pages

1. Create a public repository named **`sarathkumar-s.github.io`** (this matches the GitHub username in the profile link).
2. Upload the contents of this folder to the repository root. The `index.html` file must be at the root, not inside another folder.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose the `main` branch and `/ (root)`, then save.
6. Once GitHub Pages finishes deploying, open `https://sarathkumar-s.github.io/`.

For a repository with a different name, the published URL will normally use the project path `https://sarathkumar-s.github.io/REPOSITORY-NAME/`.

## Before publishing

- Check the role dates, company names, achievements and all contact links.
- The phone number and email address in the contact section will be publicly visible. Remove either one from `index.html` if you prefer not to publish it.
- The Clarity RCM entry intentionally uses only the general role description present in the supplied template. Add specific responsibilities or outcomes when you are ready.
- The “Selected impact” cards summarize accomplishments already included in the supplied career history; they are not presented as independent personal projects.

## Appearance

The site opens in light mode. Use the theme switch in the header to change between light and dark modes; your choice is saved in the browser. The palette uses a calm slate-and-teal combination in light mode and midnight navy with mint accents in dark mode.

## Customize

Edit the text in `index.html`. Adjust the light and dark color tokens at the top of `styles.css` under `:root` and `:root[data-theme="dark"]`. No dependencies need to be installed.
