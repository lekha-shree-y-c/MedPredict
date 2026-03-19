/*
  File: medipredict/js/pages/loading.js
  Purpose: Loading page orchestration for progress updates and transition to results.
  Author: [Author Name]
*/

/**
 * Rotate loading headlines using translated text array.
 * @returns {void}
 */
const cycleLoadingText = () => {
  const loadingTexts = window.t('loadingText');
  const headline = document.getElementById('loadingText');
  if (!headline || !Array.isArray(loadingTexts)) {
    return;
  }
  let index = 0;
  setInterval(() => {
    index = (index + 1) % loadingTexts.length;
    headline.style.opacity = '0';
    setTimeout(() => {
      headline.textContent = loadingTexts[index];
      headline.style.opacity = '1';
    }, 200);
  }, 1500);
};

/**
 * Mark loading steps as complete in sequence.
 * @returns {void}
 */
const completeStepsSequentially = () => {
  const steps = Array.from(document.querySelectorAll('.step-item'));
  steps.forEach((step, index) => {
    setTimeout(() => {
      step.classList.remove('pending');
      step.classList.add('done');
      if (!step.textContent?.trim().startsWith('✓')) {
        step.textContent = `✓ ${step.textContent?.replace('✓', '').trim()}`;
      }
    }, 1000 * index);
  });
};

/**
 * Initialize loading page visuals and timed transition.
 * @returns {void}
 */
const initLoadingPage = () => {
  const ecgLine = document.querySelector('.ecg-line');
  const rungs = document.querySelectorAll('.rung');

  cycleLoadingText();
  completeStepsSequentially();
  window.animateEcgLine(ecgLine);
  window.animateDnaRungs(rungs);

  // TODO [API]: Replace with actual fetch() call to ML backend and navigate only after response.
  window.setTimeout(() => {
    window.navigateWithTransition('results.html');
  }, 6000);
};

document.addEventListener('DOMContentLoaded', initLoadingPage);
