import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { getAllI18nPosts } from "../../data/blog/i18n-posts";
import BlogList from "../../components/blog/BlogList";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { Search } from "lucide-react";
import { SEO } from "../../components/SEO";

const BlogPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const currentLanguage = i18n.language;
  
  // Use i18n posts if available, otherwise fallback to regular posts
  const allPosts = getAllI18nPosts(currentLanguage);
  const [searchTerm, setSearchTerm] = useState("");
  
  // Extract all unique tags from posts
  const allTags = Array.from(
    new Set(allPosts.flatMap(post => post.tags))
  ).sort();
  
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  
  const filteredPosts = allPosts.filter(post => {
    const matchesSearch = searchTerm === "" || 
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.author.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTag = selectedTag === null || post.tags.includes(selectedTag);
    
    return matchesSearch && matchesTag;
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <SEO 
        title={t('blog.title')}
        description={t('blog.blogSubtitle')}
        canonical="/blog"
        type="blog"
        keywords={['blog', 'articles', ...allTags]}
      />
      
      <div className="max-w-4xl mx-auto mb-12 text-center">
        <h1 className="text-4xl font-bold mb-4">{t('blog.title')}</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          {t('blog.blogSubtitle')}
        </p>
      </div>
      
      <div className="max-w-4xl mx-auto mb-8">
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <Input
            type="text"
            placeholder={t('blog.searchArticles')}
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex flex-wrap gap-2 mb-8">
          <Badge
            variant={selectedTag === null ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => setSelectedTag(null)}
          >
            {t('blog.allTags')}
          </Badge>
          {allTags.map((tag) => (
            <Badge
              key={tag}
              variant={selectedTag === tag ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => setSelectedTag(tag)}
            >
              {t(`blog.tags.${tag}`, tag)}
            </Badge>
          ))}
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto">
        <BlogList 
          posts={filteredPosts} 
          emptyMessage={t('blog.noPostsFound')}
        />
      </div>
    </div>
  );
};

export default BlogPage; 