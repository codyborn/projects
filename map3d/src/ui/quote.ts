let hideTimer: number | undefined;

/** The wipe-in, mirage-text quote card used by bottles and the boss wreck. */
export function showQuote(text: string, autoHideSeconds?: number) {
  let card = document.getElementById('quote-display');
  if (!card) {
    card = document.createElement('div');
    card.id = 'quote-display';
    card.addEventListener('click', () => card!.remove());
    document.body.appendChild(card);
  }
  card.replaceChildren();
  const span = document.createElement('span');
  span.textContent = text;
  card.appendChild(span);

  window.clearTimeout(hideTimer);
  if (autoHideSeconds) {
    hideTimer = window.setTimeout(() => card?.remove(), autoHideSeconds * 1000);
  }
}
