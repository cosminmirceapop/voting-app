/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      colors: {
        surface: {
          100: '#E3F2FD', // Lightest ICY blue
          200: '#BBDEFB', // Light Blue
          800: '#37474F', // Dark Blue Grey
          900: '#263238', // Very Dark Blue
        },
        primary: {
          DEFAULT: '#0288D1', // Ocean Blue
          light: '#4FC3F7',
          dark: '#01579B',
        },
        secondary: {
          DEFAULT: '#455A64', // Blue Grey
          light: '#78909C',
          dark: '#263238',
        },
        accent: {
          DEFAULT: '#FBC02D', // Sun Yellow
          warm: '#F57F17',
        },
      },
    },
  },
  plugins: [],
}
