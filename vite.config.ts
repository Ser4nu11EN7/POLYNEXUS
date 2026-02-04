import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { HttpsProxyAgent } from 'https-proxy-agent';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    const upstreamProxy =
      process.env.POLY_PROXY ||
      process.env.HTTPS_PROXY ||
      process.env.HTTP_PROXY ||
      'http://127.0.0.1:7897';
    const proxyAgent = upstreamProxy ? new HttpsProxyAgent(upstreamProxy) : undefined;
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
        proxy: {
          '/poly-data': {
            target: 'https://data-api.polymarket.com',
            changeOrigin: true,
            agent: proxyAgent,
            rewrite: (path) => path.replace(/^\/poly-data/, ''),
          },
          '/poly-gamma': {
            target: 'https://gamma-api.polymarket.com',
            changeOrigin: true,
            agent: proxyAgent,
            rewrite: (path) => path.replace(/^\/poly-gamma/, ''),
          },
        },
      },
      plugins: [react()],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
