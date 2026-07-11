const multer = require('multer');
const path = require('path');
const fileFilter = require('./fileFilter');
const { MAX_FILE_SIZE } = require('../constants/mimeType');

// Store files locally on disk
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    // uploaded at the same millisecond will overwrite each other
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  },
});

// filter the file and limit the file size to 10 mb only
const upload = multer({ storage, fileFilter, limits: {
  fileSize: MAX_FILE_SIZE
}, });

module.exports = upload;
