let hideTimer: number | undefined;

/** The wipe-in, note-from-a-bottle quote card. */
export function showQuote(text: string, autoHideSeconds?: number) {
  let card = document.getElementById('quote-display');
  if (!card) {
    card = document.createElement('div');
    card.id = 'quote-display';
    card.setAttribute('role', 'status');
    card.addEventListener('click', () => card!.remove());
    document.body.appendChild(card);
  }
  card.replaceChildren();
  const span = document.createElement('span');
  span.textContent = text.replace(/'/g, '\u2019');
  card.appendChild(span);

  window.clearTimeout(hideTimer);
  if (autoHideSeconds) {
    hideTimer = window.setTimeout(() => card?.remove(), autoHideSeconds * 1000);
  }
}
