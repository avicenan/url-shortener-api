# URL Shortener Frontend

A modern, responsive web interface for the URL Shortener API.

## Features

- **URL Shortening**: Convert long URLs into short, shareable links
- **URL Management**: Look up, update, and delete existing shortened URLs
- **Statistics**: View access counts and creation/update timestamps
- **Copy to Clipboard**: Easy copying of shortened URLs
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Real-time Feedback**: Toast notifications for all actions

## Getting Started

### Prerequisites

- Your URL Shortener API server should be running
- Modern web browser with JavaScript enabled

### Setup

1. **Start your API server** (if not already running):

   ```bash
   npm run dev
   # or
   npm start
   ```

2. **Open the frontend**:

   - Simply open `index.html` in your web browser
   - Or serve it using a local web server for better CORS handling

3. **Configure API URL** (if needed):
   - Edit `script.js` and update the `API_BASE_URL` constant if your server runs on a different port
   - Default is set to `http://localhost:3000/api`

### Usage

#### Shortening URLs

1. Enter a long URL in the input field
2. Click "Shorten" or press Enter
3. Copy the generated short URL using the copy button

#### Managing URLs

1. Enter a short code in the search field
2. Click "Look Up" to view URL details
3. Use the "Update" or "Delete" buttons to manage the URL

## File Structure

```
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript functionality and API integration
└── README-Frontend.md  # This documentation
```

## API Integration

The frontend integrates with the following API endpoints:

- `POST /api/shorten` - Create a new shortened URL
- `GET /api/shorten/:code` - Get URL details by short code
- `GET /api/shorten/:code/stats` - Get URL statistics
- `PUT /api/shorten/:code` - Update an existing URL
- `DELETE /api/shorten/:code` - Delete a URL

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Troubleshooting

### CORS Issues

If you encounter CORS errors, make sure your API server has CORS enabled. You can also serve the frontend from a local web server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
```

### API Connection Issues

- Ensure your API server is running on the correct port
- Check the `API_BASE_URL` in `script.js`
- Verify that the API endpoints are accessible

## Customization

### Styling

- Modify `styles.css` to change colors, fonts, or layout
- The design uses CSS custom properties for easy theming

### Functionality

- Edit `script.js` to add new features or modify existing behavior
- All API calls are centralized in dedicated functions for easy maintenance

## License

This frontend is part of the URL Shortener project.
