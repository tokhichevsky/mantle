import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
	plugins: [react()],
	server: {
		port: 5173,
		open: '/src/entries/options/index.html', // Автоматически открываем options
	},
	build: {
		rollupOptions: {
			input: {
				popup: resolve(__dirname, 'popup.html'),
				options: resolve(__dirname, 'options.html'),
				background: resolve(__dirname, 'src/entries/background/background.ts'),
			},
			output: {
				entryFileNames: (chunkInfo) => {
					if (chunkInfo.name === 'background') {
						return 'background.js';
					}

					return 'assets/[name]-[hash].js';
				},
				chunkFileNames: 'assets/[name]-[hash].js',
				assetFileNames: (assetInfo) => {
					if (assetInfo.name?.endsWith('.css')) {
						return 'assets/[name]-[hash][extname]';
					}
					return 'assets/[name]-[hash][extname]';
				},
			},
		},
		outDir: 'dist',
		emptyOutDir: true,
		sourcemap: true,
	},
	publicDir: 'public',
});
