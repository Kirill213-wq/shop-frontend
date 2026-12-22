import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [react()],
	server: {
		port: 5173, // ця адреса записана в CORS_ORIGIN і APP_URL бекенду
		strictPort: true,
	},
});
