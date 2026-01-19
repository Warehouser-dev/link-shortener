const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// In-memory storage (use a database for production)
const urlDatabase = new Map();

app.use(express.json());
app.use(express.static('public'));

// Generate short code
function generateShortCode() {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

// Create short URL
app.post('/api/shorten', (req, res) => {
  const { url } = req.body;
  
  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  // Validate URL
  try {
    new URL(url);
  } catch (e) {
    return res.status(400).json({ error: 'Invalid URL' });
  }

  const shortCode = generateShortCode();
  urlDatabase.set(shortCode, url);

  const shortUrl = `${req.protocol}://${req.get('host')}/${shortCode}`;
  res.json({ shortUrl, shortCode, originalUrl: url });
});

// Redirect to original URL
app.get('/:shortCode', (req, res) => {
  const { shortCode } = req.params;
  const originalUrl = urlDatabase.get(shortCode);

  if (!originalUrl) {
    return res.status(404).send('URL not found');
  }

  res.redirect(originalUrl);
});

// Get all URLs (for debugging)
app.get('/api/urls', (req, res) => {
  const urls = Array.from(urlDatabase.entries()).map(([code, url]) => ({
    shortCode: code,
    originalUrl: url,
    shortUrl: `${req.protocol}://${req.get('host')}/${code}`
  }));
  res.json(urls);
});

app.listen(PORT, () => {
  console.log(`URL Shortener running at http://localhost:${PORT}`);
});
