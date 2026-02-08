import type { Config } from "tailwindcss";

const config: Config = {
	content: [
		"./app/**/*.{js,ts,jsx,tsx,mdx}",
		"./components/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			colors: {
				bg: "#0B0B0F", // deep luxe background
				surface: "#111119",
				subtle: "#181823",
				accent: "#D7B46A", // soft gold
				accentSoft: "rgba(215, 180, 106, 0.12)",
				textPrimary: "#F5F3EC",
				textMuted: "#A3A3B3",
			},
			fontFamily: {
				sans: ["Inter", "system-ui", "sans-serif"],
				display: ["Poppins", "system-ui", "sans-serif"],
			},
			boxShadow: {
				"lux-soft": "0 18px 45px rgba(0, 0, 0, 0.55)",
			},
			borderRadius: {
				xl2: "1.25rem",
			},
		},
	},
	plugins: [],
};

export default config;
