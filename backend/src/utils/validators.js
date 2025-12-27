// const { body, validationResult } = require('express-validator');

// const handleValidationErrors = (req, res, next) => {
//   const errors = validationResult(req);
//   if (!errors.isEmpty()) {
//     return res.status(400).json({ 
//       error: errors.array()[0].msg 
//     });
//   }
//   next();
// };

// const validateSignup = [
//   body('name')
//     .trim()
//     .notEmpty()
//     .withMessage('Name is required')
//     .isLength({ min: 2 })
//     .withMessage('Name must be at least 2 characters'),
//   body('email')
//     .trim()
//     .notEmpty()
//     .withMessage('Email is required')
//     .isEmail()
//     .withMessage('Please provide a valid email')
//     .normalizeEmail(),
//   body('password')
//     .notEmpty()
//     .withMessage('Password is required')
//     .isLength({ min: 6 })
//     .withMessage('Password must be at least 6 characters'),
//   handleValidationErrors
// ];

// const validateLogin = [
//   body('email')
//     .trim()
//     .notEmpty()
//     .withMessage('Email is required')
//     .isEmail()
//     .withMessage('Please provide a valid email')
//     .normalizeEmail(),
//   body('password')
//     .notEmpty()
//     .withMessage('Password is required'),
//   handleValidationErrors
// ];

// module.exports = {
//   validateSignup,
//   validateLogin
// };