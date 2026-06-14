/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sidebar: {
          start: '#0F8A7B',
          end: '#1098C1',
          activeBg: 'rgba(255,255,255,0.18)',
        },
        primary: {
          accent: '#4FA8A8',
          hover: '#3D9797',
          secondary: '#7CC8C8',
          text: '#1F2937',
        },
        secondary: {
          text: '#6B7280',
          muted: '#94A3B8',
        },
        workspace: {
          bg: '#F7FBFB',
          'light-mint': '#EAF6F5',
        },
        card: {
          bg: '#FFFFFF',
        },
        border: {
          DEFAULT: '#DCEAEA',
        },
        status: {
          success: '#22C55E',
          warning: '#F59E0B',
          danger: '#EF4444',
          info: '#06B6D4', // cyan for fields
        },
        table: {
          header: '#F8FAFA',
          hover: '#F1F8F8',
        }
      },
      borderRadius: {
        'xl': '16px',
        'btn': '10px',
      },
      boxShadow: {
        'subtle': '0 2px 8px -2px rgba(31, 78, 95, 0.08), 0 4px 12px -4px rgba(31, 78, 95, 0.04)',
        'card': '0px 4px 12px rgba(0, 0, 0, 0.05)',
      },
      backgroundImage: {
        'sidebar-gradient': 'linear-gradient(145deg, #0F8A7B 0%, #1098C1 100%)',
      }
    },
  },
  plugins: [],
}
