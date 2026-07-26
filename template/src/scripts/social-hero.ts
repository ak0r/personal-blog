/**
 * /social hero — default state shows a blinking cursor after "{handle}@"
 * (data-hero-cursor). Hovering/focusing a link swaps it for that link's
 * username (data-hero-username), no transition — same weight, just a
 * direct content swap. Reverts on mouseleave/blur. No timers, so there's
 * nothing for rapid hover/focus changes to race against.
 */

function initSocialHero() {
  const cursor = document.querySelector<HTMLElement>('[data-hero-cursor]');
  const usernameEl = document.querySelector<HTMLElement>('[data-hero-username]');
  if (!cursor || !usernameEl || cursor.dataset.initialized) return;
  cursor.dataset.initialized = 'true';

  function reveal(link: HTMLAnchorElement) {
    const username = link.dataset.username;
    if (!username) return;
    usernameEl!.textContent = username;
    usernameEl!.hidden = false;
    cursor!.hidden = true;
  }

  function reset() {
    usernameEl!.hidden = true;
    cursor!.hidden = false;
  }

  document.querySelectorAll<HTMLAnchorElement>('[data-social-link]').forEach((link) => {
    link.addEventListener('mouseenter', () => reveal(link));
    link.addEventListener('focus', () => reveal(link));
    link.addEventListener('mouseleave', reset);
    link.addEventListener('blur', reset);
  });
}

document.addEventListener('DOMContentLoaded', initSocialHero);
document.addEventListener('astro:page-load', initSocialHero);
