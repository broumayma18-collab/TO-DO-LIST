module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      'light',
      'emerald',
      'corporate',
      'autumn',
      'lemonade',
      'winter',
      'cupcake',
    ],
  },
};
