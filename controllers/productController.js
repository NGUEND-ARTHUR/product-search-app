const Product = require('../models/Product');

const productController = {
  async getSearchPage(req, res, next) {
    try {
      const keyword = (req.query.keyword || '').trim();

      if (!keyword) {
        return res.render('search', {
          error: null,
          results: [],
          keyword: ''
        });
      }

      const results = await Product.searchByKeyword(keyword);
      return res.render('search', {
        error: null,
        results,
        keyword
      });
    } catch (error) {
      return next(error);
    }
  },

  async searchProducts(req, res, next) {
    try {
      const keyword = (req.body.keyword || req.query.keyword || '').trim();

      if (!keyword) {
        return res.status(400).render('search', {
          error: 'Please enter a keyword to search.',
          results: [],
          keyword: ''
        });
      }

      const results = await Product.searchByKeyword(keyword);
      return res.render('search', {
        error: null,
        results,
        keyword
      });
    } catch (error) {
      return next(error);
    }
  }
};

module.exports = productController;
