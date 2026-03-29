/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        blinkit: {
          yellow: '#f8e800',
          green: '#0c831f',
          ink: '#1c1c1c',
          muted: '#717171',
          cream: '#fffef7',
        },
      },
      boxShadow: {
        card: '0 10px 25px -10px rgba(0, 0, 0, 0.15)',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-5px)' },
        },
      },
      animation: {
        floaty: 'floaty 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

