# Execstore

Roblox executor keys store with instant delivery, 24/7 support, and warranty.

## Development

This project uses vanilla HTML, CSS, and JavaScript with a simple build process for dependency bundling.

### Prerequisites

- Node.js (v14 or higher)
- npm

### Setup

```bash
npm install
```

### Building

The project uses esbuild to bundle JavaScript dependencies (including Vercel Speed Insights):

```bash
npm run build
```

This command builds:
- `js/main.js` - Main application code with Speed Insights integration for the homepage
- `js/speed-insights.js` - Standalone Speed Insights script for product pages

### Development

For development with automatic rebuilding:

```bash
npm run dev
```

## Speed Insights

This project is configured with [Vercel Speed Insights](https://vercel.com/docs/speed-insights) to track Core Web Vitals and performance metrics.

### Integration

Speed Insights is automatically initialized on all pages:
- **Homepage** (`index.html`): Included via `js/main.js`
- **Product pages** (nexus, radeon, real): Included via `js/speed-insights.js`

### Configuration

The Speed Insights integration is configured in `src/speed-insights.js` and `src/main.js`. Debug mode is enabled in development environments.

To view Speed Insights data, deploy to Vercel and check the Speed Insights tab in your project dashboard.

## Project Structure

```
execstore/
├── css/              # Stylesheets
├── img/              # Images
├── js/               # Built JavaScript files (generated)
├── src/              # Source JavaScript files
│   ├── main.js       # Main application code
│   └── speed-insights.js  # Speed Insights initialization
├── nexus/            # Nexus product page
├── radeon/           # Radeon product page
├── real/             # Real product page
├── index.html        # Homepage
├── build.js          # Build script
└── package.json      # Project dependencies
```

## Deployment

This site is designed to be deployed on Vercel. Speed Insights will automatically start tracking metrics after deployment.
