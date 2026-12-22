import { defineConfig } from "astro/config";

export default defineConfig({
	site: "https://paralya.fr",
	redirects: {
		"/": "/histoire",
		"/discord": "https://discord.gg/gQVxH7bGsP",
	},
});
