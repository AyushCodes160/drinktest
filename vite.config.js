import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Serves api/preorder.js at /api/preorder during `npm run dev`, so the form works locally
// without `vercel dev`. On Vercel the same file runs as a Function.
function devApi() {
  return {
    name: 'dev-api',
    apply: 'serve',
    configResolved(config) {
      Object.assign(process.env, loadEnv(config.mode, config.root, ''));
    },
    configureServer(server) {
      server.middlewares.use('/api/preorder', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          return res.end();
        }
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        const { POST } = await server.ssrLoadModule('/api/preorder.js');
        const response = await POST(new Request('http://localhost/api/preorder', { method: 'POST', body: Buffer.concat(chunks) }));
        res.statusCode = response.status;
        response.headers.forEach((value, key) => res.setHeader(key, value));
        res.end(await response.text());
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), devApi()],
  server: { port: 5174 },
  // The lazy-loaded 3D chunk (three.js + drei) is ~1 MB by design; it loads after first paint.
  build: {
    chunkSizeWarningLimit: 1200,
    // Legal pages are separate HTML entries; vercel.json cleanUrls serves them at /privacy and /terms.
    rollupOptions: {
      input: Object.fromEntries(
        ['index', 'privacy', 'terms'].map((name) => [name, fileURLToPath(new URL(`${name}.html`, import.meta.url))]),
      ),
    },
  },
});
