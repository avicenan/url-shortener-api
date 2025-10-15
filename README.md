# URL Shortener API

A simple RESTful API for shortening URLs with full CRUD operations, built with Node.js, Express, and Prisma ORM.

## Quick Start

1. **Clone and install**:

   ```bash
   git clone <repository-url>
   cd url-shortener-api
   npm install
   ```

2. **Setup database**:
   Create `.env` file:

   ```env
   DATABASE_URL="mysql://username:password@localhost:3306/url_shortener"
   ```

   Run migrations:

   ```bash
   npx prisma migrate dev
   ```

3. **Start server**:
   ```bash
   npm run dev  # Development
   npm start    # Production
   ```

Server runs on `http://localhost:3000`

## API Endpoints

| Method   | Endpoint                   | Description              |
| -------- | -------------------------- | ------------------------ |
| `POST`   | `/api/shorten`             | Create short URL         |
| `GET`    | `/api/shorten/:code`       | Get URL details          |
| `PUT`    | `/api/shorten/:code`       | Update URL               |
| `DELETE` | `/api/shorten/:code`       | Delete URL               |
| `GET`    | `/api/shorten/:code/stats` | Get statistics           |
| `GET`    | `/:code`                   | Redirect to original URL |

## Usage Examples

### Create Short URL

```bash
curl -X POST http://localhost:3000/api/shorten \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com/very/long/url"}'
```

### Get URL Details

```bash
curl http://localhost:3000/api/shorten/aBc123
```

### Update URL

```bash
curl -X PUT http://localhost:3000/api/shorten/aBc123 \
  -H "Content-Type: application/json" \
  -d '{"url": "https://new-example.com/updated/url"}'
```

### Delete URL

```bash
curl -X DELETE http://localhost:3000/api/shorten/aBc123
```

### Get Statistics

```bash
curl http://localhost:3000/api/shorten/aBc123/stats
```

### Access Shortened URL

```bash
curl -L http://localhost:3000/aBc123
```

## Response Format

### Success Response

```json
{
  "data": {
    "id": 1,
    "shortCode": "aBc123",
    "url": "https://example.com/very/long/url",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z",
    "accessCount": 42
  }
}
```

### Error Response

```json
{
  "message": "URL not found",
  "status": 404
}
```

## Tech Stack

- Node.js + Express.js
- MySQL + Prisma ORM
- NanoID for short code generation
- Winston for logging

## Development

```bash
npm run dev          # Start with hot reload
npx prisma studio    # Database GUI
npx prisma migrate dev  # Run migrations
```

## License

ISC License
