import readingTime from 'reading-time';

export function remarkReadingTime() {
  return function (tree, file) {
    const text = file.value;
    const stats = readingTime(text);
    file.data.astro.frontmatter.readingTime = stats.text;
  };
}

