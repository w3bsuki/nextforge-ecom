/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/design-system/components/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/design-system/styles/**/*.{js,ts,jsx,tsx,css}',
  ],
  safelist: [
    // Border utilities
    'border-gray-200',
    'border-b',
    // Focus utilities
    'focus-visible:ring-ring',
    'focus-visible:ring-offset-2',
    'focus-visible:outline-none',
    'focus-visible:ring-2',
    // Background utilities
    'bg-white/95',
    'bg-white/60',
    'bg-primary',
    'bg-primary/90',
    // Text utilities
    'text-primary-foreground',
    'text-gray-900',
    'text-gray-500',
    // State utilities
    'hover:bg-accent',
    'hover:text-accent-foreground',
    'hover:bg-primary/90',
    'hover:text-gray-900',
    'disabled:pointer-events-none',
    'disabled:opacity-50',
    // Layout utilities
    'supports-[backdrop-filter]:bg-white/60',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        border: '#e2e8f0',
        input: '#e2e8f0',
        ring: '#94a3b8',
        outline: '#94a3b8',
        background: '#ffffff',
        foreground: '#020817',
        gray: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
        primary: {
          DEFAULT: '#0f172a',
          foreground: '#f8fafc',
        },
        secondary: {
          DEFAULT: '#f1f5f9',
          foreground: '#0f172a',
        },
        destructive: {
          DEFAULT: '#ef4444',
          foreground: '#f8fafc',
        },
        muted: {
          DEFAULT: '#f1f5f9',
          foreground: '#64748b',
        },
        accent: {
          DEFAULT: '#f1f5f9',
          foreground: '#0f172a',
        },
        popover: {
          DEFAULT: '#ffffff',
          foreground: '#020817',
        },
        card: {
          DEFAULT: '#ffffff',
          foreground: '#020817',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate'), require('@tailwindcss/typography')],
};
