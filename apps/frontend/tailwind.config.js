/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // Use class-based dark mode
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Rafiq Brand Colors - Using actual brand colors with generated shades
        rafiq: {
          yellow: {
            50: '#fffde7',
            100: '#fff9c4',
            200: '#fff59d',
            300: '#fff176',
            400: '#ffee58',
            500: '#FFEB3B', // Primary yellow - joyful and colorful
            600: '#fdd835',
            700: '#fbc02d',
            800: '#f9a825',
            900: '#f57f17',
          },
          green: {
            50: '#e6f9ed',
            100: '#ccf3db',
            200: '#99e7b7',
            300: '#66db93',
            400: '#33cf6f',
            500: '#00A63E', // Primary green
            600: '#008532',
            700: '#006425',
            800: '#004219',
            900: '#00210c',
          },
          red: {
            50: '#ffebee',
            100: '#ffcdd2',
            200: '#ef9a9a',
            300: '#e57373',
            400: '#ef5350',
            500: '#F44336', // Primary red - bright and colorful
            600: '#e53935',
            700: '#d32f2f',
            800: '#c62828',
            900: '#b71c1c',
          },
          orange: {
            50: '#fef4f0',
            100: '#fde9e1',
            200: '#fbd3c3',
            300: '#f9bda5',
            400: '#f7a787',
            500: '#E1511D', // Primary orange
            600: '#b44117',
            700: '#873112',
            800: '#5a210c',
            900: '#2d1106',
          },
          blue: {
            50: '#e6f5fe',
            100: '#ccebfd',
            200: '#99d7fb',
            300: '#66c3f9',
            400: '#33aff7',
            500: '#008AF4', // Primary blue
            600: '#006ec3',
            700: '#005292',
            800: '#003761',
            900: '#001b31',
          },
        },
      },
    },
  },
  plugins: [],
}

