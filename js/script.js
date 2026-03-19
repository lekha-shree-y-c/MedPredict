const STORAGE_KEY = 'symptoms';
const LANGUAGE_KEY = 'language';
const SIDEBAR_KEY = 'sidebar_collapsed';

const normalizeSymptom = (value) => value.trim();

const getSymptoms = () => {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		return raw ? JSON.parse(raw) : [];
	} catch (error) {
		return [];
	}
};

const saveSymptoms = (symptoms) => {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(symptoms));
};

const createTag = (label, onRemove, iconClass = 'fas fa-capsules') => {
	const tag = document.createElement('span');
	tag.className = 'tag';

	const icon = document.createElement('i');
	icon.className = iconClass;
	icon.setAttribute('aria-hidden', 'true');
	tag.appendChild(icon);

	const text = document.createElement('span');
	text.textContent = label;
	tag.appendChild(text);

	if (onRemove) {
		const removeButton = document.createElement('button');
		removeButton.type = 'button';
		removeButton.className = 'tag-remove';
		removeButton.setAttribute('aria-label', `Remove ${label}`);
		removeButton.textContent = '×';
		removeButton.addEventListener('click', onRemove);
		tag.appendChild(removeButton);
	}

	return tag;
};

const renderSymptomTags = (containerId, removable = false) => {
	const container = document.getElementById(containerId);
	if (!container) {
		return;
	}

	const symptoms = getSymptoms();
	container.innerHTML = '';

	symptoms.forEach((symptom) => {
		const isReview = containerId === 'reviewSymptoms';
		const onRemove = removable
			? () => {
					const updatedSymptoms = getSymptoms().filter((item) => item !== symptom);
					saveSymptoms(updatedSymptoms);
					renderSymptomTags(containerId, true);
				}
			: null;

		container.appendChild(createTag(symptom, onRemove, isReview ? 'fas fa-circle-check' : 'fas fa-capsules'));
	});
};

const addSymptom = (rawValue) => {
	const normalized = normalizeSymptom(rawValue);
	if (!normalized) {
		return;
	}

	const symptoms = getSymptoms();
	if (symptoms.includes(normalized)) {
		return;
	}

	symptoms.push(normalized);
	saveSymptoms(symptoms);
};

const setupLanguageSelect = () => {
	const languageSelect = document.getElementById('lang-select');
	if (!languageSelect) {
		return;
	}

	const savedLanguage = localStorage.getItem(LANGUAGE_KEY) || 'en';
	languageSelect.value = savedLanguage;

	languageSelect.addEventListener('change', () => {
		localStorage.setItem(LANGUAGE_KEY, languageSelect.value);
	});
};

const setupSymptomPage = () => {
	const nextButton = document.getElementById('nextBtn');
	const symptomSelect = document.getElementById('symptomSelect');
	const addSelectedButton = document.getElementById('addSelectedBtn');

	if (!symptomSelect || !addSelectedButton || !nextButton) {
		return;
	}

	renderSymptomTags('selectedSymptoms', true);
	setupLanguageSelect();

	addSelectedButton.addEventListener('click', () => {
		const selectedOptions = Array.from(symptomSelect.selectedOptions).map((option) => option.value);
		selectedOptions.forEach((symptom) => addSymptom(symptom));
		renderSymptomTags('selectedSymptoms', true);
		symptomSelect.selectedIndex = -1;
	});

	nextButton.addEventListener('click', () => {
		const languageSelect = document.getElementById('lang-select');
		if (languageSelect) {
			localStorage.setItem(LANGUAGE_KEY, languageSelect.value);
		}
		saveSymptoms(getSymptoms());
		window.location.href = 'review.html';
	});
};

const setupReviewPage = () => {
	if (!document.getElementById('reviewSymptoms')) {
		return;
	}
	renderSymptomTags('reviewSymptoms', false);
};

const setupLoadingPage = () => {
	if (document.body.dataset.page !== 'loading') {
		return;
	}
	window.setTimeout(() => {
		window.location.href = 'report.html';
	}, 2500);
};

const setupChatPage = () => {
	const chatMessages = document.getElementById('chatMessages');
	const chatInput = document.getElementById('chatInput');
	const sendButton = document.getElementById('sendBtn');

	if (!chatMessages || !chatInput || !sendButton) {
		return;
	}

	const sendMessage = () => {
		const value = chatInput.value.trim();
		if (!value) {
			return;
		}

		const message = document.createElement('div');
		message.className = 'message user';

		const icon = document.createElement('i');
		icon.className = 'fas fa-user-nurse message-icon';
		icon.setAttribute('aria-hidden', 'true');

		const text = document.createElement('span');
		text.className = 'message-text';
		text.textContent = value;

		message.append(icon, text);
		chatMessages.appendChild(message);
		chatInput.value = '';
		chatMessages.scrollTop = chatMessages.scrollHeight;
	};

	sendButton.addEventListener('click', sendMessage);
	chatInput.addEventListener('keydown', (event) => {
		if (event.key === 'Enter') {
			event.preventDefault();
			sendMessage();
		}
	});
};

const setupReportPage = () => {
	const downloadButton = document.getElementById('downloadReportBtn');
	if (!downloadButton) {
		return;
	}

	downloadButton.addEventListener('click', () => {
		window.print();
	});
};

const setupSidebarToggle = () => {
	const toggleButton = document.getElementById('sidebarToggle');
	if (!toggleButton) {
		return;
	}

	const isCollapsed = localStorage.getItem(SIDEBAR_KEY) === 'true';
	const applySidebarByViewport = () => {
		const width = window.innerWidth;

		if (width <= 768) {
			document.body.classList.remove('sidebar-collapsed');
			return;
		}

		document.body.classList.remove('mobile-sidebar-open');

		if (width <= 1024) {
			document.body.classList.add('sidebar-collapsed');
			return;
		}

		document.body.classList.toggle('sidebar-collapsed', isCollapsed);
	};

	applySidebarByViewport();

	toggleButton.addEventListener('click', () => {
		if (window.innerWidth <= 768) {
			document.body.classList.toggle('mobile-sidebar-open');
			return;
		}

		const collapsedNow = document.body.classList.toggle('sidebar-collapsed');
		localStorage.setItem(SIDEBAR_KEY, String(collapsedNow));
	});

	window.addEventListener('resize', () => {
		applySidebarByViewport();
	});
};

document.addEventListener('DOMContentLoaded', () => {
	setupSidebarToggle();
	setupSymptomPage();
	setupReviewPage();
	setupLoadingPage();
	setupChatPage();
	setupReportPage();
});
