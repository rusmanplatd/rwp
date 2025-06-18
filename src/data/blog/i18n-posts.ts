import type { BlogPost } from './posts';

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

export const i18nBlogPosts: I18nBlogPost[] = [
  {
    id: "1",
    slug: "getting-started-with-react-hooks",
    translations: {
      en: {
        title: "Getting Started with React Hooks",
        excerpt: "Learn how to use React Hooks to simplify your functional components and manage state effectively.",
        content: `
# Getting Started with React Hooks

React Hooks were introduced in React 16.8 as a way to use state and other React features without writing a class. They allow you to "hook into" React state and lifecycle features from function components.

## Why Hooks?

Before Hooks, if you needed state in a component, you had to use a class component. This led to complex component hierarchies and made it difficult to reuse stateful logic between components.

Hooks solve these problems by:

- Allowing you to reuse stateful logic without changing your component hierarchy
- Organizing related code together in a single component
- Using functions instead of classes (which can be confusing with 'this')

## Basic Hooks

### useState

The \`useState\` hook lets you add state to functional components:

\`\`\`jsx
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\`

### useEffect

The \`useEffect\` hook lets you perform side effects in function components:

\`\`\`jsx
import React, { useState, useEffect } from 'react';

function Example() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = \`You clicked \${count} times\`;
  });

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\`

### useContext

The \`useContext\` hook lets you subscribe to React context without introducing nesting:

\`\`\`jsx
import React, { useContext } from 'react';
import { ThemeContext } from './theme-context';

function ThemedButton() {
  const theme = useContext(ThemeContext);
  return (
    <button style={{ background: theme.background, color: theme.foreground }}>
      I am styled by theme context!
    </button>
  );
}
\`\`\`

## Custom Hooks

One of the best features of Hooks is that you can create your own to extract component logic into reusable functions.

\`\`\`jsx
import { useState, useEffect } from 'react';

function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  return width;
}

function MyResponsiveComponent() {
  const width = useWindowWidth();
  return (
    <div>
      {width > 768 ? 'Desktop' : 'Mobile'} view
    </div>
  );
}
\`\`\`

## Rules of Hooks

There are two important rules to follow when using Hooks:

1. Only call Hooks at the top level (not inside loops, conditions, or nested functions)
2. Only call Hooks from React function components or custom Hooks

Following these rules ensures that Hooks work correctly and maintain their state between renders.

## Conclusion

React Hooks provide a more direct API to React concepts you already know: props, state, context, refs, and lifecycle. They make it easier to reuse stateful logic between components and make your code more readable and maintainable.

Start by replacing class components with function components using Hooks, and you'll quickly see the benefits in your React applications.
        `
      },
      id: {
        title: "Memulai dengan React Hooks",
        excerpt: "Pelajari cara menggunakan React Hooks untuk menyederhanakan komponen fungsional dan mengelola state secara efektif.",
        content: `
# Memulai dengan React Hooks

React Hooks diperkenalkan di React 16.8 sebagai cara untuk menggunakan state dan fitur React lainnya tanpa menulis class. Hooks memungkinkan Anda "mengaitkan" fitur state dan lifecycle React dari komponen fungsi.

## Mengapa Hooks?

Sebelum Hooks, jika Anda membutuhkan state dalam komponen, Anda harus menggunakan komponen class. Ini menyebabkan hierarki komponen yang kompleks dan menyulitkan penggunaan kembali logika stateful antar komponen.

Hooks menyelesaikan masalah ini dengan:

- Memungkinkan Anda menggunakan kembali logika stateful tanpa mengubah hierarki komponen
- Mengorganisir kode terkait bersama dalam satu komponen
- Menggunakan fungsi alih-alih class (yang bisa membingungkan dengan 'this')

## Hooks Dasar

### useState

Hook \`useState\` memungkinkan Anda menambahkan state ke komponen fungsional:

\`\`\`jsx
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Anda mengklik {count} kali</p>
      <button onClick={() => setCount(count + 1)}>
        Klik saya
      </button>
    </div>
  );
}
\`\`\`

### useEffect

Hook \`useEffect\` memungkinkan Anda melakukan efek samping dalam komponen fungsi:

\`\`\`jsx
import React, { useState, useEffect } from 'react';

function Example() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = \`Anda mengklik \${count} kali\`;
  });

  return (
    <div>
      <p>Anda mengklik {count} kali</p>
      <button onClick={() => setCount(count + 1)}>
        Klik saya
      </button>
    </div>
  );
}
\`\`\`

### useContext

Hook \`useContext\` memungkinkan Anda berlangganan konteks React tanpa menambahkan nesting:

\`\`\`jsx
import React, { useContext } from 'react';
import { ThemeContext } from './theme-context';

function ThemedButton() {
  const theme = useContext(ThemeContext);
  return (
    <button style={{ background: theme.background, color: theme.foreground }}>
      Saya diatur oleh konteks tema!
    </button>
  );
}
\`\`\`

## Custom Hooks

Salah satu fitur terbaik dari Hooks adalah Anda dapat membuat Hooks sendiri untuk mengekstrak logika komponen menjadi fungsi yang dapat digunakan kembali.

\`\`\`jsx
import { useState, useEffect } from 'react';

function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  return width;
}

function MyResponsiveComponent() {
  const width = useWindowWidth();
  return (
    <div>
      Tampilan {width > 768 ? 'Desktop' : 'Mobile'}
    </div>
  );
}
\`\`\`

## Aturan Hooks

Ada dua aturan penting yang harus diikuti saat menggunakan Hooks:

1. Hanya panggil Hooks di level teratas (tidak di dalam loop, kondisi, atau fungsi bersarang)
2. Hanya panggil Hooks dari komponen fungsi React atau custom Hooks

Mengikuti aturan ini memastikan bahwa Hooks berfungsi dengan benar dan mempertahankan state mereka antar render.

## Kesimpulan

React Hooks menyediakan API yang lebih langsung ke konsep React yang sudah Anda ketahui: props, state, context, refs, dan lifecycle. Mereka memudahkan penggunaan kembali logika stateful antar komponen dan membuat kode Anda lebih mudah dibaca dan dipelihara.

Mulailah dengan mengganti komponen class dengan komponen fungsi menggunakan Hooks, dan Anda akan segera melihat manfaatnya dalam aplikasi React Anda.
        `
      }
    },
    author: "John Doe",
    date: "2023-06-15",
    coverImage: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?q=80&w=1000&auto=format&fit=crop",
    tags: ["React", "JavaScript", "Web Development", "Frontend"],
    readTime: {
      en: "5 min",
      id: "5 menit"
    }
  }
];

// Function to get a blog post by slug with language support
export function getI18nPostBySlug(slug: string, language: string = 'en'): BlogPost | undefined {
  const post = i18nBlogPosts.find(post => post.slug === slug);
  
  if (!post) return undefined;
  
  // Convert I18nBlogPost to BlogPost with the requested language
  return {
    id: post.id,
    slug: post.slug,
    title: post.translations[language as keyof typeof post.translations]?.title || post.translations.en.title,
    excerpt: post.translations[language as keyof typeof post.translations]?.excerpt || post.translations.en.excerpt,
    content: post.translations[language as keyof typeof post.translations]?.content || post.translations.en.content,
    author: post.author,
    date: post.date,
    coverImage: post.coverImage,
    tags: post.tags,
    readTime: post.readTime[language as keyof typeof post.readTime] || post.readTime.en
  };
}

// Function to get all blog posts with language support
export function getAllI18nPosts(language: string = 'en'): BlogPost[] {
  return i18nBlogPosts.map(post => ({
    id: post.id,
    slug: post.slug,
    title: post.translations[language as keyof typeof post.translations]?.title || post.translations.en.title,
    excerpt: post.translations[language as keyof typeof post.translations]?.excerpt || post.translations.en.excerpt,
    content: post.translations[language as keyof typeof post.translations]?.content || post.translations.en.content,
    author: post.author,
    date: post.date,
    coverImage: post.coverImage,
    tags: post.tags,
    readTime: post.readTime[language as keyof typeof post.readTime] || post.readTime.en
  }));
}

// Function to get recent posts with language support
export function getRecentI18nPosts(count: number = 3, language: string = 'en'): BlogPost[] {
  return getAllI18nPosts(language)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, count);
}

// Function to get posts by tag with language support
export function getI18nPostsByTag(tag: string, language: string = 'en'): BlogPost[] {
  return getAllI18nPosts(language).filter(post => post.tags.includes(tag));
} 