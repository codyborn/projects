import { isMobileWidth, isTouch } from '../config';

export const TRAIL_URL = 'https://cit.earth/trail/';

/**
 * The boss wreck's prize: unlocks the Nomad Trail. It's a phone game, so on a
 * desktop the card offers a QR code to carry it over; on a phone, a Play button.
 */
export async function showReward() {
  document.getElementById('reward-card')?.remove();
  const card = document.createElement('div');
  card.id = 'reward-card';
  card.setAttribute('role', 'dialog');
  card.innerHTML = `
    <button class="reward-close" aria-label="Close">×</button>
    <div class="reward-icon">🏆</div>
    <p class="reward-text">Congratulations adventurer! You've defeated the boss ship and unlocked the Nomad Trail mini game.</p>
    <div class="reward-action"></div>`;
  const close = () => card.remove();
  card.querySelector('.reward-close')!.addEventListener('click', close);
  document.body.appendChild(card);

  const action = card.querySelector('.reward-action')!;
  if (isTouch || isMobileWidth()) {
    action.innerHTML = `<a class="reward-play" href="${TRAIL_URL}" target="_blank" rel="noopener">Play Now</a>`;
    return;
  }
  const { toString } = await import('qrcode');
  const svg = await toString(TRAIL_URL, { type: 'svg', margin: 1, color: { dark: '#1f2d3a', light: '#ffffff' } });
  action.innerHTML = `
    <div class="reward-qr">${svg}</div>
    <div class="reward-hint">Scan with your phone to play</div>
    <a class="reward-link" href="${TRAIL_URL}" target="_blank" rel="noopener">or open it here</a>`;
}
