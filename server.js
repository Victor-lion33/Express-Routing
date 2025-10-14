const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to serve static files (CSS, images, etc.)
app.use(express.static('public'));

// Set EJS as the template engine
app.set('view engine', 'ejs');

//Custom middleware to check working hours
function workingHours(req, res, next) {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 6 = Saturday
  const hour = now.getHours();

  const isWorkingDay = day >= 1 && day <= 5; // Mon–Fri
  const isWorkingHour = hour >= 9 && hour < 17; // 9AM–5PM

  if (isWorkingDay && isWorkingHour) {
    next(); // allow access
  } else {
    res.send('<h1>Sorry, we are only available from Monday to Friday, 9am–5pm.</h1>');
  }
}

// Use the middleware for all routes
app.use(workingHours);

// Routes
app.get('/', (req, res) => {
  res.render('home');
});

app.get('/services', (req, res) => {
  res.render('services');
});

app.get('/contact', (req, res) => {
  res.render('contact');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
