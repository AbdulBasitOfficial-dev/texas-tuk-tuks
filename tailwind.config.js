/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
        "./libs/**/*.{js,ts,jsx,tsx}"
    ],
    theme: {
        fontFamily: {
            montserrat: ['Montserrat', 'sans-serif'],
        },
        extend: {
            colors:{
                primary: {
                    normal: '#168AF9',
                    alpha: '#E8F3FE',
                }
            }
        },
    },
    plugins: [],
}