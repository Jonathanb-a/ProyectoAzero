import { fontFamily } from 'tailwindcss/defaultTheme'

export default {
  content: ["./src/**/*.{astro,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        orbitron: ['"Orbitron Variable"', ...fontFamily.sans],
        clash: ['"Clash Display"', ...fontFamily.sans],
        'clash-display': ['"Clash Display"', ...fontFamily.sans],
        switzer: ['"Switzer"', ...fontFamily.sans],
        'tt-interphases': ['"Interphase"', ...fontFamily.sans],
      },
      spacing: {
        '71.17': '71.17px',
      },
      colors: {
        'primary-dark': '#0B132B',
        'secondary-gray': '#828282',
      },
    }
  },
  plugins: [],
}