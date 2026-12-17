(function () {
    const html = `
        <nav class="mobile-bar" id="mobileBar" aria-label="Мобильная навигация">
            <a class="mobile-bar__btn" data-mb="home" href="index.html" aria-label="Главная">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>
                <span>Главная</span>
            </a>
            <a class="mobile-bar__btn" data-mb="journal" href="journal.html" aria-label="Журнал">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h12a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z"/><path d="M4 16h16"/></svg>
                <span>Журнал</span>
            </a>
            <button class="mobile-bar__btn" data-mb="search" aria-label="Поиск">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
                <span>Поиск</span>
            </button>
            <button class="mobile-bar__btn" data-mb="chat" aria-label="Чат">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0z"/><path d="M8 21l4-4"/></svg>
                <span>Чат</span>
            </button>
        </nav>
    `;

    const mount = () => {
        if (document.getElementById('mobileBar')) return;
        document.body.insertAdjacentHTML('beforeend', html);

        const bar = document.getElementById('mobileBar');
        const path = location.pathname.split('/').pop() || 'index.html';
        if (path === '' || path === 'index.html') bar.querySelector('[data-mb="home"]').classList.add('is-active');
        if (path === 'journal.html') bar.querySelector('[data-mb="journal"]').classList.add('is-active');

        bar.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-mb]');
            if (!btn) return;
            const k = btn.dataset.mb;

            if (k === 'search') {
                e.preventDefault();
                if (window.ObrazSearch && window.ObrazSearch.open) {
                    window.ObrazSearch.open();
                } else {
                    // Fallback: ждём инициализацию
                    setTimeout(() => window.ObrazSearch && window.ObrazSearch.open && window.ObrazSearch.open(), 100);
                }
            } else if (k === 'chat') {
                e.preventDefault();
                const launcher = document.getElementById('chatLauncher');
                if (launcher) launcher.click();
            } else if (k === 'home' || k === 'journal') {
                if (navigator.vibrate && matchMedia('(pointer: coarse)').matches) navigator.vibrate(8);
            }
        });
    };

    document.addEventListener('DOMContentLoaded', mount);
})();