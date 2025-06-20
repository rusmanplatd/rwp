import React, { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { getI18nPostBySlug } from "../../data/blog/i18n-posts";
import BlogPostHeader from "../../components/blog/BlogPostHeader";
import MarkdownRenderer from "../../components/blog/MarkdownRenderer";

import { ArrowLeft } from "lucide-react";
import { SEO } from "../../components/SEO";

const BlogPostPage: React.FC = () => {
  const { t, i18n } = useTranslation(['blog']);
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const currentLanguage = i18n.language;
  
  // Get the i18n post
  const post = slug ? getI18nPostBySlug(slug, currentLanguage) : undefined;
  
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
    <div className="bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <SEO 
          title={post.title}
          description={post.excerpt}
          canonical={`/blog/${post.slug}`}
          image={post.coverImage}
          keywords={post.tags}
        />
        
        <div className="mb-8">
          <Link to="/blog" className="inline-flex items-center text-blue-600 hover:underline mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            {t('backToAllArticles')}
          </Link>
          
          <BlogPostHeader
            title={post.title}
            author={post.author}
            date={post.date}
            readTime={post.readTime}
            tags={post.tags}
            excerpt={post.excerpt}
            coverImage={post.coverImage}
          />
        </div>
        
        {post.coverImage && (
          <div className="mb-8 rounded-lg overflow-hidden">
            <img 
              src={post.coverImage} 
              alt={post.title} 
              className="w-full h-auto object-cover"
            />
          </div>
        )}
        
        <div className="prose dark:prose-invert max-w-none">
          <MarkdownRenderer content={post.content} />
        </div>
        
        <div className="mt-12 pt-8 border-t">
          <h3 className="text-2xl font-bold mb-6">{t('readMoreArticles')}</h3>
          {/* Related posts would go here */}
        </div>
      </div>
    </div>
  );
};

export default BlogPostPage; 