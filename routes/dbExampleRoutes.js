const express = require('express');
const db = require('../config/db');

const router = express.Router();

router.get('/db-example/products', async (req, res, next) => {
  try {
    const [rows] = await db.execute(
      'SELECT id, name, description FROM products ORDER BY id DESC LIMIT 5'
    );

    return res.json({
      success: true,
      count: rows.length,
      products: rows
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
