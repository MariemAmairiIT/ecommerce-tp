import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            colors: {
                biblio: {
                    parchment: '#F5F5DC',
                    latte: '#FFF2E2',
                    cream: '#FEFAE0',
                    sand: '#F5E6D3',
                    oak: '#8B4513',
                    walnut: '#5D4037',
                    mahogany: '#4E342E',
                    sepia: '#704214',
                    ink: '#2C1810',
                    amber: '#D4A574',
                },
                winter: {
                    snow: '#F8F9FA',
                    frost: '#E3F2FD',
                    ice: '#B0BEC5',
                }
            },
            animation: {
                'float-slow': 'float-slow 7s ease-in-out infinite',
                'fade-up': 'fade-up 700ms ease-out both',
                'snowfall': 'snowfall 10s linear infinite',
                'warm-pulse': 'warm-pulse 4s ease-in-out infinite',
            },
            fontFamily: {
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
                serif: ['Lora', 'Playfair Display', ...defaultTheme.fontFamily.serif],
            },
            keyframes: {
                'float-slow': {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-14px)' },
                },
                'fade-up': {
                    '0%': { opacity: '0', transform: 'translateY(18px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                'snowfall': {
                    '0%': { transform: 'translateY(-10vh) translateX(0)' },
                    '100%': { transform: 'translateY(110vh) translateX(20px)' },
                },
                'warm-pulse': {
                    '0%, 100%': { filter: 'drop-shadow(0 0 10px rgba(212, 165, 116, 0.4))' },
                    '50%': { filter: 'drop-shadow(0 0 20px rgba(212, 165, 116, 0.6))' },
                },
            },
            boxShadow: {
                'biblio-glow': '0 12px 40px rgba(139, 69, 19, 0.15)',
                'warm-lamp': '0 0 50px rgba(212, 165, 116, 0.25)',
                'soft-frost': '0 4px 20px rgba(176, 190, 197, 0.15)',
            },
        },
    },

    plugins: [forms],
};
