// Tailwind preko PostCSS-a: radi i s Webpackom (produkcijski build) i s Turbopackom (next dev).
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
