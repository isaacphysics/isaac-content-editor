import { defineConfig } from 'vite';
import checker from 'vite-plugin-checker';
import { nearleyPlugin } from './nearleyPlugin.ts';

export default defineConfig({
    plugins: [
        nearleyPlugin(),
        checker({ typescript: true }),
    ],

    server: {
        open: true,
        port: 8421,
        // Staging/live APIs only allow CORS from the deployed editor, so proxy them in dev.
        proxy: Object.fromEntries([
            "staging.isaacscience.org",
            "staging.adacomputerscience.org",
            "isaacscience.org",
            "adacomputerscience.org",
        ].map(host => [`/proxy/${host}`, {
            target: `https://${host}`,
            changeOrigin: true,
            rewrite: (path: string) => path.replace(`/proxy/${host}`, ""),
        }])),
    },

    build: {
        outDir: "build",
    }
});
