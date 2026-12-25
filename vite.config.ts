import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  // Port 3000, as documented in the README (Vite's default is 5173).
  server: { port: 3000 },
  test: { include: ['src/**/*.test.{js,ts}'] },
});
