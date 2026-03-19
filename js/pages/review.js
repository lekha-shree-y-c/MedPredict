/*
  File: medipredict/js/pages/review.js
  Purpose: Review selected symptoms before processing and navigate to loading flow.
  Author: [Author Name]
*/

/**
 * Render one removable review tag.
 * @param {string} symptom
 * @returns {HTMLSpanElement}
 */
const createReviewTag = (symptom) => {
  const tag = document.createElement('span');
  const text = document.createElement('span');
  const removeButton = document.createElement('button');

  tag.className = 'symptom-tag';
  text.textContent = symptom;

  removeButton.type = 'button';
  removeButton.className = 'remove-btn';
  removeButton.setAttribute('aria-label', `Remove ${symptom}`);
  removeButton.textContent = '×';
  removeButton.addEventListener('click', () => {
    window.MediPredictState.removeSymptom(symptom);
    renderReviewSymptoms();
    if (!window.MediPredictState.symptoms.length) {
      openWarningModal();
    }
  });

  tag.append(text, removeButton);
  return tag;
};

/**
 * Update symptom count and tags in review page.
 * @returns {void}
 */
const renderReviewSymptoms = () => {
  const container = document.getElementById('reviewTagsContainer');
  const count = document.getElementById('symptomCount');
  if (!container || !count) {
    return;
  }
  container.innerHTML = '';
  window.MediPredictState.symptoms.forEach((symptom) => {
    container.appendChild(createReviewTag(symptom));
  });
  count.textContent = String(window.MediPredictState.symptoms.length);
};

/**
 * Display the warning modal when user removes all symptoms.
 * @returns {void}
 */
const openWarningModal = () => {
  const overlay = document.getElementById('warningModal');
  overlay?.classList.add('open');
};

/**
 * Close the warning modal.
 * @returns {void}
 */
const closeWarningModal = () => {
  const overlay = document.getElementById('warningModal');
  overlay?.classList.remove('open');
};

/**
 * Initialize review page interactions.
 * @returns {void}
 */
const initReviewPage = () => {
  window.applyTranslations();

  if (!window.MediPredictState.symptoms.length) {
    window.navigateWithTransition('symptoms.html', 80);
    return;
  }

  renderReviewSymptoms();

  const analyzeButton = document.getElementById('analyzeBtn');
  const backButton = document.getElementById('backBtn');
  const editButton = document.getElementById('editBtn');

  backButton?.addEventListener('click', () => {
    window.goBackWithTransition();
  });

  editButton?.addEventListener('click', () => {
    window.navigateWithTransition('symptoms.html');
  });

  analyzeButton?.addEventListener('click', () => {
    analyzeButton.classList.add('loading');
    analyzeButton.innerHTML = '<span class="spinner" aria-hidden="true"></span> Analyze Symptoms';
    window.setTimeout(() => {
      window.navigateWithTransition('loading.html', 250);
    }, 400);
  });

  const closeModalButton = document.getElementById('closeWarningModal');
  const editSymptomsButton = document.getElementById('editSymptomsBtn');
  closeModalButton?.addEventListener('click', closeWarningModal);
  editSymptomsButton?.addEventListener('click', () => {
    window.navigateWithTransition('symptoms.html');
  });
};

document.addEventListener('DOMContentLoaded', initReviewPage);
