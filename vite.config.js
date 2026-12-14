import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' deixa o site funcionar em qualquer pasta (Netlify, prévia etc.)
export default defineConfig({ plugins: [react()], base: './' });
