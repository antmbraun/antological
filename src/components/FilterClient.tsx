'use client';

import React, { useEffect, useState } from 'react';
import Filter from './Filter';

interface Post {
  data: {
    tags?: string[];
  };
}

interface FilterClientProps {
  posts: Post[];
  initialTag?: string;
}

const FilterClient: React.FC<FilterClientProps> = ({ posts, initialTag = '' }) => {
  const [selectedTag, setSelectedTag] = useState(initialTag);

  useEffect(() => {
    const tagForURL = selectedTag.replace(/\s+/g, '-');
    if (selectedTag) {
      window.history.replaceState({}, '', `?tag=${tagForURL}`);
    } else {
      window.history.replaceState({}, '', '/');
    }

    const articles = document.querySelectorAll('.post-list-item');
    articles.forEach((article) => {
      const articleTags = article.getAttribute('data-tags') || '';
      const li = article.parentElement as HTMLElement;
      if (!selectedTag || articleTags.includes(selectedTag)) {
        li.style.display = '';
      } else {
        li.style.display = 'none';
      }
    });
  }, [selectedTag]);

  return <Filter posts={posts} onTagSelect={setSelectedTag} selectedTag={selectedTag} />;
};

export default FilterClient;

