// const usersDB = {
//     users: require('../src/users.json'),
//     setUsers: function (data) {this.users = data}
// }
const fsPromises = require('fs').promises;
const path = require('path');
const bcrypt = require('bcrypt');
const db = require('./db');

const handleNewUser = async(req, res) => {
    const {firstName, lastName, user, pwd, email, isAdmin = 0} = req.body;
    if (!user || ! pwd) return res.status(400).json({'message': 'Username and password are required.'});
    //check for duplicate usernames in the db

    //const duplicate = usersDB.users.find(person => person.username === user);
    const query = `SELECT * FROM users WHERE username = ?`

    //if (duplicate) return res.sendStatus(409); //conflict
db.get(query, [user], async (err,row) => {
    if (err) return res.status(500).json({message : err.message});
    if (row) return res.status(409).json({message : 'Username exists already.'});

    try {
        const hashedPwd = await bcrypt.hash(pwd, 10);
        const insertSql = `INSERT INTO users (first_name, last_name, username, password, email, isAdmin) VALUES (?, ?, ?, ?, ?, ?)`;
        db.run(insertSql, [firstName, lastName, user, hashedPwd, email, isAdmin], function (err) {
            if (err) return res.status(500).json({ message: err.message });
            res.status(201).json({ success: `New user ${user} created!` });
        });
    } catch (err) {
        res.status(500).json({'message' : err.message});
    }
});

}

module.exports = {handleNewUser};