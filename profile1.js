const sheet = document.getElementById('profileSheet');
const items = document.querySelectorAll('.reveal-item');
const bars = document.querySelectorAll('.bar i');

window.addEventListener('load', () => {
    sheet.classList.add('is-visible');

    items.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add('is-visible');
        }, 180 + index * 120);
    });

    bars.forEach((bar) => {
        const level = bar.getAttribute('data-level') || '0';
        setTimeout(() => {
            bar.style.width = `${level}%`;
        }, 500);
    });
});

sheet.addEventListener('mousemove', (event) => {
    const rect = sheet.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    sheet.style.transform = `translateY(0) rotateX(${y * -2}deg) rotateY(${x * 2}deg)`;
});

sheet.addEventListener('mouseleave', () => {
    sheet.style.transform = 'translateY(0) rotateX(0deg) rotateY(0deg)';
});
