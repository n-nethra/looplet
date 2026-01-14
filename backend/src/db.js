const sqlite3 = require("sqlite3").verbose();
let sql;

//connect to DB
const db = new sqlite3.Database("./test.db", sqlite3.OPEN_READWRITE, (err) => {
    if (err) return console.error(err/message);
});


//create table
db.run(`CREATE TABLE IF NOT EXISTS users(
  id INTEGER PRIMARY KEY,
  first_name TEXT,
  last_name TEXT,
  username TEXT,
  password TEXT,
  email TEXT,
  isAdmin INTEGER DEFAULT 0
)`);

db.run(`CREATE TABLE IF NOT EXISTS posts (
  id INTEGER PRIMARY KEY,
  title TEXT,
  location TEXT,
  description TEXT,
  image TEXT
)`);

db.run(`CREATE TABLE IF NOT EXISTS tags (
  id INTEGER PRIMARY KEY,
  name TEXT UNIQUE
)`);

db.run(`CREATE TABLE IF NOT EXISTS postTags (
  postID INTEGER,
  tagID INTEGER,
  FOREIGN KEY (postID) REFERENCES posts(id),
  FOREIGN KEY (tagID) REFERENCES tags(id),
  PRIMARY KEY(postID, tagID)
)`);


//drop table
//db.run("DROP TABLE users");

//Insert data into table
//sql = `INSERT INTO users(first_name, last_name,username,password,email) VALUES (?,?,?,?,?)`;
//db.run(sql,["nethra", "nar", "nethra1", "lala", "nethra@gmail.com"], (err) => {
 //   if (err) return console.error(err.message);
//});

//update data
// sql = `UPDATE users SET first_name = ? WHERE id = ?`;
// db.run(sql,['Jake',1], (err)=>{
//     if (err) return console.error(err.message);
// });

//delete data
sql = `DELETE FROM users WHERE id = ?`;
db.run(sql,[1], (err)=>{
    if (err) return console.error(err.message);
});


//query the data
sql = `SELECT * FROM users`;
db.all(sql, [], (err,rows) => {
    if (err) return console.error(err.message);
    rows.forEach((row) => {
        //console.log(row);
    });
});

module.exports = db;