const db = require('../config/db');

const User = {
  async findByUsername(username) {
    const [rows] = await db.execute('SELECT id, username, password FROM users WHERE username = ?', [username]);
    return rows[0] || null;
  },

  async create(username, hashedPassword) {
    const [result] = await db.execute('INSERT INTO users (username, password) VALUES (?, ?)', [username, hashedPassword]);
    return result.insertId;
  }
};

module.exports = User;
