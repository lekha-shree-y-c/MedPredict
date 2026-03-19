/*
  File: medipredict/js/pages/results.js
  Purpose: Results page shell for rendering matched symptoms and API-ready prediction sections.
  Author: [Author Name]
*/

/**
 * Render read-only matched symptom tags from state.
 * @returns {void}
 */
const renderMatchedSymptoms = () => {
  const container = document.getElementById('matchedTags');
  if (!container) {
    return;
  }
  container.innerHTML = '';
  window.MediPredictState.symptoms.forEach((symptom) => {
    const tag = document.createElement('span');
    tag.className = 'symptom-tag read-only';
    tag.textContent = symptom;
    container.appendChild(tag);
  });
};

/**
 * Render prediction response into page sections safely.
 * @param {{disease?: string, probability?: Array<{label:string,value:number}>, severity?: string, description?: string, treatment?: string[]}} data
 * @returns {void}
 */
const renderResults = (data) => {
  const diseaseName = document.getElementById('diseaseName');
  const severityBadge = document.getElementById('severityBadge');
  const diseaseDescription = document.getElementById('diseaseDescription');
  const probabilityList = document.getElementById('probabilityList');
  const treatmentContent = document.getElementById('treatmentContent');

  if (diseaseName) {
    diseaseName.textContent = data.disease || '';
  }
  if (severityBadge) {
    severityBadge.textContent = data.severity || '';
  }
  if (diseaseDescription) {
    diseaseDescription.textContent = data.description || '';
  }

  if (probabilityList && Array.isArray(data.probability)) {
    probabilityList.innerHTML = '';
    data.probability.forEach((item) => {
      const row = document.createElement('div');
      const label = document.createElement('div');
      const wrapper = document.createElement('div');
      const bar = document.createElement('div');
      const percent = document.createElement('div');

      row.className = 'probability-row';
      label.className = 'prob-label';
      label.textContent = item.label;
      wrapper.className = 'prob-bar-wrapper';
      bar.className = 'prob-bar';
      bar.style.setProperty('--progress-target', `${item.value}%`);
      bar.dataset.value = String(item.value);
      percent.className = 'prob-percent';
      percent.textContent = `${item.value}%`;

      wrapper.appendChild(bar);
      row.append(label, wrapper, percent);
      probabilityList.appendChild(row);
    });
  }

  if (treatmentContent && Array.isArray(data.treatment)) {
    treatmentContent.innerHTML = '';
    const list = document.createElement('ol');
    data.treatment.forEach((step) => {
      const item = document.createElement('li');
      item.textContent = step;
      list.appendChild(item);
    });
    treatmentContent.appendChild(list);
  }
};

/**
 * Trigger temporary report download/loading state.
 * @param {HTMLButtonElement} button
 * @returns {void}
 */
const handleDownload = (button) => {
  button.classList.add('downloading');
  const originalHtml = button.innerHTML;
  button.innerHTML = '<span class="spinner" aria-hidden="true"></span> Downloading...';
  setTimeout(() => {
    button.classList.remove('downloading');
    button.innerHTML = originalHtml;
    window.print();
  }, 1500);
  // TODO [API]: Replace with PDF generation (jsPDF or backend report endpoint).
};

/**
 * Initialize results view with state-derived fields and action handlers.
 * @returns {void}
 */
const initResultsPage = () => {
  window.applyTranslations();

  const countElement = document.getElementById('resultsSymptomCount');
  if (countElement) {
    countElement.textContent = String(window.MediPredictState.symptoms.length);
  }
  renderMatchedSymptoms();

  const downloadButton = document.getElementById('downloadBtn');
  const newAnalysisButton = document.getElementById('newAnalysisBtn');
  const openChatButton = document.getElementById('openChatBtn');

  downloadButton?.addEventListener('click', () => handleDownload(downloadButton));
  newAnalysisButton?.addEventListener('click', () => {
    window.MediPredictState.reset();
    window.navigateWithTransition('index.html');
  });
  openChatButton?.addEventListener('click', () => {
    window.navigateWithTransition('chat.html');
  });

  // TODO [API]: Call GET /api/predict with sessionId to fetch results JSON.
  // Expected schema: { disease, probability[], severity, description, treatment[] }
  // On response: call renderResults(data) to populate all sections.
  window.renderResults = renderResults;
};

document.addEventListener('DOMContentLoaded', initResultsPage);
