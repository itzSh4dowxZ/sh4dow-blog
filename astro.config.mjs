import { satteri } from '@astrojs/markdown-satteri';
import { defineConfig } from 'astro/config';

function checkLink(node) {
  const url = URL.parse(node.url, 'https://blog.invalid/');
  if (!url || !['http:', 'https:'].includes(url.protocol)) {
    throw new Error('Usa enlaces Markdown relativos o con protocolo HTTP o HTTPS.');
  }
}

const markdown = satteri({
  mdastPlugins: [{
    name: 'public-markdown',
    html() {
      throw new Error('El contenido público solo admite Markdown sin HTML incrustado.');
    },
    link: checkLink,
    definition: checkLink,
  }],
  hastPlugins: [{
    name: 'local-markdown-images',
    element: {
      filter: ['img'],
      visit(node) {
        const { src, alt } = node.properties ?? {};
        if (typeof src !== 'string' || !/^(?:\.\/)?(?:[\w-]+\/)*[\w.-]+\.(?:png|jpe?g|webp|gif|avif)$/i.test(src)) {
          throw new Error('Usa una imagen local del artículo con nombre y ruta relativos.');
        }
        if (typeof alt !== 'string' || !alt.trim()) {
          throw new Error('Añade un texto alternativo a la imagen del artículo.');
        }
      },
    },
  }, {
    name: 'keyboard-scroll',
    element: {
      filter: ['pre', 'table'],
      visit(node, context) {
        context.setProperty(node, 'tabIndex', 0);
      },
    },
  }],
});

export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || undefined,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  markdown: { processor: markdown, syntaxHighlight: false },
});
