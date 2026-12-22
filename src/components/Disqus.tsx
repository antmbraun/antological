import { useEffect, useState } from 'react';
import { DiscussionEmbed } from 'disqus-react';

interface DisqusProps {
  url: string;
  identifier: string;
  title: string;
}

const getTheme = () =>
  typeof document === 'undefined' ? 'light' : document.documentElement.dataset.theme || 'light';

const Disqus: React.FC<DisqusProps> = ({ url, identifier, title }) => {
  // Disqus picks its light or dark look from the page colors when it loads,
  // so remount it whenever the site theme changes.
  const [theme, setTheme] = useState(getTheme);

  useEffect(() => {
    const observer = new MutationObserver(() => setTheme(getTheme()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  const disqusConfig = {
    url,
    identifier,
    title,
  };

  return (
    <section className="comments" aria-label="Comments">
      <DiscussionEmbed key={theme} shortname="braunage" config={disqusConfig} />
    </section>
  );
};

export default Disqus;
