# Certificate Assets

Place certificate preview images in `public/certificates/images/` and original PDF files in `public/certificates/pdfs/`.

Then add or update entries in `src/data/certificates.ts`, referencing them via:
- `image: '/certificates/images/your-certificate.png'`
- `pdfUrl: '/certificates/pdfs/your-certificate.pdf'`

Only real, verified certificates should be marked with `isPlaceholder: false`.
