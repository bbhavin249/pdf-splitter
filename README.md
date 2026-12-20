# PDF Splitter

Split a PDF into smaller PDFs — **entirely in your browser**. Your file is
never uploaded to a server. No account, no tracking, no analytics.

## Why

Most online PDF tools ask you to upload your documents to someone else's
server. For tax forms, contracts, medical records, or work documents, that's
a privacy risk you don't need to take for a simple job like splitting pages.
This tool does everything locally on your device.

## Features

- **Every N pages** — e.g. one file per page, or chunks of 5 pages
- **Custom ranges** — e.g. `1-3, 5, 8-10` (one output file per range)
- **Extract single pages** — e.g. `2, 5, 9` (one output file per page)
- Drag & drop or click to browse; shows page count before you split
- Download outputs individually or all together as a ZIP
- Accessible labels, keyboard-friendly file picker, light/dark mode
- Single HTML file, readable commented code, MIT licensed

## How to use

**Option A — GitHub Pages:** open the published page, drop in a PDF, pick a
split mode, download. (Enable Pages in the repo settings to publish it.)

**Option B — locally:** download this repo and open `index.html` in any
modern browser (Chrome, Edge, Firefox, Safari).

> **Note on libraries:** the page loads [pdf-lib](https://pdf-lib.js.org/)
> and [JSZip](https://stuk.github.io/jszip/) from a public CDN, so the first
> load needs an internet connection. Your PDF itself is never sent anywhere.
> For fully offline use, download `pdf-lib.min.js` and `jszip.min.js` into
> this folder and change the two `<script src>` URLs in `index.html` to those
> local filenames. After that it works with the internet disconnected.

## Privacy / offline design

- All PDF processing happens in your browser tab using pdf-lib.
- There is no backend, no upload endpoint, no cookies, no analytics.
- You can verify this: open your browser's network tab while splitting —
  no request carries your file.
- For sensitive documents, vendor the two libraries locally (above), then
  disconnect from the internet before opening the page.

## Tech

- Vanilla HTML/CSS/JavaScript, no build step
- [pdf-lib](https://github.com/Hopding/pdf-lib) (MIT) for PDF parsing/writing
- [JSZip](https://github.com/Stuk/jszip) (MIT/GPLv3 dual) for the ZIP download

## Limitations

- **Digital signatures:** copying pages into a new PDF can invalidate
  signatures in the original. Keep your original file.
- **Encrypted PDFs:** password-protected PDFs are not supported.
- Very large PDFs are limited by your device's memory, since everything is
  processed locally.
- Form fields, bookmarks, and annotations may not carry over perfectly.

## Development / tests

The page-range parsing logic is pure JavaScript and unit-tested with Node's
built-in test runner (no dependencies):

```sh
node --test
```

## Contributing

Issues and pull requests are welcome. Good first contributions: translations,
accessibility improvements, additional split modes (e.g. split by file size),
and tests. Please keep the privacy promise intact — no uploads, no tracking,
no third-party requests beyond the two libraries above.

## License

[MIT](LICENSE) © 2026 Bhavin Bhanushali
