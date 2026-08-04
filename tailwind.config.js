/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        green: {
          deep: '#155d3f',
          mid: '#1f8a56',
          fresh: '#3fb475',
          pale: '#eaf7ef',
          paler: '#f5fbf7',
        },
        marigold: {
          DEFAULT: '#ff8a3d',
          light: '#ffd37a',
        },
        text: {
          dark: '#173327',
          muted: '#4d6459',
        },
        sage: {
          DEFAULT: '#1f8a56',
          light: '#eaf7ef',
          lighter: '#f5fbf7',
        },
        neutral: {
          tint: '#f5fbf7',
          light: '#e3f3e9',
          medium: '#4d6459',
          charcoal: '#173327',
        },
        success: '#3fb475',
        warning: '#ff8a3d',
        emergency: '#E53935',
      },
      fontFamily: {
        display: ['Poppins', 'Noto Sans Devanagari', 'sans-serif'],
        sans: ['Noto Sans', 'Noto Sans Devanagari', 'sans-serif'],
        hindi: ['Noto Sans Devanagari', 'Noto Sans', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '22px',
        '4xl': '26px',
      },
      boxShadow: {
        soft: '0 4px 20px rgba(0, 0, 0, 0.05)',
        medium: '0 8px 30px rgba(0, 0, 0, 0.08)',
        card: '0 10px 30px -12px rgba(21,93,63,0.25)',
        glass: '0 8px 32px rgba(21, 93, 63, 0.15)',
        marigold: '0 12px 24px -10px rgba(255,138,61,0.6)',
        chat: '0 24px 60px -20px rgba(21,93,63,0.45)',
        fab: '0 14px 28px -10px rgba(255,111,26,0.6)',
      },
      maxWidth: {
        site: '1180px',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'ticker': 'ticker 28s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
