import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [sveltekit()],
	server: {
		// Forza il browser a permettere la comunicazione tra finestre di domini diversi
		headers: {
			'Cross-Origin-Opener-Policy': 'unsafe-none',
			'Cross-Origin-Embedder-Policy': 'unsafe-none',
		}
	}
});
