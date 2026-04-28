const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '1903', // 🔴 replace this
  database: 'testdb'
});

db.connect((err) => {
  if (err) {
    console.log('Error:', err);
  } else {
    console.log('MySQL Connected ✅');
  }
});

module.exports = db;