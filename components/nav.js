document.addEventListener('DOMContentLoaded', () => {
    if (typeof BLOG_NAV_DATA === 'undefined') {
        console.warn('BLOG_NAV_DATA не найден. Проверьте подключение sitemap.js');
        return;
    }

    const { pages } = BLOG_NAV_DATA;
    const track = document.getElementById('navTrack');
    
    if (!track) {
        console.warn('Контейнер #navTrack не найден на странице.');
        return;
    }

    // 1. Определяем текущий путь
    let currentPath = window.location.pathname;
    
    // Нормализуем путь: если это папка, добавляем index.html
    if (currentPath.endsWith('/')) {
        currentPath += 'index.html';
    }
    // Если мы в корне директории пользователя
    if (currentPath === '/~s566261/') {
        currentPath = '/~s566261/index.html';
    }

    // 2. Ищем текущую страницу (с двумя уровнями защиты)
    const currentPage = pages.find(p => {
        // Уровень 1: Полное совпадение пути
        if (p.file === currentPath) return true;
        
        // Уровень 2: Совпадение только имени файла (на случай, если пути записаны по-разному)
        const pageFileName = p.file.split('/').pop();
        const currentFileName = currentPath.split('/').pop();
        if (pageFileName === currentFileName && pageFileName !== '') return true;

        return false;
    }) || pages[0]; // Fallback на главную, если ничего не совпало

    // ДЛЯ ОТЛАДКИ: Раскомментируйте строку ниже, откройте консоль (F12) и посмотрите, что видит скрипт
    // console.log("Текущий путь:", currentPath, "| Найдена страница:", currentPage.title, "| Файл из sitemap:", currentPage.file);

    // 3. Фильтруем страницы, которые должны быть показаны в боковой панели
    // Мы сохраняем исходный порядок из sitemap.js, чтобы точки не прыгали
    const pagesToShow = pages.filter(p => {
        if (p.id === 'home') return true; // Всегда показываем главную
        if (p.id === currentPage.id) return true; // Всегда показываем текущую
        if (p.parent === 'home') return true; // Показываем все страницы верхнего уровня
        if (p.parent === currentPage.parent) return true; // Показываем соседние страницы
        if (p.parent === currentPage.id) return true; // Показываем дочерние страницы
        if (p.id === currentPage.parent) return true; // Показываем родительскую страницу
        return false;
    });

    // Удаляем дубликаты (на случай, если страница попала под несколько условий)
    const uniquePagesToShow = [...new Map(pagesToShow.map(item => [item.id, item])).values()];

    // 4. Отрисовка точек (в правильном порядке!)
    uniquePagesToShow.forEach(page => {
        const tick = document.createElement('div');
        
        // Если это текущая страница, даем ей активный класс
        const isActive = (page.id === currentPage.id);
        tick.className = isActive 
            ? 'blog-nav-panel-indicator-tick blog-nav-panel-indicator-tick-active' 
            : 'blog-nav-panel-indicator-tick';
            
        tick.setAttribute('data-title', isActive ? 'Вы здесь: ' + page.title : 'Перейти к: ' + page.title);
        tick.setAttribute('role', 'button');
        tick.setAttribute('aria-label', page.title);
        
        // Клик только для неактивных страниц
        if (!isActive) {
            tick.addEventListener('click', () => {
                window.location.href = page.file;
            });
        }

        track.appendChild(tick);
    });
});