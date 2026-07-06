export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1E88E5',
        secondary: '#00ACC1',
        accent: '#F9A825',
        success: '#43A047',
        background: '#F5F7FA',
        'dark-text': '#1A1A1A',
      },
      borderRadius: {
        xl: '20px',
      },
      boxShadow: {
        soft: '0 18px 50px rgba(25, 39, 59, 0.08)',
      },
    },
  },
  plugins: [],
};
