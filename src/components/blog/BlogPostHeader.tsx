import React from "react";
import { useTranslation } from "react-i18next";
import { Badge } from "../ui/badge";
import { Calendar, Clock, User } from "lucide-react";

interface BlogPostHeaderProps {
  title: string;
  author: string;
  date: string;
  readTime: string;
  tags: string[];
  excerpt?: string;
  coverImage?: string;
}

const BlogPostHeader: React.FC<BlogPostHeaderProps> = ({ 
  title, 
  author, 
  date, 
  readTime, 
  tags,
  excerpt,
  coverImage
}) => {
  const { t } = useTranslation(['blog']);
  
  return (
    <div className="mb-8">
      <div className="mb-4">
        <div className="flex flex-wrap gap-2 mb-3">
          {tags.map((tag, index) => (
            <Badge key={index} variant="secondary">
              {t(`tags.${tag}`, tag)}
            </Badge>
          ))}
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-4">{title}</h1>
        {excerpt && (
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
            {excerpt}
          </p>
        )}
      </div>
      
      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-6">
        <div className="flex items-center gap-1">
          <User className="h-4 w-4" />
          <span title={t('author')}>{author}</span>
        </div>
        <div className="flex items-center gap-1">
          <Calendar className="h-4 w-4" />
          <span title={t('date')}>{new Date(date).toLocaleDateString()}</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock className="h-4 w-4" />
          <span title={t('readTime')}>{readTime}</span>
        </div>
      </div>
      
      {coverImage && (
        <div className="h-80 overflow-hidden rounded-lg mb-8">
          <img
            src={coverImage}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
    </div>
  );
};

export default BlogPostHeader; 