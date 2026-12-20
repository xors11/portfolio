/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0E0E0E',
        panel: '#161616',
        ink: '#F4F1EA',
        muted: '#B5B2AA',
        line: '#2A2A2A',
        accent: '#FF6B35',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"Manrope"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        poster: ['clamp(3.5rem, 12vw, 12rem)', { lineHeight: '0.88', letterSpacing: '-0.04em' }],
        section: ['clamp(2.75rem, 8.5vw, 8.5rem)', { lineHeight: '0.9', letterSpacing: '-0.04em' }],
        statement: ['clamp(1.5rem, 2.5vw, 2.15rem)', { lineHeight: '1.35', letterSpacing: '-0.015em' }],
      },
      transitionTimingFunction: {
        poster: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
