const express = require('express');
const productController = require('../controllers/productController');

const router = express.Router();

function ensureAuthenticated(req, res, next) {
  if (!req.session.user) {
    return res.redirect('/login');
  }
  return next();
}

router.get('/search', ensureAuthenticated, productController.getSearchPage);
router.post('/search', ensureAuthenticated, productController.searchProducts);

module.exports = router;
