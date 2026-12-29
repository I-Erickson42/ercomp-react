# I.ErComp: інтернет-магазин комп'ютерів та комплектуючих

Односторінковий сайт-каталог комп'ютерної техніки: банер, каталог із пошуком за назвою,
кошик із лічильником, умови доставки та форма замовлення.
Проєкт створено в межах курсу «Веб-технології та веб-дизайн» (лабораторні роботи №1-7)
і доведено до публікації в індивідуальній роботі.

**Сайт:** https://I-Erickson42.github.io/ercomp-react/

## Технології

- React 19 (функціональні компоненти, стан, кероване поле введення)
- Vite (збирання та сервер розробки)
- Bootstrap 5.3 (сітка, навігація, картки, форми) та власні стилі на CSS-змінних
- GitHub Pages (публікація з гілки main, тека /docs)

## Структура проєкту

```
ercomp-react/
├── docs/                          зібраний сайт, його віддає GitHub Pages
├── index.html                     точка входу, метадані та Open Graph
├── vite.config.js                 налаштування Vite (base для GitHub Pages)
├── package.json
├── public/                        файли, що копіюються без обробки
│   ├── images/                    фото товарів та og-cover.jpg
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── main.jsx                   монтування застосунку
    ├── App.jsx                    головний компонент (стан кошика)
    ├── components/                Header, Hero, Catalog, Card, Delivery, OrderForm, Footer
    ├── css/                       Bootstrap, variables.css, style.css
    ├── data/products.js           дані каталогу
    └── js/                        скрипт Bootstrap
```

## Запуск на локальному комп'ютері

Потрібен Node.js (версія LTS).

```
npm install
npm run dev
```

Сторінка відкривається за адресою, яку виводить команда.

## Публікація

GitHub Pages віддає теку `docs/` гілки `main`. Після змін у коді:

```
npm run build      # оновлює теку docs
git add .
git commit -m "Опис змін"
git push
```

`npm run preview` показує зібраний сайт локально.

## Автор

Ліванов І.О.
