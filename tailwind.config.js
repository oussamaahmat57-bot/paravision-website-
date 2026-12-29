/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A1628',
          deep: '#060E1A',
          light: '#112240',
          slate: '#1A3052',
        },
        medical: {
          DEFAULT: '#0066CC',
          hover: '#0052A3',
          light: '#E6F1FC',
          soft: '#CCE3FA',
        },
        cyanTech: {
          DEFAULT: '#00B4D8',
          dark: '#0891B2',
          light: '#E0F7FC',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F4F7FA',
          border: '#E2E8F0',
          subtle: '#EBF0F5',
        },
        charcoal: {
          DEFAULT: '#1E293B',
          muted: '#475569',
          subtle: '#64748B',
        },
      },
      fontFamily: {
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(10, 22, 40, 0.04), 0 8px 24px -12px rgba(10, 22, 40, 0.08)',
        cardHover: '0 4px 12px rgba(10, 22, 40, 0.06), 0 20px 40px -16px rgba(10, 22, 40, 0.14)',
        nav: '0 1px 0 rgba(10, 22, 40, 0.06), 0 10px 30px -20px rgba(10, 22, 40, 0.15)',
      },
      borderRadius: {
        card: '16px',
        panel: '24px',
      },
      maxWidth: {
        container: '1280px',
      },
    },
  },
  plugins: [],
};
