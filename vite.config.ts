import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(), 
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'masked-icon.svg'],
      manifest: {
        name: 'RWP Application',
        short_name: 'RWP',
        description: 'RWP Progressive Web App',
        theme_color: '#ffffff',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      },
      workbox: {
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365 // 1 year
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          },
          {
            urlPattern: /\.(?:png|jpg|jpeg|svg|gif)$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'images-cache',
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 * 60 * 24 * 30 // 30 days
              }
            }
          },
          {
            urlPattern: /\.(?:js|css)$/,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'static-resources',
              expiration: {
                maxEntries: 30,
                maxAgeSeconds: 60 * 60 * 24 * 7 // 1 week
              }
            }
          }
        ]
      }
    })
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    chunkSizeWarningLimit: 500,
    // rollupOptions: {
    //   output: {
    //     manualChunks: (id) => {
    //       // React vendor chunk
    //       if (id.includes('node_modules/react') || 
    //           id.includes('node_modules/react-dom') || 
    //           id.includes('node_modules/react-router-dom')) {
    //         return 'react-vendor';
    //       }
          
    //       // i18n vendor chunk
    //       if (id.includes('node_modules/i18next') || 
    //           id.includes('node_modules/react-i18next')) {
    //         return 'i18n-vendor';
    //       }
          
    //       // UI components chunk
    //       if (id.includes('/components/ui/')) {
    //         return 'ui-components';
    //       }
          
    //       // Split blog components into smaller chunks
    //       if (id.includes('/components/blog/BlogCard') || 
    //           id.includes('/components/blog/BlogList') ||
    //           id.includes('/components/blog/RecentPosts')) {
    //         return 'blog-list';
    //       }
          
    //       if (id.includes('/components/blog/BlogPostHeader')) {
    //         return 'blog-header';
    //       }
          
    //       if (id.includes('/components/blog/CodeBlock') || 
    //           id.includes('/components/blog/MarkdownRenderer')) {
    //         return 'blog-markdown';
    //       }
          
    //       // Markdown-related dependencies
    //       if (id.includes('node_modules/react-markdown') || 
    //           id.includes('node_modules/rehype') || 
    //           id.includes('node_modules/remark') ||
    //           id.includes('node_modules/unified') ||
    //           id.includes('node_modules/micromark')) {
    //         return 'markdown-vendor';
    //       }
          
    //       // Syntax highlighting libraries
    //       if (id.includes('node_modules/shiki') || 
    //           id.includes('node_modules/highlight') ||
    //           id.includes('node_modules/prism')) {
    //         return 'syntax-highlight';
    //       }
          
    //       // Lucide icons
    //       if (id.includes('node_modules/lucide-react')) {
    //         return 'lucide';
    //       }
    //     }
    //   }
    // }
  }
})