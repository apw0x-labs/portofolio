import { initPreferences } from './preferences.js';
import { initNavigation } from './navigation.js';
import { initCommandPalette } from './command-palette.js';
import { initMotion } from './motion.js';
import { initProjects } from './projects.js';
import { initCertificates } from './certificates.js';
import { initContact } from './contact.js';
import { initGallery } from './editorial.js';
import { initVisualLab } from './visual-lab.js';
import { initPersonal } from './personal.js';
import { initStudio } from './studio.js';

const features = [
  ['preferences', initPreferences],
  ['navigation', initNavigation],
  ['command palette', initCommandPalette],
  ['projects and filters', initProjects],
  ['certificate preview', initCertificates],
  ['message composer', initContact],
  ['motion', initMotion],
  ['visual lab', initVisualLab],
  ['native gallery', initGallery],
  ['personal gallery and portrait', initPersonal],
  ['studio interactions', initStudio],
];

features.forEach(([name, initialize]) => {
  try { initialize(); }
  catch (error) { console.error(`CODE × TRACK: unable to initialize ${name}.`, error); }
});
document.documentElement.classList.add('js-ready');
