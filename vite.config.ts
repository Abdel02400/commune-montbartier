/* eslint-disable import/no-extraneous-dependencies */
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';

// https://vite.dev/config/
export default defineConfig({
    plugins: [react(), tsconfigPaths()],
    server: {
        host: 'commune-montbartier.local',
        hmr: {
            port: 5173,
            host: 'commune-montbartier.local',
            protocol: 'ws',
        },
    },
});
