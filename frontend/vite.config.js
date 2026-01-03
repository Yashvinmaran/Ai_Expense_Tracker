import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react({
      // Enable JSX in .js files for mixed JS/JSX files
      jsxRuntime: 'automatic',
      jsxImportSource: 'react',
      // React Fast Refresh
      fastRefresh: true,
      // Enable React DevTools
      devTools: true,
    })
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
      '@/components': resolve(__dirname, './src/components'),
      '@/pages': resolve(__dirname, './src/pages'),
      '@/hooks': resolve(__dirname, './src/hooks'),
      '@/services': resolve(__dirname, './src/services'),
      '@/utils': resolve(__dirname, './src/utils'),
      '@/context': resolve(__dirname, './src/context'),
      '@/types': resolve(__dirname, './src/types'),
      '@/data': resolve(__dirname, './src/data')
    }
  },
  server: {
    port: 5173,
    host: true,
    open: true,
    cors: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8080', // API Gateway
        changeOrigin: true,
        secure: false,
      },
      '/auth': {
        target: 'http://localhost:8080', // API Gateway (routes to auth-service)
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/auth/, '/api/auth'),
      },
      '/expenses': {
        target: 'http://localhost:8080', // API Gateway (routes to expense-service)
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/expenses/, '/api/expenses'),
      },
      '/budgets': {
        target: 'http://localhost:8080', // API Gateway (routes to budget-service)
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/budgets/, '/api/budgets'),
      },
      '/profiles': {
        target: 'http://localhost:8080', // API Gateway (routes to profile-service)
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/profiles/, '/api/profiles'),
      },
      '/analytics': {
        target: 'http://localhost:8080', // API Gateway (routes to analytics-service)
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/analytics/, '/api/analytics'),
      },
      '/ai': {
        target: 'http://localhost:8080', // API Gateway (routes to ai-service)
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/ai/, '/api/ai'),
      },
      '/notifications': {
        target: 'http://localhost:8080', // API Gateway (routes to notification-service)
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/notifications/, '/api/notifications'),
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    minify: 'esbuild',
    target: 'esnext',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
          charts: ['recharts'],
          animations: ['framer-motion'],
          utils: ['axios'],
          forms: ['react-hook-form', '@hookform/resolvers', 'yup'],
          ui: ['lucide-react', 'clsx', 'tailwind-merge'],
          query: ['@tanstack/react-query'],
          state: ['zustand'],
          notifications: ['react-hot-toast'],
          utils_ext: ['date-fns', 'react-dropzone']
        }
      }
    },
    chunkSizeWarningLimit: 1000,
    // Enable modern features
    cssMinify: true,
    reportCompressedSize: true,
    // Optimize dependencies
    commonjsOptions: {
      transformMixedEsModules: true
    }
  },
  optimizeDeps: {
    include: [
      'react', 
      'react-dom', 
      'react-router-dom', 
      'framer-motion',
      'axios',
      'clsx',
      'tailwind-merge',
      '@tanstack/react-query',
      'zustand',
      'react-hot-toast',
      'date-fns'
    ],
    exclude: ['@vite/client', '@vite/env']
  },
  define: {
    __VITE_VERSION__: JSON.stringify(process.env.npm_package_version),
    __API_URL__: JSON.stringify(process.env.VITE_API_URL || 'http://localhost:8080'),
    __WS_URL__: JSON.stringify(process.env.VITE_WS_URL || 'ws://localhost:8080'),
    __AUTH_SERVICE_URL__: JSON.stringify(process.env.VITE_AUTH_SERVICE_URL || 'http://localhost:8081'),
    __EXPENSE_SERVICE_URL__: JSON.stringify(process.env.VITE_EXPENSE_SERVICE_URL || 'http://localhost:8082'),
    __BUDGET_SERVICE_URL__: JSON.stringify(process.env.VITE_BUDGET_SERVICE_URL || 'http://localhost:8083'),
    __PROFILE_SERVICE_URL__: JSON.stringify(process.env.VITE_PROFILE_SERVICE_URL || 'http://localhost:8084'),
    __ANALYTICS_SERVICE_URL__: JSON.stringify(process.env.VITE_ANALYTICS_SERVICE_URL || 'http://localhost:8085'),
    __AI_SERVICE_URL__: JSON.stringify(process.env.VITE_AI_SERVICE_URL || 'http://localhost:8086'),
    __NOTIFICATION_SERVICE_URL__: JSON.stringify(process.env.VITE_NOTIFICATION_SERVICE_URL || 'http://localhost:8087'),
  },
  // Vite 6 new features
  experimental: {
    renderBuiltUrl(filename, { hostType }) {
      if (hostType === 'js') {
        return { relative: true }
      } else {
        return { absolute: true }
      }
    }
  },
  // CSS Configuration
  css: {
    devSourcemap: true,
    modules: {
      localsConvention: 'camelCase'
    }
  }
})
