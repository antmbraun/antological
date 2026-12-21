import { visit } from 'unist-util-visit';

export function remarkImage() {
  return function (tree) {
    // Transform Image tags to BlogImage component
    // Imports are handled by the add-image-imports script
    visit(tree, 'mdxJsxFlowElement', (node) => {
      if (node.name === 'Image') {
        node.name = 'BlogImage';
      }
    });
    
    // Also handle HTML Image tags (fallback)
    visit(tree, 'html', (node) => {
      if (node.value && node.value.includes('<Image')) {
        const imageMatch = node.value.match(/<Image\s+src=["']([^"']+)["']\s+alt=["']([^"']*)["'](?:\s+title=["']([^"']*)["'])?\s*\/>/);
        if (imageMatch) {
          let [, src, alt, title] = imageMatch;
          // If it's already using BlogImage, skip
          if (!node.value.includes('BlogImage')) {
            const titleAttr = title ? ` title="${title.replace(/"/g, '&quot;')}"` : '';
            node.value = node.value.replace(
              /<Image\s+src=["']([^"']+)["']\s+alt=["']([^"']*)["'](?:\s+title=["']([^"']*)["'])?\s*\/>/,
              `<BlogImage src={$1} alt="${alt.replace(/"/g, '&quot;')}"${titleAttr} />`
            );
          }
        }
      }
    });
  };
}

