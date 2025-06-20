import React, { useEffect } from 'react';
import { Head, Meta, Link, OpenGraph, useHead } from '@/lib/head';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  image?: string;
  type?: 'website' | 'article' | 'blog';
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
  keywords?: string[];
  children?: React.ReactNode;
}

export function SEO({
  title = 'Default Site Title',
  description = 'Default site description for SEO and social sharing',
  canonical,
  image = '/images/default-og-image.jpg',
  type = 'website',
  author,
  publishedTime,
  modifiedTime,
  keywords = [],
  children,
}: SEOProps) {
  const { addTag, removeTag } = useHead();
  const siteUrl = window.location.origin;
  const url = canonical ? `${siteUrl}${canonical}` : window.location.href;
  const imageUrl = image.startsWith('http') ? image : `${siteUrl}${image}`;
  
  // Add dynamic meta tags that need cleanup
  useEffect(() => {
    // Store all tag IDs for cleanup
    const tagIds: string[] = [];
    
    // Keywords
    if (keywords.length > 0) {
      tagIds.push(addTag({
        type: 'meta',
        props: { name: 'keywords', content: keywords.join(', ') }
      }));
    }
    
    // Article specific tags
    if (type === 'article' && author) {
      tagIds.push(addTag({
        type: 'meta',
        props: { property: 'article:author', content: author }
      }));
    }
    
    if (type === 'article' && publishedTime) {
      tagIds.push(addTag({
        type: 'meta',
        props: { property: 'article:published_time', content: publishedTime }
      }));
    }
    
    if (type === 'article' && modifiedTime) {
      tagIds.push(addTag({
        type: 'meta',
        props: { property: 'article:modified_time', content: modifiedTime }
      }));
    }
    
    // Cleanup function to remove all tags when component unmounts
    return () => {
      tagIds.forEach(id => removeTag(id));
    };
  }, [keywords, type, author, publishedTime, modifiedTime, addTag, removeTag]);
  
  return (
    <Head title={title}>
      {/* Basic Meta Tags */}
      <Meta name="description" content={description} />
      <Link rel="canonical" href={url} />
      
      {/* Open Graph / Facebook */}
      <OpenGraph property="og:type" content={type} />
      <OpenGraph property="og:url" content={url} />
      <OpenGraph property="og:title" content={title} />
      <OpenGraph property="og:description" content={description} />
      <OpenGraph property="og:image" content={imageUrl} />
      
      {/* Twitter */}
      <Meta name="twitter:card" content="summary_large_image" />
      <Meta name="twitter:url" content={url} />
      <Meta name="twitter:title" content={title} />
      <Meta name="twitter:description" content={description} />
      <Meta name="twitter:image" content={imageUrl} />
      
      {children}
    </Head>
  );
} 