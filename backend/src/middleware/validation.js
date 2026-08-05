const { body, validationResult } = require('express-validator');

const validateEmail = body('email').isEmail().normalizeEmail();
const validatePassword = body('password').isLength({ min: 6 });
const validateName = body('firstName').trim().notEmpty().body('lastName').trim().notEmpty();

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

module.exports = {
  validateEmail,
  validatePassword,
  validateName,
  validate
};
