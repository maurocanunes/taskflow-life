/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        matrixBg: '#0d0208',
        matrixGreen: '#00ff41',
        matrixDim: '#003b00',
        matrixBright: '#00ff90',
      },
      fontFamily: {
        code: ['"Share Tech Mono"', 'monospace'],
      },
      boxShadow: {
        crt: '0 0 10px #00ff41, inset 0 0 10px #00ff41',
      },
      animation: {
        flicker: 'flicker 2s infinite',
        glow: 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        flicker: {
          '0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%': { opacity: 1 },
          '20%, 24%, 55%': { opacity: 0.3 },
        },
        glow: {
          '0%,100%': { textShadow: '0 0 4px #00ff41' },
          '50%': { textShadow: '0 0 12px #00ff90' },
        },
      },
    },
  },
  plugins: [],
}
