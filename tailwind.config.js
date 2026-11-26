/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F8F8F5',
        surface: '#FFFFFF',
        'surface-subtle': '#F2F3EF',
        text: {
          primary: '#252923',
          secondary: '#777C75',
          muted: '#9CA09A',
        },
        primary: {
          DEFAULT: '#476B55',
          hover: '#385642',
          subtle: '#EDF3ED',
          border: '#C9D8CD',
        },
        border: {
          DEFAULT: '#E7E9E3',
          dark: '#D0D4CA',
        },
        status: {
          amber: '#A66B22',
          'amber-subtle': '#FDF6E9',
          'amber-border': '#F0D4AA',
          red: '#B4534B',
          'red-subtle': '#FBF0EF',
          'red-border': '#ECC3C0',
          gray: '#747A72',
          'gray-subtle': '#EFEFEA',
          green: '#476B55',
          'green-subtle': '#EDF3ED',
        }
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Noto Sans Devanagari"',
          'Hind',
          'sans-serif'
        ],
        editorial: [
          'Newsreader',
          'Georgia',
          'Cambria',
          '"Times New Roman"',
          'serif'
        ],
        mono: [
          'JetBrains Mono',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace'
        ]
      },
      boxShadow: {
        'subtle': '0 1px 2px 0 rgba(0, 0, 0, 0.03), 0 1px 3px 0 rgba(0, 0, 0, 0.04)',
        'elevated': '0 4px 6px -1px rgba(0, 0, 0, 0.04), 0 2px 4px -2px rgba(0, 0, 0, 0.03)',
        'glass': '0 8px 30px rgba(0, 0, 0, 0.05)',
      },
      borderRadius: {
        'legal': '10px',
      }
    },
  },
  plugins: [],
}
