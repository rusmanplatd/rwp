export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  content: string;
  coverImage: string;
  tags: string[];
  readTime: string;
}

export interface I18nBlogPost {
  id: string;
  slug: string;
  translations: {
    en: {
      title: string;
      excerpt: string;
      content: string;
    },
    id: {
      title: string;
      excerpt: string;
      content: string;
    }
  };
  author: string;
  date: string;
  coverImage: string;
  tags: string[];
  readTime: {
    en: string;
    id: string;
  };
} 