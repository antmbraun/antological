import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

function calculateImportPath(relativePath, imageName) {
  // Calculate relative path from content file to assets
  // File location: src/content/blog/adventures/climbing-illimani/file.mdx
  // Image location: src/assets/blog/adventures/climbing-illimani/image.jpeg
  // relativePath = "adventures/climbing-illimani"
  // Need to go up: climbing-illimani -> adventures -> blog -> content -> src (4 levels)
  // Depth = number of slashes in relativePath + 3 (for blog, content, and src)
  const depth = (relativePath.match(/\//g) || []).length + 3;
  const upPath = '../'.repeat(depth);
  return `${upPath}assets/blog/${relativePath}/${imageName}`;
}

async function addImageImports() {
  const contentDir = join(__dirname, '../src/content/blog');
  const { glob } = await import('glob');
  const files = await glob('**/*.mdx', { cwd: contentDir });
  
  for (const file of files) {
    const filePath = join(contentDir, file);
    let content = readFileSync(filePath, 'utf-8');
    const relativePath = dirname(file).replace(/^\.\//, '');
    
    // Fix existing import paths first
    const importRegex = /import\s+(\w+)\s+from\s+["']([^"']+)["'];/g;
    let hasChanges = false;
    content = content.replace(importRegex, (match, importName, oldPath) => {
      // Check if this is an asset import that needs fixing
      if (oldPath.includes('assets/blog/')) {
        // Extract image name from old path
        const imageNameMatch = oldPath.match(/[^/]+\.(jpeg|jpg|png)$/);
        if (imageNameMatch) {
          const imageName = imageNameMatch[0];
          const newPath = calculateImportPath(relativePath, imageName);
          if (newPath !== oldPath) {
            hasChanges = true;
            return `import ${importName} from "${newPath}";`;
          }
        }
      }
      return match;
    });
    
    // Find all Image tags that haven't been converted yet
    const imageRegex = /<Image\s+src=["']\.\/([^"']+)["']/g;
    const images = [];
    let match;
    
    while ((match = imageRegex.exec(content)) !== null) {
      const imageName = match[1];
      const importPath = calculateImportPath(relativePath, imageName);
      const importName = `img${images.length}`;
      
      images.push({ importName, importPath, imageName, match: match[0] });
    }
    
    if (images.length > 0 || hasChanges) {
      // Add imports after frontmatter if we have new ones
      const frontmatterEnd = content.indexOf('---', 3);
      if (frontmatterEnd !== -1) {
        const afterFrontmatter = frontmatterEnd + 3;
        let newContent = content;
        
        if (images.length > 0) {
          const imports = images.map(({ importName, importPath }) => 
            `import ${importName} from "${importPath}";`
          ).join('\n');
          
          // Check if imports already exist
          const existingImports = content.substring(afterFrontmatter).match(/^import\s+/m);
          if (existingImports) {
            // Insert before first import
            const firstImportIndex = content.indexOf('import ', afterFrontmatter);
            newContent = content.substring(0, firstImportIndex) + imports + '\n' + content.substring(firstImportIndex);
          } else {
            newContent = content.substring(0, afterFrontmatter) + '\n\n' + imports + '\n\n' + content.substring(afterFrontmatter);
          }
          
          // Replace Image tags with BlogImage using imported images
          images.forEach(({ importName, imageName }) => {
            const imageTagRegex = new RegExp(`<Image\\s+src=["']\\./${imageName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']([^>]*)\\/>`, 'g');
            newContent = newContent.replace(imageTagRegex, (fullMatch, attrs) => {
              // Extract alt and title from attrs
              const altMatch = attrs.match(/alt=["']([^"']*)["']/);
              const titleMatch = attrs.match(/title=["']([^"']*)["']/);
              const alt = altMatch ? altMatch[1] : '';
              const title = titleMatch ? titleMatch[1] : '';
              
              return `<BlogImage src={${importName}} alt="${alt}"${title ? ` title="${title}"` : ''} />`;
            });
          });
        }
        
        writeFileSync(filePath, newContent, 'utf-8');
        console.log(`Updated ${file}${images.length > 0 ? ` with ${images.length} new image imports` : ''}${hasChanges ? ' (fixed import paths)' : ''}`);
      }
    }
  }
}

addImageImports().catch(console.error);

