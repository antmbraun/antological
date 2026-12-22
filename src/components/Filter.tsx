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
  }, []))].sort((a, b) => a.localeCompare(b));

  return (
    <div className="tag-filter">
      <label htmlFor="tag-filter">Filter</label>
      <select
        id="tag-filter"
        value={selectedTag}
        onChange={handleTagChange}
        className={selectedTag ? 'has-value' : undefined}
      >
        <option value="">All categories</option>
        {tags.map((tag) => (
          <option key={tag} value={tag}>
            {tag}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Filter;

