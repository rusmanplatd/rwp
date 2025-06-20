import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

// Define the shape of our head tags
export interface HeadTag {
  type: string;
  props: Record<string, string>;
  id?: string;
}

interface HeadContextType {
  setTitle: (title: string) => void;
  addTag: (tag: HeadTag) => string;
  removeTag: (id: string) => void;
}

// Create context for head management
const HeadContext = createContext<HeadContextType | null>(null);

// Generate a unique ID for each tag
const generateId = () => Math.random().toString(36).substring(2, 9);

// Provider component for head management
export function HeadProvider({ children }: { children: React.ReactNode }) {
  const [title, setTitle] = useState<string>('');
  const [tags, setTags] = useState<HeadTag[]>([]);

  // Update document title when title state changes
  useEffect(() => {
    if (title) {
      document.title = title;
    }
  }, [title]);

  // Update meta tags when tags state changes
  useEffect(() => {
    // Remove all existing tags that we've added
    const existingTags = document.querySelectorAll('head [data-head-tag]');
    existingTags.forEach(tag => tag.remove());

    // Add all current tags
    tags.forEach(tag => {
      const element = document.createElement(tag.type);
      
      // Add data attribute to mark this as our tag
      element.setAttribute('data-head-tag', 'true');
      
      // Add all props to the element
      Object.entries(tag.props).forEach(([key, value]) => {
        element.setAttribute(key, value);
      });
      
      // Add the element to the document head
      document.head.appendChild(element);
    });

    // Cleanup function to remove tags when component unmounts
    return () => {
      const tagsToRemove = document.querySelectorAll('head [data-head-tag]');
      tagsToRemove.forEach(tag => tag.remove());
    };
  }, [tags]);

  const addTag = useCallback((tag: HeadTag): string => {
    const tagWithId = { ...tag, id: tag.id || generateId() };
    
    setTags(prevTags => {
      // Remove any existing tags with same type and key properties
      // For example, if it's a meta tag with the same name or property
      const key = Object.entries(tag.props).find(([k]) => 
        k === 'name' || k === 'property' || k === 'rel'
      );
      
      let filteredTags = prevTags;
      
      if (key) {
        const [keyName, keyValue] = key;
        filteredTags = prevTags.filter(t => 
          t.type !== tag.type || 
          t.props[keyName] !== keyValue
        );
      }
      
      return [...filteredTags, tagWithId];
    });
    
    return tagWithId.id as string;
  }, []);

  const removeTag = useCallback((id: string) => {
    setTags(prevTags => prevTags.filter(tag => tag.id !== id));
  }, []);

  const setTitleCallback = useCallback((newTitle: string) => {
    setTitle(newTitle);
  }, []);

  return (
    <HeadContext.Provider value={{ 
      setTitle: setTitleCallback, 
      addTag, 
      removeTag 
    }}>
      {children}
    </HeadContext.Provider>
  );
}

// Hook to use head management
export function useHead() {
  const context = useContext(HeadContext);
  if (!context) {
    throw new Error('useHead must be used within a HeadProvider');
  }
  return context;
}

// Component to replace Helmet
interface HeadProps {
  title?: string;
  children?: React.ReactNode;
}

export function Head({ title, children }: HeadProps) {
  const { setTitle } = useHead();
  
  useEffect(() => {
    if (title) {
      setTitle(title);
    }
  }, [title, setTitle]);
  
  return <>{children}</>;
}

// Helper components for common head tags
export function Meta({ name, content }: { name: string; content: string }) {
  const { addTag, removeTag } = useHead();
  
  useEffect(() => {
    const id = addTag({
      type: 'meta',
      props: { name, content }
    });
    
    return () => removeTag(id);
  }, [name, content, addTag, removeTag]);
  
  return null;
}

export function Link({ rel, href }: { rel: string; href: string }) {
  const { addTag, removeTag } = useHead();
  
  useEffect(() => {
    const id = addTag({
      type: 'link',
      props: { rel, href }
    });
    
    return () => removeTag(id);
  }, [rel, href, addTag, removeTag]);
  
  return null;
}

export function OpenGraph({ property, content }: { property: string; content: string }) {
  const { addTag, removeTag } = useHead();
  
  useEffect(() => {
    const id = addTag({
      type: 'meta',
      props: { property, content }
    });
    
    return () => removeTag(id);
  }, [property, content, addTag, removeTag]);
  
  return null;
} 