/*
  File: medipredict/js/state.js
  Purpose: Centralized app state persisted in sessionStorage and shared across pages.
  Author: [Author Name]
*/

const MediPredictState = {
  symptoms: [],
  language: 'en',
  sessionId: null,
  results: null,

  /**
   * Persist current state to sessionStorage.
   * @returns {void}
   */
  save() {
    sessionStorage.setItem('medipredict_state', JSON.stringify({
      symptoms: this.symptoms,
      language: this.language,
      sessionId: this.sessionId,
      results: this.results
    }));
  },

  /**
   * Load state from sessionStorage and merge values.
   * @returns {typeof MediPredictState}
   */
  load() {
    const saved = sessionStorage.getItem('medipredict_state');
    if (saved) {
      const parsed = JSON.parse(saved);
      Object.assign(this, parsed);
    }
    return this;
  },

  /**
   * Add a normalized symptom if valid and not duplicated.
   * @param {string} symptom
   * @returns {boolean}
   */
  addSymptom(symptom) {
    const trimmed = symptom.trim().toLowerCase();
    if (!trimmed) {
      return false;
    }
    if (this.symptoms.includes(trimmed)) {
      return false;
    }
    this.symptoms.push(trimmed);
    this.save();
    return true;
  },

  /**
   * Remove one symptom from state.
   * @param {string} symptom
   * @returns {void}
   */
  removeSymptom(symptom) {
    this.symptoms = this.symptoms.filter((stateSymptom) => stateSymptom !== symptom);
    this.save();
  },

  /**
   * Reset transient diagnosis state.
   * @returns {void}
   */
  reset() {
    this.symptoms = [];
    this.results = null;
    this.sessionId = null;
    this.save();
  }
};

window.MediPredictState = MediPredictState.load();
