/*
  File: medipredict/js/router.js
  Purpose: Lightweight page transition and navigation helper.
  Author: [Author Name]
*/

/**
 * Navigate to a path after running the shared page-exit transition.
 * @param {string} path
 * @param {number} [delay=250]
 * @returns {void}
 */
const navigateWithTransition = (path, delay = 250) => {
  const main = document.querySelector('main');
  if (main) {
    main.classList.add('page-exit');
  }
  window.setTimeout(() => {
    window.location.href = path;
  }, delay);
};

/**
 * Navigate backward in history after shared page-exit transition.
 * @param {number} [delay=250]
 * @returns {void}
 */
const goBackWithTransition = (delay = 250) => {
  const main = document.querySelector('main');
  if (main) {
    main.classList.add('page-exit');
  }
  window.setTimeout(() => {
    window.history.back();
  }, delay);
};

window.navigateWithTransition = navigateWithTransition;
window.goBackWithTransition = goBackWithTransition;
