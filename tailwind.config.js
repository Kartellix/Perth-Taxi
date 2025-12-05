// Tailwind config with required colors and fonts for Perth Maxi Taxi
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FECF32',
        'primary-hover': '#E8B400',
        black: '#1A1A1A',
        'dark-grey': '#2E2E2E',
        'light-grey': '#F5F5F5',
        whatsapp: '#25D366'
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif']
      },
      borderRadius: {
        btn: '12px',
        card: '16px'
      },
      boxShadow: {
        soft: '0 4px 24px rgba(0,0,0,0.06)'
      }
    }
  },
  plugins: []
};
