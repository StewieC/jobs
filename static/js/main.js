document.addEventListener('DOMContentLoaded', () => {

    // ── Active nav link ────────────────────────────────────
    const path = window.location.pathname;
    document.querySelectorAll('.nav-links a').forEach(link => {
        if (link.getAttribute('href') === path) {
            link.classList.add('active');
        }
    });

    // ── Staggered row entrance on job list ─────────────────
    const rows = document.querySelectorAll('.jobs-row');
    if (rows.length) {
        rows.forEach((row, i) => {
            row.style.opacity = '0';
            row.style.transform = 'translateX(-6px)';
            row.style.transition = `opacity 0.25s ease ${i * 35}ms, transform 0.25s ease ${i * 35}ms`;
            requestAnimationFrame(() => {
                setTimeout(() => {
                    row.style.opacity = '1';
                    row.style.transform = 'translateX(0)';
                }, 40);
            });
        });
    }

    // ── Detail page: fade in sections ─────────────────────
    const detailSection = document.querySelector('.detail-section');
    if (detailSection) {
        detailSection.style.opacity = '0';
        detailSection.style.transform = 'translateY(10px)';
        detailSection.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        requestAnimationFrame(() => {
            setTimeout(() => {
                detailSection.style.opacity = '1';
                detailSection.style.transform = 'translateY(0)';
            }, 30);
        });
    }

});