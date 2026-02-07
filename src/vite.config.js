import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
    plugins: [
        react(),
        VitePWA({
            registerType: 'autoUpdate',
            // We removed the 'includeAssets' line so it won't look for local files
            manifest: {
                name: 'Inventory System',
                short_name: 'Inventory',
                description: 'My Personal Inventory Management App',
                theme_color: '#ffffff',
                icons: [
                    {
                        // We are using a direct link to an online image
                        src: 'https://cdn-icons-png.flaticon.com/128/1040/1040253.png',
                        sizes: '192x192',
                        type: 'image/png'
                    },
                    {
                        src: 'https://cdn-icons-png.flaticon.com/512/1040/1040253.png',
                        sizes: '512x512',
                        type: 'image/png'
                    }
                ]
            }
        })
    ]
});