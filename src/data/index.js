export { profile } from './profile';
export { skillCategories, coreCompetencies } from './skills';
export { education } from './education';
export { certifications } from './certifications';
export { projects } from './projects';

import { profile } from './profile';
import { skillCategories, coreCompetencies } from './skills';
import { education } from './education';
import { certifications } from './certifications';
import { projects } from './projects';

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

// One central place holding all portfolio content
export const portfolioData = {
  profile,
  skillCategories,
  coreCompetencies,
  education,
  certifications,
  projects,
  navItems,
};
