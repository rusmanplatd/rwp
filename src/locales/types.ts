import 'i18next';
import enCommon from './en/common.json';
import enHome from './en/home.json';
import enProjects from './en/projects.json';
import enBlog from './en/blog.json';
import enUI from './en/ui.json';
import enSkills from './en/skills.json';
import enServices from './en/services.json';

// Define the shape of our translation resources
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'common';
    resources: {
      common: typeof enCommon;
      home: typeof enHome;
      projects: typeof enProjects;
      blog: typeof enBlog;
      ui: typeof enUI;
      skills: typeof enSkills;
      services: typeof enServices;
    };
  }
}

// Export the translation types for use in other components
export type CommonTranslationType = typeof enCommon;
export type HomeTranslationType = typeof enHome;
export type ProjectsTranslationType = typeof enProjects;
export type BlogTranslationType = typeof enBlog;
export type UITranslationType = typeof enUI;
export type SkillsTranslationType = typeof enSkills;
export type ServicesTranslationType = typeof enServices; 