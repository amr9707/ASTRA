import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { planets } from './src/data/planets.js';

function mockApi() {
  return {
    name: 'astra-mock-api',
    configureServer(server) {
      server.middlewares.use('/api/planets', (request, response) => {
        if (request.method !== 'GET') {
          response.statusCode = 405;
          response.end('Method Not Allowed');
          return;
        }

        response.setHeader('Content-Type', 'application/json; charset=utf-8');
        response.end(JSON.stringify(planets));
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), mockApi()],
});
