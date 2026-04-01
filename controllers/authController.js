const bcrypt = require('bcrypt');
const User = require('../models/User');

const authController = {
  getSignupPage(req, res) {
    if (req.session.user) {
      return res.redirect('/search');
    }
    return res.render('signup', { error: null, success: null });
  },

  async signup(req, res, next) {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).render('signup', {
          error: 'Username and password are required.',
          success: null
        });
      }

      if (password.length < 6) {
        return res.status(400).render('signup', {
          error: 'Password must be at least 6 characters long.',
          success: null
        });
      }

      const existingUser = await User.findByUsername(username.trim());
      if (existingUser) {
        return res.status(400).render('signup', {
          error: 'Username is already taken.',
          success: null
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      await User.create(username.trim(), hashedPassword);

      return res.render('signup', {
        error: null,
        success: 'Signup successful. You can now log in.'
      });
    } catch (error) {
      return next(error);
    }
  },

  getLoginPage(req, res) {
    if (req.session.user) {
      return res.redirect('/search');
    }
    return res.render('login', { error: null });
  },

  async login(req, res, next) {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).render('login', { error: 'Username and password are required.' });
      }

      const user = await User.findByUsername(username.trim());
      if (!user) {
        return res.status(401).render('login', { error: 'Invalid username or password.' });
      }

      const isValid = await bcrypt.compare(password, user.password);
      if (!isValid) {
        return res.status(401).render('login', { error: 'Invalid username or password.' });
      }

      req.session.user = { id: user.id, username: user.username };
      return res.redirect('/search');
    } catch (error) {
      return next(error);
    }
  },

  logout(req, res, next) {
    req.session.destroy((error) => {
      if (error) {
        return next(error);
      }
      return res.redirect('/login');
    });
  }
};

module.exports = authController;
