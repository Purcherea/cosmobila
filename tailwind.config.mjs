/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      // ---- Paletă scandinavă: caldă, luminoasă, minimalistă ----
      colors: {
        // Fundaluri — alb murdar & bejuri calde
        bone: '#FAF8F3',   // alb murdar de bază
        cream: '#F4EFE6',  // crem cald
        sand: '#EAE1D2',   // bej cald
        linen: '#DFD4C0',  // bej mai profund
        // Accente lemn natural
        oak: '#C8A570',    // stejar
        ash: '#DCC9A8',    // frasin (lemn deschis)
        clay: '#B2906B',   // tan/lut cald (accent principal)
        // Griuri pastelate
        stone: '#B9B3A7',
        fog: '#D2CDC3',
        // Text — negru cald, nu pur
        ink: '#2B2823',
        graphite: '#494339',
        mist: '#796F5E',   // text secundar
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      maxWidth: {
        content: '76rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        soft: '0 2px 24px -8px rgba(43, 40, 35, 0.12)',
        lift: '0 18px 48px -20px rgba(43, 40, 35, 0.30)',
      },
      transitionTimingFunction: {
        gentle: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slow-zoom': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.06)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
        'slow-zoom': 'slow-zoom 18s ease-out forwards',
      },
    },
  },
  plugins: [],
};
