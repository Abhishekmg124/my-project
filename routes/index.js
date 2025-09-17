var express = require('express'); 
var router = express.Router();
const { validationResult, check } = require('express-validator');

// GET login page
router.get('/login', function(req, res) {
  res.render('login', { errors: [] });
});

// POST login with validation
router.post('/login', [
  check('user_name')
  .notEmpty().withMessage('Username is empty')
  .isAlphanumeric().withMessage('Username must contain only letters and numbers')
  .isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
  check('email')
    .isEmail().withMessage('Username is empty')
    .withMessage('Invalid email address'),
  check('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long')
], function(req, res) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.render('login', { errors: errors.array() });
  }

  // If validation passes
  const email = req.body.email;
  res.render('form-data', {
    email: email,
    allData: req.body
  });
});


// Other routes
router.get('/', function(req, res) {
  res.render('index');
});

router.get('/reg', function(req, res) {
  res.render('reg');
});

module.exports = router;
