/** Пишет в console и в список на странице, если есть #log */
export function createLogger(logEl) {
  return function say(ch) {
    console.log(ch);
    if (!logEl) return;
    const li = document.createElement('li');
    li.textContent = String(ch);
    logEl.appendChild(li);
  };
}