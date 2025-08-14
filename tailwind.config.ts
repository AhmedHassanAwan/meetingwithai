  // tailwind.config.js
  import defaultTheme from "tailwindcss/defaultTheme";

  module.exports = {
    darkMode: 'class', // Optional: to enable dark mode with 'class' strategy

    content: [
      "./src/**/*.{js,ts,jsx,tsx,mdx}",
    ],

    theme: {
      container: {
        center: true,
        padding: '1rem',
        screens: {
          xs: '350px',
          sm: '500px',
          md: '640px',
          lg: '768px',
          'lg-2': '868px',
          xl: '1024px',
          'xl-2': '1124px',
          '2xl': '1280px',
          '2.5xl': '1400px',
          '3xl': '1536px',
          '4xl': '1920px',
        },
      },

      extend: {
        colors: {
          brand: {
            primary: '#f25125',
            light: '#e8e8e8',
            lighter: '#E1E1E1',
            muted: '#acacac',
          },
          dark: {
            900: '#0a0a0a',
            800: '#121212',
            700: '#1a1a1a',
          },
          primary: {
            50: '#eff6ff',
            100: '#dbeafe',
            200: '#bfdbfe',
            300: '#93c5fd',
            400: '#60a5fa',
            500: '#3b82f6',
            600: '#2563eb',
            700: '#1d4ed8',
            800: '#1e40af',
            900: '#1e3a8a',
          },
          neutral: {
            50: '#f9fafb',
            100: '#f3f4f6',
            200: '#e5e7eb',
            300: '#d1d5db',
            400: '#9ca3af',
            500: '#6b7280',
            600: '#4b5563',
            700: '#374151',
            800: '#1f2937',
            900: '#111827',
          },
        },

  fontFamily: {
    sora: ['Sora', 'sans-serif'], // 👈 Add this line
    inter: ['Inter', 'sans-serif'],
    heading: ['Sora', ...defaultTheme.fontFamily.sans],
    body: ['Inter', ...defaultTheme.fontFamily.sans],
  },
        fontSize: {
          h1: ['60px', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
          h2: ['42px', { lineHeight: '1.3' }],
          h3: ['28px', { lineHeight: '1.4' }],
          h4: ['24px', { lineHeight: '1.4' }],
          h5: ['20px', { lineHeight: '1.5' }],
          h6: ['18px', { lineHeight: '1.5' }],
          p: ['25px', { lineHeight: '1.6' }],
        },
      },
    },

    plugins: [
      require('@tailwindcss/forms'),
      require('@tailwindcss/typography'),
      require('@tailwindcss/aspect-ratio'),
      require('@tailwindcss/line-clamp'),
    ],
  };
