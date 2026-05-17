const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');
const app = express();
app.use(express.json());
app.use(cors());
// Serve static frontend files from the 'public' directory
app.use(express.static(path.join(__dirname,'public')));
// Connect to XAMPP MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', // XAMPP default user
    password: '', // XAMPP default password is blank
    database: 'portfolio_db'
});
db.connect((err)=>{
    if (err) {
        console.error('Error connecting to MySQL:',err);
        return;
    }
    console.log('Connected to XAMPP MySQL Database!');
});
// API Route to handle Contact Form Submission
app.post('/api/contact', (req, res) => {
    const {name, email, message} = req.body;
    const query = 'INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)';
    db.query(query, [name, email, message], (err, result) => {
        if (err) {
            console.error(err);
            return
            res.status(500).json({ success: false,
                error: 'DATABASE error'
            });
        }
        res.status(201).json({ success: true, message: 'Message saved successfully!'});
    });
});
const PORT = 5000;
app.listen(PORT, () =>
console.log( 'Server running on http://localhost:${PORT}'));