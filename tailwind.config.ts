import type { Config } from 'tailwindcss';
// Preflight is disabled so Tailwind utilities never reset the portfolio design.
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  corePlugins: { preflight: false },
  theme: { extend: { colors: { accent: '#3ddc97' } } },
  plugins: [],
};
export default config;
