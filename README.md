# Phil Web App

A tiny static hello world site built with plain HTML, CSS, and JavaScript.

## Files

- `index.html`
- `styles.css`
- `script.js`

## Publish on GitHub Pages

This site is GitHub Pages-compatible because it is fully static and uses relative asset paths.

1. Create a new GitHub repository and push this folder to the `main` branch.
2. In GitHub, open the repository.
3. Go to `Settings` → `Pages`.
4. Under `Build and deployment`, choose `Deploy from a branch`.
5. Select branch `main` and folder `/ (root)`.
6. Save the settings.
7. Wait for GitHub Pages to publish the site, then open the provided site URL.

## Local preview

You can open `index.html` directly in a browser, or run a simple local server, for example:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
