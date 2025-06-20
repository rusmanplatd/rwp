import { gettingStartedWithReactHooksPost } from "./posts/getting-started-with-react-hooks";
import { golangCrudRestApiTutorialPost } from "./posts/golang-crud-rest-api-tutorial";
import { jwtAuthenticationPost } from "./posts/jwt-authentication";
import { settingUpLaravelDevelopmentEnvironmentUbuntuPost } from "./posts/setting-up-laravel-development-environment-ubuntu";
import { dockerUbuntuServerPost } from "./posts/docker-ubuntu-server";
import { dockerContainerizationBasicsPost } from "./posts/docker-containerization-basics";
import { dockerNetworkingGuidePost } from "./posts/docker-networking-guide";
import { dockerSecurityBestPracticesPost } from "./posts/docker-security-best-practices";
import { dockerComposeGuidePost } from "./posts/docker-compose-guide";
import { dockerVolumesGuidePost } from "./posts/docker-volumes-guide";
import { dockerSwarmGuidePost } from "./posts/docker-swarm-guide";
import { oauth2AuthenticationPost } from "./posts/oauth2-authentication";
import { qemuSetupGuidePost } from "./posts/qemu-setup-guide";
import { sshGuidePost } from "./posts/ssh-guide";
import { seleniumAutomationGuidePost } from "./posts/selenium-automation-guide";
import { creatingTodoAppReactPost } from "./posts/creating-todo-app-react";
import { jupyterNotebookGuidePost } from "./posts/jupyter-notebook-guide";
import { ansibleBasicsGuidePost } from "./posts/ansible-basics-guide";
import { ansibleVaultGuidePost } from "./posts/ansible-vault-guide";
import { ansibleRolesGuidePost } from "./posts/ansible-roles-guide";
import { ansibleIntermediateGuidePost } from "./posts/ansible-intermediate-guide";
import { ansibleBestPracticesPost } from "./posts/ansible-best-practices";
import { webScrapingGuidePost } from "./posts/web-scraping-guide";
import { monitoringUbuntuServerPost } from "./posts/monitoring-ubuntu-server";
import { nodejsBasicsGuidePost } from "./posts/nodejs-basics-guide";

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

export const i18nBlogPosts: I18nBlogPost[] = [
  nodejsBasicsGuidePost,
  monitoringUbuntuServerPost,
  webScrapingGuidePost,
  ansibleBestPracticesPost,
  ansibleIntermediateGuidePost,
  ansibleRolesGuidePost,
  ansibleVaultGuidePost,
  ansibleBasicsGuidePost,
  dockerComposeGuidePost,
  dockerVolumesGuidePost,
  dockerSwarmGuidePost,
  jupyterNotebookGuidePost,
  creatingTodoAppReactPost,
  seleniumAutomationGuidePost,
  sshGuidePost,
  qemuSetupGuidePost,
  oauth2AuthenticationPost,
  dockerSecurityBestPracticesPost,
  dockerNetworkingGuidePost,
  dockerContainerizationBasicsPost,
  jwtAuthenticationPost,
  dockerUbuntuServerPost,
  golangCrudRestApiTutorialPost,
  settingUpLaravelDevelopmentEnvironmentUbuntuPost,
  gettingStartedWithReactHooksPost,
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
  // Create a Map to track unique posts by slug
  const uniquePosts = new Map<string, BlogPost>();

  i18nBlogPosts.forEach(post => {
    // Only add the post if it's not already in the map
    if (!uniquePosts.has(post.slug)) {
      uniquePosts.set(post.slug, {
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
      });
    }
  });

  // Convert the Map values back to an array
  return Array.from(uniquePosts.values());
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