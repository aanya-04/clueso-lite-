// const express = require('express');
// const multer = require('multer');
// const path = require('path');
// const { protect } = require('../middleware/auth');
// const {
//   createProject,
//   getProjects,
//   getProjectById,
//   uploadVideo
// } = require('../controllers/project.controller');

// const router = express.Router();

// // Configure multer for video uploads
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, 'uploads/');
//   },
//   filename: (req, file, cb) => {
//     const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
//     cb(null, 'video-' + uniqueSuffix + path.extname(file.originalname));
//   }
// });

// const fileFilter = (req, file, cb) => {
//   const allowedTypes = /mp4|mov|avi|mkv|webm/;
//   const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
//   const mimetype = allowedTypes.test(file.mimetype);

//   if (mimetype && extname) {
//     return cb(null, true);
//   } else {
//     cb(new Error('Only video files are allowed'));
//   }
// };

// const upload = multer({
//   storage: storage,
//   limits: { fileSize: 500 * 1024 * 1024 }, // 500MB limit
//   fileFilter: fileFilter
// });

// // All routes require authentication
// router.use(protect);

// router.post('/', createProject);
// router.get('/', getProjects);
// router.get('/:id', getProjectById);
// router.post('/:id/upload', upload.single('video'), uploadVideo);

// module.exports = router;



const express = require('express');
const multer = require('multer');
const path = require('path');
const { protect } = require('../middleware/auth');
const {
  createProject,
  getProjects,
  getProjectById,
  uploadVideo
} = require('../controllers/project.controller');

const router = express.Router();

// Configure multer for video uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'video-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /mp4|mov|avi|mkv|webm/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('Only video files are allowed'));
  }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 500 * 1024 * 1024 }, // 500MB limit
  fileFilter: fileFilter
});

// All routes require authentication
router.use(protect);

router.post('/', createProject);
router.get('/', getProjects);
router.get('/:id', getProjectById);
router.post('/:id/upload', upload.single('video'), uploadVideo);

module.exports = router;