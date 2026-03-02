// 語系資料庫：功能強大之處在於可隨時擴充
const translations = {
    en: {
        title: "Hello, World!",
        desc: "A simple greeting for a new beginning."
    },
    zh: {
        title: "你好，世界！",
        desc: "為新的開始獻上簡潔的問候。"
    },
    jp: {
        title: "こんにちは、世界！",
        desc: "新しい始まりのための挨拶。"
    },
    es: {
        title: "¡Hola, Mundo!",
        desc: "Un saludo sencillo para un nuevo comienzo."
    }
};

/**
 * 更新頁面語言
 * @param {string} lang - 語系代碼
 */
function updateLanguage(lang) {
    const greetingEl = document.getElementById('greeting');
    const descEl = document.getElementById('description');

    // 增加平滑過渡效果
    greetingEl.style.opacity = 0;
    descEl.style.opacity = 0;

    setTimeout(() => {
        greetingEl.textContent = translations[lang].title;
        descEl.textContent = translations[lang].desc;
        
        greetingEl.style.opacity = 1;
        descEl.style.opacity = 1;
    }, 200);
}

// 初始化效果
window.onload = () => {
    document.querySelector('.card').style.animation = "fadeIn 1s ease-in";
};