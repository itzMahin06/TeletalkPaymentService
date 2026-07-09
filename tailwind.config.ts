import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#ffffff',
        foreground: '#1a1a1a',
        primary: '#3b82f6',
        secondary: '#1f2937',
        accent: '#ef4444',
        border: '#e5e7eb',
      },
    },
  },
  plugins: [],
}

export default config
