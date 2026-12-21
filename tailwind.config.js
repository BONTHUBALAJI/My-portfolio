/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: '#080A0F',
        slateSurface: '#111827',
        electric: {
          DEFAULT: '#3B82F6',
          bright: '#60A5FA',
          deep: '#2563EB',
        },
        violetAccent: {
          DEFAULT: '#8B5CF6',
          deep: '#7C3AED',
        },
        ink: {
          DEFAULT: '#F5F5F7',
          muted: '#9299A6',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
