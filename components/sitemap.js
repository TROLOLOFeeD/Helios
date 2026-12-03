// Карта сайта — редактируйте этот объект при добавлении новых страниц
const BLOG_NAV_DATA = {
    pages: [
        { 
            id: 'home', 
            title: 'Главная', 
            file: '/~s566261/index.html', 
            parent: null 
        },
        { 
            id: 'f1', 
            title: 'Разогрев', 
            file: '/~s566261/f1/index.html', 
            parent: 'home' 
        },
        // { 
        //     id: 'post1-p1', 
        //     title: 'Детали проекта', 
        //     file: 'post1/page1.html', 
        //     parent: 'post1' 
        // },
        // { 
        //     id: 'post2', 
        //     title: 'Публикации', 
        //     file: 'post2/index.html', 
        //     parent: 'home' 
        // }
    ],
    
    // Опциональные настройки
    settings: {
        showBackButton: true,
        showSiblingPages: false,
        showChildPages: true
    }
};