import { initI18n } from './i18n.js';
import { initNavigation } from './navigation.js';
import { initInteractions } from './interactions.js';
import { initGallery } from './gallery.js';

document.addEventListener('DOMContentLoaded', () => {
  initI18n();
  initNavigation();
  initInteractions();
  initGallery();
});
