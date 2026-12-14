# Deepanjal Shukla | Photography

Nature and landscape photography portfolio, built with React and Vite.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the static site to `dist/`.

## Add photographs

Photos live in `public/photographs/`, two WebP files per photo:

- `<id>.webp`, 1680 px on the long edge (about 100 to 300 KB)
- `<id>-small.webp`, 720 px on the long edge (about 10 to 80 KB)

Then add the photo to a series in `src/components/gallery/galleryContent.js` with a
title, alt text and a short note. A new series is a new entry in the `series` list;
the page shows it as its own section, and the photo count updates by itself.

## Contact

The contact form opens an email draft to the inbox in `src/components/contact/contact.jsx`.
Social links are in `src/components/contact/contactDetails.js`.
