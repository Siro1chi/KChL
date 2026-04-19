const container = document.getElementById('screensContainer');
const dots = document.querySelectorAll('.nav-dot');
const actionBars = {
    0: document.getElementById('actionBar-combat'),
    1: document.getElementById('actionBar-skills'),
    2: document.getElementById('actionBar-inventory')
};
let currentScreen = 0;
const totalScreens = 3;

function goToScreen(index) {
    if (index < 0 || index >= totalScreens) return;
    currentScreen = index;
    container.style.transform = `translateX(-${currentScreen * 100}vw)`;

    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentScreen);
    });

    Object.values(actionBars).forEach(bar => bar.style.display = 'none');
    actionBars[currentScreen].style.display = 'flex';
}

let startX = 0;
let startY = 0;
let isSwiping = false;

container.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    isSwiping = true;
}, { passive: true });

container.addEventListener('touchmove', (e) => {
    if (!isSwiping) return;
}, { passive: true });

container.addEventListener('touchend', (e) => {
    if (!isSwiping) return;
    isSwiping = false;

    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;
    const diffX = startX - endX;
    const diffY = startY - endY;

    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
        if (diffX > 0) {
            goToScreen(currentScreen + 1);
        } else {
            goToScreen(currentScreen - 1);
        }
    }
}, { passive: true });

dots.forEach((dot) => {
    dot.addEventListener('click', () => {
        goToScreen(parseInt(dot.dataset.screen));
    });
});

actionBars[currentScreen].style.display = 'flex';
