/*
  File: medipredict/js/pages/chat.js
  Purpose: Chat interaction logic for message flow and simulated assistant responses.
  Author: [Author Name]
*/

/**
 * Scroll chat log to latest message.
 * @returns {void}
 */
const scrollChatToBottom = () => {
  const chatMessages = document.getElementById('chatMessages');
  if (!chatMessages) {
    return;
  }
  chatMessages.scrollTop = chatMessages.scrollHeight;
};

/**
 * Auto-resize chat input up to five rows.
 * @param {HTMLTextAreaElement} input
 * @returns {void}
 */
const autoResizeTextarea = (input) => {
  input.style.height = 'auto';
  const maxHeight = 5 * 24;
  input.style.height = `${Math.min(input.scrollHeight, maxHeight)}px`;
};

/**
 * Create a chat message DOM node.
 * @param {string} text
 * @param {'user-message'|'bot-message'} type
 * @returns {HTMLDivElement}
 */
const createMessage = (text, type) => {
  const message = document.createElement('div');
  const avatar = document.createElement('div');
  const bubble = document.createElement('div');

  message.className = `message ${type}`;
  avatar.className = 'avatar-sm';
  avatar.textContent = type === 'user-message' ? '🧑' : '🤖';
  bubble.className = 'message-bubble';
  bubble.textContent = text;

  message.append(avatar, bubble);
  return message;
};

/**
 * Build typing indicator message node.
 * @returns {HTMLDivElement}
 */
const createTypingIndicator = () => {
  const typing = document.createElement('div');
  typing.className = 'message bot-message typing-indicator';
  typing.id = 'typingIndicator';
  typing.innerHTML = '<div class="avatar-sm">🤖</div><div class="message-bubble"><span></span><span></span><span></span></div>';
  return typing;
};

/**
 * Resolve a simple topic label from user input.
 * @param {string} message
 * @returns {string}
 */
const detectTopic = (message) => {
  const text = message.toLowerCase();
  if (text.includes('symptom')) {
    return 'symptoms';
  }
  if (text.includes('result') || text.includes('report')) {
    return 'results';
  }
  return 'your question';
};

/**
 * Send user message and simulate bot typing + response.
 * @returns {void}
 */
const sendMessage = () => {
  const input = document.getElementById('chatInput');
  const chatMessages = document.getElementById('chatMessages');
  if (!input || !chatMessages) {
    return;
  }

  const messageText = input.value.trim();
  if (!messageText) {
    return;
  }

  chatMessages.appendChild(createMessage(messageText, 'user-message'));
  input.value = '';
  autoResizeTextarea(input);
  scrollChatToBottom();

  window.setTimeout(() => {
    const typingIndicator = createTypingIndicator();
    chatMessages.appendChild(typingIndicator);
    scrollChatToBottom();

    window.setTimeout(() => {
      typingIndicator.remove();
      const topic = detectTopic(messageText);
      const response = `I understand you're asking about ${topic}. Please consult a licensed doctor for medical advice. I'm here to help explain general information.`;
      chatMessages.appendChild(createMessage(response, 'bot-message'));
      scrollChatToBottom();
    }, 1000);
  }, 800);

  // TODO [API]: Replace with fetch('/api/chat', { method: 'POST', body: JSON.stringify({ message }) }).
};

/**
 * Keep chat layout responsive to virtual keyboard viewport changes.
 * @returns {void}
 */
const bindVisualViewportResize = () => {
  if (!window.visualViewport) {
    return;
  }
  window.visualViewport.addEventListener('resize', () => {
    const wrapper = document.querySelector('.chat-wrapper');
    if (wrapper) {
      wrapper.style.height = `${window.visualViewport.height}px`;
    }
  });
};

/**
 * Initialize chat page listeners.
 * @returns {void}
 */
const initChatPage = () => {
  window.applyTranslations();

  const input = document.getElementById('chatInput');
  const sendButton = document.getElementById('sendBtn');
  const closeButton = document.getElementById('closeChatBtn');
  if (!input || !sendButton) {
    return;
  }

  input.addEventListener('input', () => autoResizeTextarea(input));
  sendButton.addEventListener('click', sendMessage);
  closeButton?.addEventListener('click', () => {
    window.goBackWithTransition();
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  });

  bindVisualViewportResize();
  scrollChatToBottom();
};

document.addEventListener('DOMContentLoaded', initChatPage);
