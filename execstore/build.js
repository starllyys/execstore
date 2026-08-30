const esbuild = require('esbuild');

// Build main.js with Speed Insights
esbuild.build({
  entryPoints: ['src/main.js'],
  bundle: true,
  outfile: 'js/main.js',
  format: 'iife',
  minify: true,
  sourcemap: true,
  target: ['es2015'],
  define: {
    'process.env.NODE_ENV': '"production"'
  }
}).catch(() => process.exit(1));

// Build standalone Speed Insights script for other pages
esbuild.build({
  entryPoints: ['src/speed-insights.js'],
  bundle: true,
  outfile: 'js/speed-insights.js',
  format: 'iife',
  minify: true,
  sourcemap: true,
  target: ['es2015'],
  define: {
    'process.env.NODE_ENV': '"production"'
  }
}).catch(() => process.exit(1));
