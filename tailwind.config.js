/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      screens: {
        'media-screen-1200': '1200px',
        'media-screen-1073': '1073px',
        'media-screen-992': '992px',
      },
      fontSize: {
        '2xs': '10px',
      },
      maxWidth: {
        1110: '69.375rem',
        1174: '73.375rem',
      },
      width: {
        550: '34.375rem',
        435: '27.1875rem',
        515: '32.1875rem',
        400: '25rem',
        244: '15.25rem',
        464: '29rem',
        684: '42.75rem',
      },
      colors: {
        'border-gray': '#999999',
        'primary-green': 'rgb(0,195,0)',
        'primary-red': 'rgb(255,0,0)',
        'button-brown': '#c39e70',
        'main-bg': '#f4f2ee',
        'crumb-bg': '#cccccc33',
        'golden-text': 'rgb(195, 158, 112)',
        'gray-text': 'rgb(102,102,102)',
        'lighter-gray': 'rgb(153,153,153)',
        'gray-for-plus-background': 'rgb(215,208,193,0.5)',
        'gray-for-relative-product': 'rgb(215,208,193,0.2)',
        'footer-list': 'rgb(185,167,148)',
        'double-border-color': 'rgb(107,96,81)',
        'description-brown': '#6b6051',
        'description-white': 'rgb(249,248,247)',
      },
    },
  },
  plugins: [],
};
