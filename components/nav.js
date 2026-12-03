// Простая навигация: показывает все страницы из BLOG_NAV_PAGES,
// подсвечивает текущую, по клику переходит по относительному пути.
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

    // 1. Определяем имя текущего файла (например, "index.html" или "f1.html")
    let currentFile = window.location.pathname.split('/').pop();
    if (currentFile === '') {
        currentFile = 'index.html'; // открываем папку — считаем, что это index.html
    }

    // 2. Базовый путь к корню сайта относительно текущей страницы
    const basePath = window.location.pathname.substring(0, window.location.pathname.length - currentFile.length);

    // 3. Отрисовка точек для всех страниц из простого списка
    BLOG_NAV_PAGES.forEach(page => {
        const pageFileName = page.file.split('/').pop();
        const isActive = (pageFileName === currentFile);

        const tick = document.createElement('div');
        tick.className = isActive
            ? 'blog-nav-panel-indicator-tick blog-nav-panel-indicator-tick-active'
            : 'blog-nav-panel-indicator-tick';

        tick.setAttribute('data-title', isActive ? 'Вы здесь: ' + page.title : 'Перейти к: ' + page.title);
        tick.setAttribute('role', 'button');
        tick.setAttribute('aria-label', page.title);

        if (!isActive) {
            tick.addEventListener('click', () => {
                window.location.href = basePath + page.file;
            });
        }

        track.appendChild(tick);
    });
});
