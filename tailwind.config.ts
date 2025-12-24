import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#6C25FF",
        light: "#F7F8F9",
        text: "#1D2226",
        muted: "#919191",
      },
    },
  },
  plugins: [],
};

export default config;
