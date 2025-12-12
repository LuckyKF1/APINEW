const mysql = require('mysql');
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'dbnew'
});

db.connect((err) => {
    if (err) {
        console.error('Server error', err);
        return;
    }
    console.log('Connected to the MySQL database.');
});


module.exports =db