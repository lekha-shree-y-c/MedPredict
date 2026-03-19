/*
  File: medipredict/js/i18n.js
  Purpose: Internationalization strings and document-level translation helpers.
  Author: [Author Name]
*/

const translations = {
  en: {
    tagline: 'AI-powered disease prediction from symptoms',
    startDiagnosis: 'Start Diagnosis',
    searchSymptoms: 'Search symptoms...',
    addSymptom: 'Add Symptom',
    selectedSymptoms: 'Selected Symptoms',
    suggestedSymptoms: 'Suggested Symptoms',
    next: 'Next',
    back: 'Back',
    analyzeSymptoms: 'Analyze Symptoms',
    reviewTitle: 'Review Your Symptoms',
    loadingText: ['Analyzing symptoms…', 'Running diagnostic model…', 'Evaluating risk factors…', 'Generating report…'],
    downloadReport: 'Download Report',
    startNew: 'Start New Analysis',
    openChat: 'Ask MediBot',
    diseaseName: 'Predicted Condition',
    probability: 'Probability',
    severity: 'Severity',
    description: 'About This Condition',
    treatment: 'Recommended Next Steps',
    chatPlaceholder: 'Ask MediBot anything about your results…',
    send: 'Send',
    errorEmpty: 'Please enter a symptom.',
    errorDuplicate: 'This symptom is already added.',
    errorMinSymptoms: 'Please add at least 2 symptoms to proceed.'
  },
  hi: {
    tagline: 'लक्षणों के आधार पर एआई संचालित रोग पूर्वानुमान',
    startDiagnosis: 'जांच शुरू करें',
    searchSymptoms: 'लक्षण खोजें...',
    addSymptom: 'लक्षण जोड़ें',
    selectedSymptoms: 'चुने गए लक्षण',
    suggestedSymptoms: 'सुझाए गए लक्षण',
    next: 'आगे',
    back: 'वापस',
    analyzeSymptoms: 'लक्षणों का विश्लेषण करें',
    reviewTitle: 'अपने लक्षणों की समीक्षा करें',
    loadingText: ['लक्षणों का विश्लेषण हो रहा है…', 'डायग्नोस्टिक मॉडल चल रहा है…', 'जोखिम कारकों का मूल्यांकन हो रहा है…', 'रिपोर्ट तैयार हो रही है…'],
    downloadReport: 'रिपोर्ट डाउनलोड करें',
    startNew: 'नई जांच शुरू करें',
    openChat: 'MediBot से पूछें',
    diseaseName: 'अनुमानित स्थिति',
    probability: 'संभावना',
    severity: 'गंभीरता',
    description: 'इस स्थिति के बारे में',
    treatment: 'अनुशंसित अगले कदम',
    chatPlaceholder: 'अपने परिणामों के बारे में MediBot से पूछें…',
    send: 'भेजें',
    errorEmpty: 'कृपया एक लक्षण दर्ज करें।',
    errorDuplicate: 'यह लक्षण पहले से जोड़ा जा चुका है।',
    errorMinSymptoms: 'आगे बढ़ने के लिए कम से कम 2 लक्षण जोड़ें।'
  },
  kn: {
    tagline: 'ಲಕ್ಷಣಗಳ ಆಧಾರದ ಮೇಲೆ AI ಚಾಲಿತ ರೋಗ ನಿರ್ಧಾರ',
    startDiagnosis: 'ಪರಿಶೀಲನೆ ಪ್ರಾರಂಭಿಸಿ',
    searchSymptoms: 'ಲಕ್ಷಣಗಳನ್ನು ಹುಡುಕಿ...',
    addSymptom: 'ಲಕ್ಷಣ ಸೇರಿಸಿ',
    selectedSymptoms: 'ಆಯ್ಕೆ ಮಾಡಿದ ಲಕ್ಷಣಗಳು',
    suggestedSymptoms: 'ಸೂಚಿಸಲಾದ ಲಕ್ಷಣಗಳು',
    next: 'ಮುಂದೆ',
    back: 'ಹಿಂದೆ',
    analyzeSymptoms: 'ಲಕ್ಷಣಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಿ',
    reviewTitle: 'ನಿಮ್ಮ ಲಕ್ಷಣಗಳನ್ನು ಪರಿಶೀಲಿಸಿ',
    loadingText: ['ಲಕ್ಷಣಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ…', 'ಡಯಾಗ್ನೋಸ್ಟಿಕ್ ಮಾದರಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ…', 'ಅಪಾಯ ಘಟಕಗಳನ್ನು ಮೌಲ್ಯಮಾಪನ ಮಾಡಲಾಗುತ್ತಿದೆ…', 'ವರದಿ ತಯಾರಾಗುತ್ತಿದೆ…'],
    downloadReport: 'ವರದಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
    startNew: 'ಹೊಸ ವಿಶ್ಲೇಷಣೆ ಪ್ರಾರಂಭಿಸಿ',
    openChat: 'MediBot ಅನ್ನು ಕೇಳಿ',
    diseaseName: 'ಅನುಮಾನಿತ ಸ್ಥಿತಿ',
    probability: 'ಸಂಭಾವ್ಯತೆ',
    severity: 'ತೀವ್ರತೆ',
    description: 'ಈ ಸ್ಥಿತಿಯ ಕುರಿತು',
    treatment: 'ಶಿಫಾರಸು ಮಾಡಿದ ಮುಂದಿನ ಹಂತಗಳು',
    chatPlaceholder: 'ನಿಮ್ಮ ಫಲಿತಾಂಶಗಳ ಬಗ್ಗೆ MediBot ಅನ್ನು ಕೇಳಿ…',
    send: 'ಕಳುಹಿಸಿ',
    errorEmpty: 'ದಯವಿಟ್ಟು ಒಂದು ಲಕ್ಷಣ ನಮೂದಿಸಿ.',
    errorDuplicate: 'ಈ ಲಕ್ಷಣ ಈಗಾಗಲೇ ಸೇರಿಸಲಾಗಿದೆ.',
    errorMinSymptoms: 'ಮುಂದುವರಿಯಲು ಕನಿಷ್ಠ 2 ಲಕ್ಷಣಗಳನ್ನು ಸೇರಿಸಿ.'
  }
};

/**
 * Resolve a translated value for the current language.
 * @param {string} key
 * @returns {string|string[]}
 */
const t = (key) => {
  const lang = window.MediPredictState?.language || 'en';
  return translations[lang]?.[key] || translations.en[key] || key;
};

/**
 * Apply text and placeholder translations to matching DOM elements.
 * @returns {void}
 */
const applyTranslations = () => {
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = String(t(element.dataset.i18n));
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    element.placeholder = String(t(element.dataset.i18nPlaceholder));
  });
};

window.translations = translations;
window.t = t;
window.applyTranslations = applyTranslations;
