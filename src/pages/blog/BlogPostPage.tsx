import React, { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { getPostBySlug } from "../../data/blog/posts";
import { getI18nPostBySlug } from "../../data/blog/i18n-posts";
import BlogPostHeader from "../../components/blog/BlogPostHeader";
import MarkdownRenderer from "../../components/blog/MarkdownRenderer";
import { Button } from "../../components/ui/button";
import { ArrowLeft } from "lucide-react";
import { SEO } from "../../components/SEO";

const BlogPostPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const currentLanguage = i18n.language;
  
  // Try to get the i18n post first, if not available, fallback to regular post
  const post = slug ? getI18nPostBySlug(slug, currentLanguage) || getPostBySlug(slug) : undefined;
  
  useEffect(() => {
    // Scroll to top when post changes
    window.scrollTo(0, 0);
    
    // If post not found, redirect to blog page
    if (!post && slug) {
      navigate("/blog", { replace: true });
    }
  }, [post, slug, navigate]);
  
  if (!post) {
    return null; // Will redirect via useEffect
  }
  
  return (
    <div className="container mx-auto px-4 py-12">
      <SEO 
        title={post.title}
        description={post.excerpt}
        canonical={`/blog/${post.slug}`}
        image={post.coverImage || undefined}
        type="article"
        author={post.author}
        publishedTime={new Date(post.date).toISOString()}
        keywords={['blog', 'article', ...post.tags]}
      />
      
      <div className="max-w-4xl mx-auto">
        <Link to="/blog" className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline mb-8">
          <ArrowLeft className="mr-2 h-4 w-4" />
          {t('blog.backToAllArticles')}
        </Link>
        
        <BlogPostHeader post={post} />
        
        <div className="mb-12">
          <MarkdownRenderer content={post.content} />
        </div>
        
        <hr className="my-12 border-gray-200 dark:border-gray-700" />
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h3 className="text-lg font-semibold mb-1">{t('blog.writtenBy')} {post.author}</h3>
            <p className="text-gray-600 dark:text-gray-400">
              {t('blog.publishedOn')} {new Date(post.date).toLocaleDateString()}
            </p>
          </div>
          
          <Button asChild>
            <Link to="/blog">
              {t('blog.readMoreArticles')}
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BlogPostPage; 