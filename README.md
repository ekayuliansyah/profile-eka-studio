# Eka Yuliansyah Portfolio

Static QA Lead portfolio with dark/light themes, bilingual UI, QA Sandbox, and contact delivery through FormSubmit.

## Structure

- `assets/` stores images, icons, and local fonts.
- `css/` stores global/component and responsive styles.
- `js/main.js` initializes navigation, themes, localization, and the sandbox.
- `js/i18n/` stores external translation dictionaries.
- `js/modules/form-handler.js` validates and sends the contact form.

## Local development

Run from the repository root:

```powershell
python -m http.server 5500
```

Open `http://127.0.0.1:5500/`. ES modules and JSON dictionaries require HTTP; do not open `index.html` directly with `file://`.

## Deployment

Enable GitHub Pages with GitHub Actions as the source, then push to `main`. The workflow in `.github/workflows/deploy.yml` publishes the repository root.

## Contact provider

The form currently uses FormSubmit AJAX at `https://formsubmit.co/ajax/ekajulian97@gmail.com`. The first submission requires activating the form from the confirmation email sent by FormSubmit.
