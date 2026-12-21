import React from 'react';

interface Post {
  data: {
    tags?: string[];
  };
}

interface FilterProps {
  posts: Post[];
  onTagSelect: (tag: string) => void;
  selectedTag: string;
}

const Filter: React.FC<FilterProps> = ({ posts, onTagSelect, selectedTag }) => {
  const handleTagChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    onTagSelect(event.target.value);
  };

  const tags = [...new Set(posts.reduce((allTags: string[], post) => {
    if (post.data.tags) {
      return [...allTags, ...post.data.tags];
    } else {
      return allTags;
    }
  }, []))];

  return (
    <select value={selectedTag} onChange={handleTagChange}>
      <option value="">select a category</option>
      {tags.map((tag, index) => (
        <option key={index} value={tag}>
          {tag}
        </option>
      ))}
    </select>
  );
};

export default Filter;

