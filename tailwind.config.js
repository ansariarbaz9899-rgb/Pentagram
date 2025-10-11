/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      keyframes: {
        scroll: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        scroll: "scroll 25s linear infinite",
      },
      colors: {
        "my-light-pink-2": "#fff0f3",
        "test-color-1": "#ff80a0",
        "my-light-pink": "#fbf8f9",
        "my-dark-gray": "#2b2b2b",
      },
    },
  },
  plugins: [],
};
