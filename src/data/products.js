// src/data/products.js
// Дані каталогу окремо від розмітки: пізніше їх можна отримувати із сервера

// Сайт опубліковано в підтеці репозиторію, тому шлях до зображень будується
// від base із vite.config.js, а не від кореня домену
const img = (name) => `${import.meta.env.BASE_URL}images/${name}`;

export const products = [
    { id: 1, title: 'Ігровий ПК "ViperStrike"', price: 35000,
      text: "Потужний ігровий комп'ютер з відеокартою RTX для сучасних ігор та стрімінгу.",
      image: img("viperstrike.jpg") },

    { id: 2, title: "Ноутбук Asus Vivobook Pro 15 OLED", price: 42000,
      text: "Ідеальний вибір для розробників, навчання та створення контенту завдяки чудовому екрану.",
      image: img("vivobook.jpg") },

    { id: 3, title: 'Робоча станція "Office Pro"', price: 15000,
      text: "Надійний ПК на Intel Core i5 з Windows 11 Pro для повсякденних задач, документів та програмування.",
      image: img("officepro.jpg") },

    { id: 4, title: 'Міні-ПК "Compact Lite"', price: 12500,
      text: "Компактний комп'ютер для офісу та дому: займає мінімум місця і працює майже безшумно.",
      image: img("compact.jpg") },

    { id: 5, title: 'Монітор 27" QHD 144 Гц', price: 9800,
      text: "Яскравий IPS-екран із високою частотою оновлення для роботи, дизайну та ігор.",
      image: img("monitor.jpg") },

    { id: 6, title: "Відеокарта GeForce RTX 4060", price: 18500,
      text: "Оновіть свій ПК: плавні ігри у Full HD та QHD з підтримкою трасування променів.",
      image: img("gpu.jpg") },
];
