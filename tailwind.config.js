/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'media',
    theme: {
        extend: {
            colors: {
                primary: '#3B82F6',
                'group-red': '#EF4444',
                'group-green': '#10B981',
                'group-yellow': '#F59E0B',
                'group-blue': '#3B82F6',
                'group-purple': '#8B5CF6',
                'dormant': '#9CA3AF'
            }
        },
    },
    plugins: [],
}
