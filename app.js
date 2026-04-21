// =============================================
//  PINK APP — app.js
// =============================================

let currentScreen = 'home-screen';

/**
 * Navigate between screens with slide animation.
 * @param {string} targetId - The id of the screen to navigate to
 */
function navigate(targetId) {
  if (targetId === currentScreen) return;

  const current = document.getElementById(currentScreen);
  const target  = document.getElementById(targetId);

  if (!current || !target) return;

  // Determine direction
  const goingForward = targetId === 'creators-screen';

  // Animate out current
  current.style.transition = 'opacity 0.32s ease, transform 0.32s cubic-bezier(.4,0,.2,1)';
  current.style.opacity    = '0';
  current.style.transform  = goingForward ? 'translateX(-30%)' : 'translateX(30%)';
  current.style.pointerEvents = 'none';

  // Prepare target (start offscreen)
  target.style.transition  = 'none';
  target.style.opacity     = '0';
  target.style.transform   = goingForward ? 'translateX(100%)' : 'translateX(-100%)';
  target.style.display     = 'flex';
  target.style.pointerEvents = 'none';

  // Force reflow
  target.offsetHeight;

  // Animate in target
  requestAnimationFrame(() => {
    target.style.transition = 'opacity 0.38s ease, transform 0.38s cubic-bezier(.4,0,.2,1)';
    target.style.opacity    = '1';
    target.style.transform  = 'translateX(0)';

    setTimeout(() => {
      // Clean up current
      current.classList.remove('active');
      current.style.cssText = '';
      current.style.display = 'none';

      // Activate target
      target.classList.add('active');
      target.style.cssText = '';
      target.style.display = 'flex';
      target.style.pointerEvents = 'all';

      // Reset scroll
      target.scrollTop = 0;

      currentScreen = targetId;
      updateNavState();
    }, 380);
  });
}

/** Keep bottom nav dots in sync with the active screen */
function updateNavState() {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
  });

  const activeScreen = document.getElementById(currentScreen);
  if (!activeScreen) return;

  const navItems = activeScreen.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    const label = item.querySelector('label');
    if (!label) return;
    const text = label.textContent.trim().toLowerCase();
    if (
      (currentScreen === 'home-screen'     && text === 'home') ||
      (currentScreen === 'creators-screen' && text === 'creators')
    ) {
      item.classList.add('active');
    }
  });
}

/** Init: make sure only home screen is visible on load */
function init() {
  const home     = document.getElementById('home-screen');
  const creators = document.getElementById('creators-screen');

  home.classList.add('active');
  home.style.display = 'flex';

  creators.classList.remove('active');
  creators.style.display = 'none';

  currentScreen = 'home-screen';
  updateNavState();
}

document.addEventListener('DOMContentLoaded', init);
