/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        watercolor: {
          50: '#faf7f3',
          100: '#f5ede5',
          200: '#ebdbcc',
          300: '#ddbf9f',
          400: '#d4a876',
          500: '#c99357',
          600: '#b87d48',
          700: '#a06a3d',
          800: '#845a35',
          900: '#6b492d',
        },
        clay: {
          50: '#fef9f6',
          100: '#fdf3ed',
          200: '#fbe7db',
          300: '#f8d4be',
          400: '#f5b99a',
          500: '#f19873',
          600: '#e97542',
          700: '#d45e2f',
          800: '#b84f2a',
          900: '#944128',
        },
        sage: {
          50: '#f6faf8',
          100: '#eef5f1',
          200: '#dceae2',
          300: '#c9dcd2',
          400: '#a7c5b8',
          500: '#85ad9e',
          600: '#6b9185',
          700: '#57756d',
          800: '#475e59',
          900: '#3b4a47',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'fade-in': 'fadeIn 0.8s ease-out',
        'slide-in': 'slideIn 0.7s ease-out',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
