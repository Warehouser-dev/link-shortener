# URL Shortener

A simple URL shortening service built with Node.js and Express.

## Features

- Shorten long URLs to 6-character codes
- Redirect short URLs to original destinations
- Clean, modern UI
- View recent shortened URLs
- Copy short URLs with one click

## Installation

```bash
npm install
```

## Usage

Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

Visit `http://localhost:3000` in your browser.

## API Endpoints

- `POST /api/shorten` - Create a short URL
  - Body: `{ "url": "https://example.com" }`
  - Returns: `{ "shortUrl", "shortCode", "originalUrl" }`

- `GET /:shortCode` - Redirect to original URL

- `GET /api/urls` - Get all shortened URLs

## Note

This uses in-memory storage. URLs will be lost when the server restarts. For production, use a database like MongoDB, PostgreSQL, or Redis.
# link-shortener
