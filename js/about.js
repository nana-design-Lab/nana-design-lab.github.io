// ===========================
// Aboutページのスクロールアニメーション
// ===========================
const abFadeEls = document.querySelectorAll(
    '.ab-philosophy__item, .ab-value-card, .ab-history__item, .ab-tools__group, .ab-section__head'
);

const abObserver = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            entry.target.style.transitionDelay = `${i * 0.08}s`;
            entry.target.style.opacity   = '1';
            entry.target.style.transform = 'translateY(0)';
            abObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

abFadeEls.forEach(el => {
    el.style.opacity    = '0';
    el.style.transform  = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    abObserver.observe(el);
});
