/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {

      screens: {
        'xs': '475px',
        '3xl': '1600px',
        '4xl': '1920px',
        '5xl': '2560px',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'display': ['Playfair Display', 'serif'],
        'luxury': ['Cinzel', 'serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      colors: {
        luxury: {
          primary: 'hsl(220, 70%, 35%)',      // Deep Navy Blue
          secondary: 'hsl(45, 100%, 75%)',    // Champagne Gold
          accent: 'hsl(280, 75%, 25%)',       // Royal Purple
          success: 'hsl(140, 65%, 35%)',      // Emerald Green
          warning: 'hsl(35, 90%, 55%)',       // Sunset Orange
          error: 'hsl(0, 75%, 45%)',          // Crimson Red
          surface: 'hsl(220, 20%, 97%)',      // Off-White
          background: 'hsl(220, 30%, 2%)',    // Deep Charcoal
          glass: 'rgba(255, 255, 255, 0.1)',
          'glass-border': 'rgba(255, 255, 255, 0.2)',
          'glass-hover': 'rgba(255, 255, 255, 0.2)',
          // Enhanced luxury palette
          'navy': 'hsl(220, 70%, 25%)',
          'gold': 'hsl(45, 100%, 75%)',
          'platinum': 'hsl(220, 10%, 85%)',
          'diamond': 'hsl(220, 5%, 95%)',
        },
        // Premium gradients
        premium: {
          'blue-gold': 'linear-gradient(135deg, hsl(220, 70%, 35%) 0%, hsl(45, 100%, 75%) 100%)',
          'purple-gold': 'linear-gradient(135deg, hsl(280, 75%, 25%) 0%, hsl(45, 100%, 75%) 100%)',
          'dark-gold': 'linear-gradient(135deg, hsl(220, 30%, 2%) 0%, hsl(45, 100%, 75%) 100%)',
          'luxury-sunset': 'linear-gradient(135deg, hsl(220, 70%, 35%) 0%, hsl(280, 75%, 25%) 50%, hsl(45, 100%, 75%) 100%)',
          'premium-mesh': 'radial-gradient(circle at 30% 40%, rgba(45, 100%, 75%, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(220, 70%, 35%, 0.3) 0%, transparent 50%), radial-gradient(circle at 40% 80%, rgba(280, 75%, 25%, 0.3) 0%, transparent 50%)',
        }
      },
      backgroundImage: {
        'luxury-gradient': 'linear-gradient(135deg, hsl(220, 70%, 35%) 0%, hsl(280, 75%, 25%) 100%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
        'premium-gradient': 'linear-gradient(135deg, hsl(45, 100%, 75%) 0%, hsl(220, 70%, 35%) 100%)',
        'mesh-gradient': 'radial-gradient(circle at 25% 25%, rgba(45, 100%, 75%, 0.15) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(220, 70%, 35%, 0.15) 0%, transparent 50%)',
        'hero-pattern': 'linear-gradient(135deg, rgba(45, 100%, 75%, 0.1) 0%, transparent 25%), linear-gradient(225deg, rgba(220, 70%, 35%, 0.1) 0%, transparent 25%), linear-gradient(45deg, rgba(280, 75%, 25%, 0.1) 0%, transparent 25%)',
      },
      boxShadow: {
        'luxury': '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.1)',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37), inset 0 1px 0 0 rgba(255, 255, 255, 0.1)',
        'premium': '0 20px 40px -12px rgba(0, 0, 0, 0.5), 0 0 20px rgba(45, 100%, 75%, 0.3)',
        'hover-lift': '0 30px 60px -12px rgba(0, 0, 0, 0.3), 0 0 30px rgba(45, 100%, 75%, 0.2)',
        'inner-glow': 'inset 0 2px 4px 0 rgba(45, 100%, 75%, 0.1)',
        'floating': '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      },
      backdropBlur: {
        'luxury': '20px',
        'premium': '30px',
        'extreme': '40px',
      },
      // Enhanced animations
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'fade-in-down': 'fadeInDown 0.6s ease-out',
        'fade-in-left': 'fadeInLeft 0.6s ease-out',
        'fade-in-right': 'fadeInRight 0.6s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'slide-down': 'slideDown 0.4s ease-out',
        'shimmer': 'shimmer 2s infinite',
        'float': 'float 3s ease-in-out infinite',
        'float-delayed': 'float 3s ease-in-out infinite 1.5s',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'luxury-pulse': 'luxuryPulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-gentle': 'bounceGentle 2s infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
        'sway': 'sway 3s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        fadeInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        sway: {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(5px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(45, 100%, 75%, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(45, 100%, 75%, 0.8)' },
        },
        luxuryPulse: {
          '0%, 100%': { 
            opacity: '1',
            transform: 'scale(1)',
            boxShadow: '0 0 20px rgba(45, 100%, 75%, 0.3)'
          },
          '50%': { 
            opacity: '0.8',
            transform: 'scale(1.02)',
            boxShadow: '0 0 40px rgba(45, 100%, 75%, 0.6)'
          },
        },
      },
      borderRadius: {
        'luxury': '1rem',
        'premium': '1.5rem',
        'ultra': '2rem',
        'mega': '3rem',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '112': '28rem',
        '128': '32rem',
        '144': '36rem',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
      // Container queries support
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '2rem',
          lg: '4rem',
          xl: '5rem',
          '2xl': '6rem',
        },
      },
    },
  },
  plugins: [
    // @tailwindcss/forms - temporarily disabled
    // @tailwindcss/typography - temporarily disabled  
    // @tailwindcss/aspect-ratio - temporarily disabled
    function({ addUtilities, addComponents }) {
      const newUtilities = {
        // Enhanced glassmorphism utilities
        '.glass': {
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
        },
        '.glass-dark': {
          background: 'rgba(0, 0, 0, 0.2)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        },
        '.glass-luxury': {
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(30px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: 'inset 0 1px 0 0 rgba(255, 255, 255, 0.1)',
        },
        '.glass-premium': {
          background: 'rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(40px)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
        },
        // Text gradients
        '.text-luxury': {
          background: 'linear-gradient(135deg, hsl(45, 100%, 75%) 0%, hsl(220, 70%, 35%) 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        },
        '.text-premium': {
          background: 'linear-gradient(135deg, hsl(280, 75%, 25%) 0%, hsl(45, 100%, 75%) 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        },
        '.text-platinum': {
          background: 'linear-gradient(135deg, hsl(220, 10%, 85%) 0%, hsl(45, 100%, 75%) 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        },
        // Enhanced hover effects
        '.hover-lift': {
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        },
        '.hover-lift:hover': {
          transform: 'translateY(-8px) scale(1.02)',
          boxShadow: '0 30px 60px -12px rgba(0, 0, 0, 0.3), 0 0 30px rgba(45, 100%, 75%, 0.2)',
        },
        '.hover-glow': {
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        },
        '.hover-glow:hover': {
          boxShadow: '0 0 30px rgba(45, 100%, 75%, 0.6), 0 0 60px rgba(45, 100%, 75%, 0.3)',
        },
        // Shimmer and animation effects
        '.shimmer': {
          background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent)',
          backgroundSize: '200% 100%',
          animation: 'shimmer 2s infinite',
        },
        '.luxury-border': {
          border: '1px solid',
          borderImage: 'linear-gradient(135deg, hsl(45, 100%, 75%), hsl(220, 70%, 35%)) 1',
        },
        // Touch-friendly utilities
        '.touch-manipulation': {
          touchAction: 'manipulation',
        },
        '.no-tap-highlight': {
          WebkitTapHighlightColor: 'transparent',
        },
        // Modern scrollbar
        '.scrollbar-thin': {
          scrollbarWidth: 'thin',
          scrollbarColor: 'rgba(255, 255, 255, 0.3) transparent',
        },
        '.scrollbar-thin::-webkit-scrollbar': {
          width: '6px',
        },
        '.scrollbar-thin::-webkit-scrollbar-track': {
          background: 'transparent',
        },
        '.scrollbar-thin::-webkit-scrollbar-thumb': {
          backgroundColor: 'rgba(255, 255, 255, 0.3)',
          borderRadius: '3px',
        },
      }
      
      const newComponents = {
        '.btn-luxury': {
          '@apply px-6 py-3 bg-luxury-gradient text-white font-semibold rounded-luxury shadow-luxury hover:shadow-premium hover:scale-105 transition-all duration-300': {},
        },
        '.btn-glass': {
          '@apply px-6 py-3 glass-luxury text-luxury-secondary font-semibold rounded-luxury hover:bg-luxury-glass-hover transition-all duration-300': {},
        },
        '.card-luxury': {
          '@apply glass-luxury rounded-premium p-6 hover-lift': {},
        },
        '.input-luxury': {
          '@apply glass-dark border-luxury-glass-border text-luxury-diamond placeholder-luxury-platinum rounded-luxury px-4 py-3 focus:border-luxury-secondary focus:ring-2 focus:ring-luxury-secondary/20': {},
        },
      }
      
      addUtilities(newUtilities)
      addComponents(newComponents)
    }
  ],
}
