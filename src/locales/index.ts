// English translations
import enCommon from './en/common.json';
import enHome from './en/home.json';
import enProjects from './en/projects.json';
import enBlog from './en/blog.json';
import enUI from './en/ui.json';
import enSkills from './en/skills.json';
import enServices from './en/services.json';

// Indonesian translations
import idCommon from './id/common.json';
import idHome from './id/home.json';
import idProjects from './id/projects.json';
import idBlog from './id/blog.json';
import idUI from './id/ui.json';
import idSkills from './id/skills.json';
import idServices from './id/services.json';

// Export all translations
export const translations = {
  en: {
    common: enCommon,
    home: enHome,
    projects: enProjects,
    blog: enBlog,
    ui: enUI,
    skills: enSkills,
    services: enServices
  },
  id: {
    common: idCommon,
    home: idHome,
    projects: idProjects,
    blog: idBlog,
    ui: idUI,
    skills: idSkills,
    services: idServices
  }
};

export type AvailableLanguages = 'en' | 'id';
export type TranslationNamespaces = 'common' | 'home' | 'projects' | 'blog' | 'ui' | 'skills' | 'services'; 