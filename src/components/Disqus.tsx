import { DiscussionEmbed } from 'disqus-react';

interface DisqusProps {
  url: string;
  identifier: string;
  title: string;
}

const Disqus: React.FC<DisqusProps> = ({ url, identifier, title }) => {
  const disqusConfig = {
    url,
    identifier,
    title,
  };

  return <DiscussionEmbed shortname="braunage" config={disqusConfig} />;
};

export default Disqus;

