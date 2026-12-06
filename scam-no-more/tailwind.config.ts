import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { ink:"#080d18", panel:"#101827", line:"#243247", mint:"#61e6b5" },
    boxShadow: { glow:"0 0 60px rgba(97,230,181,.10)" } } },
  plugins: []
};
export default config;
