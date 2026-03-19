/*
  File: medipredict/js/animations.js
  Purpose: Shared JavaScript animation helpers for floating icons and loading visuals.
  Author: [Author Name]
*/

/**
 * Generate random number in a range.
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
const randomBetween = (min, max) => Math.random() * (max - min) + min;

/**
 * Build an inline SVG icon string for floating background symbols.
 * @param {'pill'|'capsule'|'cross'|'heartbeat'} type
 * @returns {string}
 */
const getFloatingSvg = (type) => {
  if (type === 'pill') {
    return '<svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true"><rect x="8" y="22" width="48" height="20" rx="10" fill="currentColor"/></svg>';
  }
  if (type === 'capsule') {
    return '<svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true"><rect x="8" y="20" width="48" height="24" rx="12" fill="none" stroke="currentColor" stroke-width="5"/></svg>';
  }
  if (type === 'cross') {
    return '<svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true"><path d="M28 10h8v18h18v8H36v18h-8V36H10v-8h18z" fill="currentColor"/></svg>';
  }
  return '<svg viewBox="0 0 80 40" width="100%" height="100%" aria-hidden="true"><polyline points="0,20 12,20 20,6 28,30 36,20 50,20 58,8 66,32 74,20 80,20" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></svg>';
};

/**
 * Render randomized floating medical symbols into a container.
 * @param {HTMLElement} container
 * @param {number} [count=20]
 * @returns {void}
 */
const createFloatingElements = (container, count = 20) => {
  const iconTypes = ['pill', 'capsule', 'cross', 'heartbeat'];
  for (let index = 0; index < count; index += 1) {
    const element = document.createElement('div');
    const iconType = iconTypes[Math.floor(Math.random() * iconTypes.length)];
    const size = randomBetween(20, 80);
    element.className = 'floating-element';
    element.style.left = `${randomBetween(0, 100)}%`;
    element.style.top = `${randomBetween(0, 100)}%`;
    element.style.width = `${size}px`;
    element.style.height = `${size}px`;
    element.style.animationDuration = `${randomBetween(8, 20)}s`;
    element.style.animationDelay = `${randomBetween(0, 10)}s`;
    element.style.transform = `rotate(${Math.round(randomBetween(0, 360))}deg)`;
    element.style.color = 'var(--color-primary)';
    element.innerHTML = getFloatingSvg(iconType);
    container.appendChild(element);
  }
};

/**
 * Animate ECG line by continuously resetting stroke-dashoffset.
 * @param {SVGPolylineElement|null} ecgLine
 * @returns {void}
 */
const animateEcgLine = (ecgLine) => {
  if (!ecgLine) {
    return;
  }
  const runFrame = () => {
    ecgLine.style.transition = 'none';
    ecgLine.style.strokeDashoffset = '820';
    requestAnimationFrame(() => {
      ecgLine.style.transition = 'stroke-dashoffset 2s linear';
      ecgLine.style.strokeDashoffset = '0';
    });
  };
  runFrame();
  setInterval(runFrame, 2000);
};

/**
 * Animate DNA rung lines with staggered opacity transitions.
 * @param {NodeListOf<SVGLineElement>} rungs
 * @returns {void}
 */
const animateDnaRungs = (rungs) => {
  rungs.forEach((rung, index) => {
    rung.style.transition = 'opacity 800ms ease';
    setInterval(() => {
      rung.style.opacity = rung.style.opacity === '0.15' ? '0.55' : '0.15';
    }, 900 + index * 110);
  });
};

window.createFloatingElements = createFloatingElements;
window.animateEcgLine = animateEcgLine;
window.animateDnaRungs = animateDnaRungs;
