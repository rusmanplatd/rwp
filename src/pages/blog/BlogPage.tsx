import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { getAllI18nPosts } from "../../data/blog/i18n-posts";
import BlogList from "../../components/blog/BlogList";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { Search } from "lucide-react";
import { SEO } from "../../components/SEO";

const BlogPage: React.FC = () => {
  const { t, i18n } = useTranslation(['blog']);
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
    <div className="container mx-auto px-4 py-8">
      <SEO 
        title={t('title')}
        description={t('blogSubtitle')}
        canonical="/blog"
        keywords={['blog', 'articles', 'web development']}
      />
      
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{t('title')}</h1>
        <p className="text-gray-600 dark:text-gray-300">{t('blogSubtitle')}</p>
      </div>
      
      <div className="mb-8">
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <Input 
            type="text"
            placeholder={t('searchArticles')}
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge 
            variant={selectedTag === null ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => setSelectedTag(null)}
          >
            {t('allTags')}
          </Badge>
          {allTags.map(tag => (
            <Badge 
              key={tag}
              variant={selectedTag === tag ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => setSelectedTag(tag)}
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>
      
      {filteredPosts.length > 0 ? (
        <BlogList posts={filteredPosts} />
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-300">{t('noPostsFound')}</p>
        </div>
      )}
    </div>
  );
};

export default BlogPage; 