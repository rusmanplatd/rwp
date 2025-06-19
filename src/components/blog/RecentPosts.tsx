import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { getRecentI18nPosts } from "../../data/blog/i18n-posts";
import { ArrowRight } from "lucide-react";
import BlogCard from "./BlogCard";

interface RecentPostsProps {
  count?: number;
  title?: string;
  viewAllLabel?: string;
  className?: string;
}

const RecentPosts: React.FC<RecentPostsProps> = ({
  count = 3,
  title,
  viewAllLabel,
  className = "py-16 bg-gray-50 dark:bg-gray-900"
}) => {
  const { t, i18n } = useTranslation();
  const currentLanguage = i18n.language;
  
  // Try to use i18n posts first, fallback to regular posts if needed
  const recentPosts = getRecentI18nPosts(count, currentLanguage);

  return (
    <section className={className}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">{title || t('blog.recentPosts')}</h2>
          <Link 
            to="/blog" 
            className="text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center"
          >
            {viewAllLabel || t('blog.viewAllPosts')}
            <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentPosts; 