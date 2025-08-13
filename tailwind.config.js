/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [ "./src/**/*.{js,jsx,ts,tsx}",],
  theme: {
    extend: {
      fontFamily: {
        'lato': ['Nunito'],
        'nunito': ['Nunito'],
      },
      colors: {
        "dark-purple": "#081A51",
        "light-white": "rgba(255,255,255,0.17)",
        "product-black":"#2D3748",
      },
      backgroundColor:{
        'blue-1' : '#407BFF',
      },
      maxWidth: {
        '310': '310px',
        '510': '510px' // Define a custom max-width of 400 pixels
      },
      fontSize: {
        '18': '1rem', // 24px in rem units
      },
      fontWeight:{
        '500': '500'
      }

    },
  },
  plugins: [require("daisyui")],
}
