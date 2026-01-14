// const usersDB = {
//     users: require('../src/users.json'),
//     setUsers: function (data) {this.users = data}
// }

const fsPromises = require('fs').promises;
const path = require('path');
const bcrypt = require('bcrypt');
const db = require('./db');

const handleLogin = async (req, res) => {
  const { user, pwd } = req.body;
  if (!user || !pwd) return res.status(400).json({ message: 'Username and password are required.' });

  const query = `SELECT * FROM users WHERE username = ?`;
  
  db.get(query, [user], async (error, row) => {
    if (error) return res.status(500).json({ message: error.message });
    if (!row) return res.sendStatus(401); // Unauthorized

    const match = await bcrypt.compare(pwd, row.password);
    if (match) {
      return res.json({ success: `User ${user} is logged in!`, isAdmin: !!row.isAdmin });
    } else {
      return res.sendStatus(401); // Unauthorized
    }
  });
};


module.exports = {handleLogin};