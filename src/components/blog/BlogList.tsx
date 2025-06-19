import React from "react";
import { useTranslation } from "react-i18next";
import BlogCard from "./BlogCard";
import type { BlogPost } from "../../data/blog/i18n-posts";

interface BlogListProps {
  posts: BlogPost[];
  emptyMessage?: string;
}

const BlogList: React.FC<BlogListProps> = ({ 
  posts, 
  emptyMessage
}) => {
  const { t } = useTranslation(['blog']);
  const defaultEmptyMessage = t('noPostsFound');
  
  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400">{emptyMessage || defaultEmptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  );
};

export default BlogList; 