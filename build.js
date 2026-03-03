import esbuild from 'esbuild';
import { copyFileSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';

// Create dist directory
if (!existsSync('dist')) {
  mkdirSync('dist', { recursive: true });
}

// Build with esbuild
esbuild.build({
  entryPoints: ['index.ts'],
  bundle: true,
  platform: 'node',
  target: 'node18',
  format: 'esm',
  outfile: 'dist/index.js',
  external: ['@modelcontextprotocol/sdk'],
  sourcemap: false,
  minify: false,
  logLevel: 'info'
}).then(() => {
  console.log('Build completed successfully');
}).catch((error) => {
  console.error('Build failed:', error);
  process.exit(1);
});