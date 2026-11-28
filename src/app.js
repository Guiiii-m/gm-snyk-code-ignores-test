const express = require('express');
const mysql = require('mysql');
const app = express();

// Finding D (control, stays open): hardcoded credential
const db = mysql.createConnection({ host: 'localhost', user: 'admin', password: 'Sup3rS3cr3tP@ssw0rd!', database: 'shop' });

// Finding A: SQL injection (user input concatenated into the query)
app.get('/user', (req, res) => {
  const id = req.query.id;
  db.query("SELECT * FROM users WHERE id = '" + id + "'", (err, rows) => {
    if (err) return res.status(500).send('error');
    res.json(rows);
  });
});

app.listen(3000);
// tc2 touch
