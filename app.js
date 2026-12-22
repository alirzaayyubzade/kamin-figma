document.querySelectorAll('.container').forEach(container => {
    const slide = container.querySelector('.slide');
    const next = container.querySelector('.next');
    const prev = container.querySelector('.prev');

    if (!slide || !next || !prev) return;

    next.addEventListener('click', () => {
        const items = slide.querySelectorAll('.item');
        slide.append(items[0]);
    });

    prev.addEventListener('click', () => {
        const items = slide.querySelectorAll('.item');
        slide.prepend(items[items.length - 1]);
    });
});
