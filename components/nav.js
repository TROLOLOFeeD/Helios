// Простая навигация: показывает все страницы из BLOG_NAV_PAGES,
// подсвечивает текущую, по клику переходит по пути от корня сайта.
document.addEventListener('DOMContentLoaded', () => {
    if (typeof BLOG_NAV_PAGES === 'undefined') {
        console.warn('BLOG_NAV_PAGES не найден. Проверьте подключение sitemap.js');
        return;
    }

    const track = document.getElementById('navTrack');

    if (!track) {
        console.warn('Контейнер #navTrack не найден на странице.');
        return;
    }

    // 1. Находим корень сайта: это папка, в которой лежит components/.
    // Пути скриптов/стилей ведут в components/, поэтому базовый URL страницы +
    // путь к sitemap.js позволяют вычислить корень независимо от вложенности.
    const scriptEl = document.querySelector('script[src*="sitemap.js"]');
    let siteRoot = ''; // путь от начала URL до корня сайта, с завершающим '/'
    if (scriptEl) {
        // Абсолютный URL sitemap.js, например .../user/repo/components/sitemap.js
        const src = new URL(scriptEl.getAttribute('src'), window.location.href).href;
        const idx = src.indexOf('/components/');
        if (idx !== -1) {
            siteRoot = src.substring(0, idx + 1); // ".../user/repo/"
        }
    }

    // 2. Текущая страница как путь относительно корня сайта (например "f1/f1.html")
    const here = decodeURIComponent(window.location.pathname);
    let currentRel = here;
    if (siteRoot && here.startsWith(new URL(siteRoot, window.location.href).pathname)) {
        currentRel = here.substring(new URL(siteRoot, window.location.href).pathname.length);
    } else {
        currentRel = here.split('/').pop() || 'index.html';
    }
    if (currentRel === '') {
        currentRel = 'index.html'; // открыта папка — считаем, что это index.html
    }

    // 3. Отрисовка точек для всех страниц из простого списка
    BLOG_NAV_PAGES.forEach(page => {
        const isActive = (page.file === currentRel) ||
                         (page.file.split('/').pop() === currentRel);

        const tick = document.createElement('div');
        tick.className = isActive
            ? 'blog-nav-panel-indicator-tick blog-nav-panel-indicator-tick-active'
            : 'blog-nav-panel-indicator-tick';

        tick.setAttribute('data-title', isActive ? 'Вы здесь: ' + page.title : 'Перейти к: ' + page.title);
        tick.setAttribute('role', 'button');
        tick.setAttribute('aria-label', page.title);

        if (!isActive) {
            tick.addEventListener('click', () => {
                // Переход всегда от корня сайта — работает для любой вложенности
                window.location.href = siteRoot + page.file;
            });
        }

        track.appendChild(tick);
    });
});
