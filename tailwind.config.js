/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0A0A0A',
        secondary: '#1A1A1A',
        accent: '#39FF14',
        'accent-hover': '#2EE010',
        background: '#0A0A0A',
        surface: '#1A1A1A',
        border: '#2A2A2A',
        text: '#F1F1EE',
        'text-muted': '#888888',
        success: '#39FF14',
      },
      fontFamily: {
        heading: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-.08em',
      },
    },
  },
  plugins: [],
}
