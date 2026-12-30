// Doodles on the home page can be dragged around. Everything else is plain HTML.
document.querySelectorAll('.sticker').forEach((el) => {
    let x = 0, y = 0, start = null;

    el.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        const box = el.getBoundingClientRect();
        const page = document.documentElement;
        start = {
            x: e.clientX - x,
            y: e.clientY - y,
            room: {
                left: x - box.left + 24,
                right: x + page.clientWidth - box.right - 24,
                top: y - box.top + 12,
                bottom: y + window.innerHeight - box.bottom - 32,
            },
        };
        el.setPointerCapture(e.pointerId);
        el.classList.add('held');
    });
    el.addEventListener('pointermove', (e) => {
        if (!start) return;
        // Stop at the window's edges, so a doodle can't make the page scroll.
        const { left, right, top, bottom } = start.room;
        x = Math.min(Math.max(e.clientX - start.x, left), right);
        y = Math.min(Math.max(e.clientY - start.y, top), bottom);
        el.style.translate = `${x}px ${y}px`;
    });
    const drop = () => {
        start = null;
        el.classList.remove('held');
    };
    window.addEventListener('resize', () => {
        x = y = 0;
        el.style.translate = '';
    });
    el.addEventListener('pointerup', drop);
    el.addEventListener('pointercancel', drop);
});
