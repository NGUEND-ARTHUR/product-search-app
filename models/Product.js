const db = require('../config/db');

const Product = {
  async searchByKeyword(keyword) {
    const query = 'SELECT id, name, description FROM products WHERE name LIKE ? OR description LIKE ? ORDER BY id DESC';
    const wildcardKeyword = `%${keyword}%`;
    const [rows] = await db.execute(query, [wildcardKeyword, wildcardKeyword]);
    return rows;
  }
};

module.exports = Product;
