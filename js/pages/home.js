/*
  File: medipredict/js/pages/home.js
  Purpose: Homepage interactivity for floating graphics, language switcher, and navigation.
  Author: [Author Name]
*/

/**
 * Sync active language button state with global state.
 * @returns {void}
 */
const syncLanguageButtons = () => {
  const activeLang = window.MediPredictState.language;
  document.querySelectorAll('.lang-btn').forEach((button) => {
    button.classList.toggle('active', button.dataset.lang === activeLang);
  });
};

/**
 * Handle language button click and apply translation updates.
 * @param {MouseEvent} event
 * @returns {void}
 */
const handleLanguageClick = (event) => {
  const target = event.currentTarget;
  const selectedLanguage = target.dataset.lang;
  window.MediPredictState.language = selectedLanguage;
  window.MediPredictState.save();
  syncLanguageButtons();
  window.applyTranslations();
};

/**
 * Initialize homepage interactions.
 * @returns {void}
 */
const initHomePage = () => {
  const floatingBackground = document.getElementById('floatingBg');
  if (floatingBackground) {
    window.createFloatingElements(floatingBackground, 22);
  }

  document.querySelectorAll('.lang-btn').forEach((button) => {
    button.addEventListener('click', handleLanguageClick);
  });

  const startButton = document.getElementById('startBtn');
  startButton?.addEventListener('click', () => {
    startButton.style.transform = 'scale(0.97)';
    window.setTimeout(() => {
      window.navigateWithTransition('symptoms.html', 250);
    }, 300);
  });

  syncLanguageButtons();
  window.applyTranslations();
};

document.addEventListener('DOMContentLoaded', initHomePage);
