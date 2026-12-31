import { defineConfig } from 'astro/config';

import tailwind from "tailwindcss";
import autoprefixer from "autoprefixer";
import { unified } from "@astrojs/markdown-remark";
// LaTeX and Math.
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex'

// https://astro.build/config
export default defineConfig({
  vite: { css: { postcss: { plugins: [tailwind(), autoprefixer()] } } },

  markdown: { processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }) },


    redirects: {
      '/blog/index.astro': '/en/Blog/',
    },
    prefetch: {
      prefetchAll: true,
      defaultStrategy: 'viewport'
    }

    
});