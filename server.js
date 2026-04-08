const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// PostgreSQL connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://username:password@localhost:5432/student_db',
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

// Routes
app.get('/api/students', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, first_name, last_name, email, phone, course, date_of_birth, created_at FROM students ORDER BY created_at DESC');
    res.json({ success: true, data: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Unable to fetch student records.' });
  }
});

app.post('/api/students', async (req, res) => {
  const { first_name, last_name, email, phone, course, date_of_birth } = req.body;

  if (!first_name || !last_name || !email || !phone || !course || !date_of_birth) {
    return res.status(422).json({ success: false, message: 'All fields are required.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(422).json({ success: false, message: 'Enter a valid email address.' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO students (first_name, last_name, email, phone, course, date_of_birth, created_at) VALUES ($1, $2, $3, $4, $5, $6, NOW()) RETURNING id',
      [first_name.trim(), last_name.trim(), email.trim(), phone.trim(), course.trim(), date_of_birth.trim()]
    );
    res.json({ success: true, message: 'Student registered successfully.' });
  } catch (err) {
    if (err.code === '23505') { // Unique violation
      res.status(422).json({ success: false, message: 'Email already exists.' });
    } else {
      console.error(err);
      res.status(500).json({ success: false, message: 'Unable to save student data.' });
    }
  }
});

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});