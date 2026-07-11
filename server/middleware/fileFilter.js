
// the filter function
const { ALLOWED_MIME_TYPES } = require('../constants/mimeType');

const fileFilter = (req, file, cb) => {
  if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    return cb(null, true);
  }
  return cb(new Error('Invalid file type.'), false);
};

module.exports = fileFilter;