/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                cyber: {
                    dark: "#0a0c10",
                    navy: "#0d1117",
                    panel: "#161b22",
                    accent: "#00f0ff",
                    muted: "#8b949e",
                    danger: "#ff3e3e",
                    success: "#3fb950",
                    warning: "#d29922",
                    indigo: "#58a6ff"
                },
            },
            backgroundImage: {
                'grid-pattern': "radial-gradient(circle, rgba(0, 240, 255, 0.1) 1px, transparent 1px)",
            },
            boxShadow: {
                'glow': '0 0 15px rgba(0, 240, 255, 0.4)',
                'inner-glow': 'inset 0 0 10px rgba(0, 240, 255, 0.1)',
            },
            animation: {
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'float': 'float 3s ease-in-out infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                }
            }
        },
    },
    plugins: [],
}
