/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        pine: {
          50: '#eef5f1',
          100: '#d5e6dc',
          200: '#aecdbb',
          300: '#7fad94',
          400: '#558f71',
          500: '#3a7157',
          600: '#2c5a45',
          700: '#244838',
          800: '#1a3c34',
          900: '#122a24',
        },
        mist: {
          50: '#f7faf8',
          100: '#eef3f0',
          200: '#dce6e0',
        },
        ink: {
          50: '#f4f6f5',
          100: '#e2e8e5',
          600: '#3d4f48',
          700: '#2a3833',
          800: '#1a2420',
          900: '#0f1a17',
        },
        amber: {
          50: '#fbf6ee',
          100: '#f3e6cb',
          600: '#c4842d',
          700: '#8a5a1e',
          800: '#6b4518',
        },
        teal: {
          50: '#eef8f6',
          800: '#1f5c54',
          600: '#2a7a6e',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 12px 40px -18px rgba(15, 26, 23, 0.35)',
      },
      keyframes: {
        rise: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate3d(0,0,0)' },
          '50%': { transform: 'translate3d(12px,-8px,0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        rise: 'rise 0.7s ease-out both',
        'rise-delay': 'rise 0.7s ease-out 0.12s both',
        'rise-late': 'rise 0.7s ease-out 0.24s both',
        drift: 'drift 18s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
