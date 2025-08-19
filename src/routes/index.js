const express = require('express');
const router = express.Router();
const authenticateToken = require('../middlewares/auth');
const supabase = require('../services/supabaseService');

// Protected test route
router.get('/protected', authenticateToken, (req, res) => {
  res.json({ message: 'You are authenticated!', user: req.user });
});

// Example: Fetch users from Supabase (protected)
router.get('/users', authenticateToken, async (req, res) => {
  try {
    const { data, error } = await supabase.from('users').select('*');
    if (error) return res.status(500).json({ error: error.message });
    res.json({ users: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/get-user-profiles', authenticateToken, async (req, res) => {
  try {
    // Query the public.userdata table using the Supabase admin client
    const { data, error } = await supabase
      .from('userdata')
      .select('id, username, phone'); // Select only the columns you need

    // Handle any errors from the Supabase query
    if (error) {
      console.error('Supabase query error:', error);
      return res.status(500).json({ error: error.message });
    }

    // If successful, send the list of users as a JSON response
    res.json({ users: data });

  } catch (err) {
    // Handle any unexpected server errors
    console.error('Server error on /get-user-profiles:', err);
    res.status(500).json({ error: 'An unexpected server error occurred.' });
  }
});

module.exports = router;