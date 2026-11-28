import type { Config } from 'tailwindcss';
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { midnight: '#101827', electric: '#247BFF', cyan: '#36D9F5', snow: '#F7FAFF', graphite: '#252D3A' },
    fontFamily: { display: ['"Trebuchet MS"', '"Segoe UI"', 'system-ui', 'sans-serif'], sans: ['"Segoe UI"', 'system-ui', '-apple-system', 'Roboto', 'sans-serif'] },
  } },
  plugins: [],
} satisfies Config;
