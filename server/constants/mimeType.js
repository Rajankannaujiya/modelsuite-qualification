const MIME_TYPES = Object.freeze({
  PDF: 'application/pdf',

  JPEG: 'image/jpeg',
  PNG: 'image/png',
  GIF: 'image/gif',
  WEBP: 'image/webp',
  SVG: 'image/svg+xml',
});

const ALLOWED_MIME_TYPES = Object.values(MIME_TYPES);
const MAX_FILE_SIZE=10 * 1024 * 1024

module.exports ={
    MIME_TYPES,
    ALLOWED_MIME_TYPES,
    MAX_FILE_SIZE
}
