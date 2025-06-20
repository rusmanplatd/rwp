import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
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