/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(222, 47%, 11%)',
        'surface': 'hsl(217, 33%, 17%)',
        'surface-hover': 'hsl(217, 33%, 20%)',
        'border': 'hsl(217, 33%, 24%)',
        'primary': 'hsl(142, 76%, 36%)',
        'primary-hover': 'hsl(142, 76%, 30%)',
        'accent': 'hsl(271, 91%, 65%)',
        'accent-muted': 'hsl(271, 91%, 85%)',
        'success': 'hsl(142, 76%, 36%)',
        'success-bg': 'hsla(142, 76%, 36%, 0.15)',
        'danger': 'hsl(0, 84%, 60%)',
        'danger-bg': 'hsla(0, 84%, 60%, 0.15)',
        'warning': 'hsl(38, 92%, 50%)',
        'warning-bg': 'hsla(38, 92%, 50%, 0.15)',
        'text-primary': 'hsl(0, 0%, 98%)',
        'text-secondary': 'hsl(218, 11%, 65%)',
        'text-muted': 'hsl(218, 11%, 45%)',
        'cyan': {
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
        }
      },
      boxShadow: {
        'card': '0 8px 24px hsla(222, 47%, 5%, 0.4)',
        'card-hover': '0 12px 32px hsla(222, 47%, 5%, 0.6)',
        'glow': '0 0 24px hsla(142, 76%, 36%, 0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.25s ease-out',
        'slide-in': 'slideIn 0.25s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}