import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"], theme: { extend: { colors: { ink:"#14233B", teal:"#0E8A83", gold:"#D7AA58" } } }, plugins: [] };
export default config;
