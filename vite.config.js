import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
export default defineConfig({
    base: '/demo/ai-manufacturing/',
    plugins: [react(), VitePWA({
            registerType: 'autoUpdate',
            manifest: { name: 'Manufacturing Learning Studio', short_name: 'Factory Studio', theme_color: '#101c36', background_color: '#f6f8fb', display: 'standalone' },
            workbox: { globPatterns: ['**/*.{js,css,html,svg,png}'] }
        })],
    build: { sourcemap: true },
    test: { environment: 'node' }
});
