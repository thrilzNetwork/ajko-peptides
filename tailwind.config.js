/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ajko: {
          // Extracted from logo: "aj" = deep purple, "ko" = teal/cyan
          purple: '#7B2D8E',      // Primary — from logo purple
          purpleLight: '#F3E8F7', // 10% tint
          purpleHover: '#6B2580', // Darker purple
          teal: '#008080',        // Secondary — from logo teal
          tealLight: '#E6F2F2',   // 10% tint
          dark: '#1A1A1A',        // "group" text color
          text: '#111827',
          muted: '#6B7280',
          light: '#F9FAFB',
          border: '#E5E7EB',
          card: '#FFFFFF',
          warning: '#FEF3C7',
          warningBorder: '#FDE68A',
          warningText: '#92400E',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}