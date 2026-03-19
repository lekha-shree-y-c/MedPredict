/*
  File: medipredict/js/pages/symptoms.js
  Purpose: Symptom collection logic with validation, suggestions, and state sync.
  Author: [Author Name]
*/

const SUGGESTED_SYMPTOMS = [
  'Fever',
  'Headache',
  'Cough',
  'Fatigue',
  'Nausea',
  'Chest pain',
  'Shortness of breath',
  'Dizziness',
  'Sore throat',
  'Body ache',
  'Vomiting',
  'Loss of appetite',
  'Runny nose',
  'Chills'
];

/**
 * Render one selected symptom tag element.
 * @param {string} symptom
 * @returns {HTMLSpanElement}
 */
const createTagElement = (symptom) => {
  const tag = document.createElement('span');
  const label = document.createElement('span');
  const removeButton = document.createElement('button');

  tag.className = 'symptom-tag';
  label.textContent = symptom;

  removeButton.className = 'remove-btn';
  removeButton.setAttribute('aria-label', `Remove ${symptom}`);
  removeButton.type = 'button';
  removeButton.textContent = '×';
  removeButton.addEventListener('click', () => {
    window.MediPredictState.removeSymptom(symptom);
    tag.style.opacity = '0';
    tag.style.transform = 'scale(0.92)';
    window.setTimeout(() => {
      tag.remove();
      updateCountAndNav();
      renderEmptyHint();
    }, 180);
  });

  tag.append(label, removeButton);
  return tag;
};

/**
 * Show translated validation feedback for a short duration.
 * @param {string} key
 * @returns {void}
 */
const showError = (key) => {
  const errorMessage = document.getElementById('errorMsg');
  if (!errorMessage) {
    return;
  }
  errorMessage.textContent = String(window.t(key));
  window.setTimeout(() => {
    errorMessage.textContent = '';
  }, 2500);
};

/**
 * Toggle empty state text based on current symptoms.
 * @returns {void}
 */
const renderEmptyHint = () => {
  const emptyHint = document.getElementById('emptyHint');
  if (!emptyHint) {
    return;
  }
  emptyHint.style.display = window.MediPredictState.symptoms.length ? 'none' : 'block';
};

/**
 * Update count badge and navigation button state.
 * @returns {void}
 */
const updateCountAndNav = () => {
  const countBadge = document.getElementById('countBadge');
  const nextButton = document.getElementById('nextBtn');
  const symptomCount = window.MediPredictState.symptoms.length;
  if (countBadge) {
    countBadge.textContent = String(symptomCount);
  }
  if (nextButton) {
    nextButton.disabled = symptomCount < 2;
  }
};

/**
 * Try to add symptom from input and update UI.
 * @param {string} symptomValue
 * @returns {void}
 */
const addSymptom = (symptomValue) => {
  const normalized = symptomValue.trim().toLowerCase();
  if (!normalized) {
    showError('errorEmpty');
    return;
  }

  const exists = window.MediPredictState.symptoms.includes(normalized);
  if (exists) {
    showError('errorDuplicate');
    return;
  }

  const added = window.MediPredictState.addSymptom(normalized);
  if (!added) {
    showError('errorDuplicate');
    return;
  }

  const selectedTags = document.getElementById('selectedTags');
  selectedTags?.appendChild(createTagElement(normalized));
  renderEmptyHint();
  updateCountAndNav();
};

/**
 * Render selected symptoms from state.
 * @returns {void}
 */
const renderSelectedSymptoms = () => {
  const selectedTags = document.getElementById('selectedTags');
  if (!selectedTags) {
    return;
  }
  selectedTags.querySelectorAll('.symptom-tag').forEach((tag) => tag.remove());
  window.MediPredictState.symptoms.forEach((symptom) => {
    selectedTags.appendChild(createTagElement(symptom));
  });
  renderEmptyHint();
  updateCountAndNav();
};

/**
 * Render suggestion chips for quick-add actions.
 * @returns {void}
 */
const renderSuggestionChips = () => {
  const chipsContainer = document.querySelector('.suggestion-chips');
  if (!chipsContainer) {
    return;
  }
  SUGGESTED_SYMPTOMS.forEach((chipText) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip';
    chip.textContent = chipText;
    chip.addEventListener('click', () => addSymptom(chipText));
    chipsContainer.appendChild(chip);
  });
};

/**
 * Initialize symptoms page event listeners and initial render.
 * @returns {void}
 */
const initSymptomsPage = () => {
  window.applyTranslations();

  const input = document.getElementById('symptomInput');
  const addButton = document.getElementById('addBtn');
  const nextButton = document.getElementById('nextBtn');
  const backButton = document.getElementById('backBtn');

  backButton?.addEventListener('click', () => {
    window.goBackWithTransition();
  });

  addButton?.addEventListener('click', () => {
    addSymptom(input?.value || '');
    if (input) {
      input.value = '';
      input.focus();
    }
  });

  input?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      addButton?.click();
    }
  });

  nextButton?.addEventListener('click', () => {
    if (window.MediPredictState.symptoms.length < 2) {
      showError('errorMinSymptoms');
      return;
    }
    window.navigateWithTransition('review.html');
  });

  renderSuggestionChips();
  renderSelectedSymptoms();
};

document.addEventListener('DOMContentLoaded', initSymptomsPage);
