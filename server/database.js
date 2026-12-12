
// Подключаем библиотеку SQLite
const Database = require('better-sqlite3');
const path = require('path');

// Создаём или открываем файл базы данных shop.db
const db = new Database(path.join(__dirname, 'shop.db'));

// Включаем поддержку внешних ключей
db.pragma('foreign_keys = ON');

// Создаём таблицы
db.exec(`
    -- Таблица пользователей
    CREATE TABLE IF NOT EXISTS Users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    -- Таблица категорий товаров
    CREATE TABLE IF NOT EXISTS Categories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE
    );

    -- Таблица товаров
    CREATE TABLE IF NOT EXISTS Products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        category_id INTEGER,
        price REAL NOT NULL CHECK(price >= 0),
        count INTEGER NOT NULL DEFAULT 0 CHECK(count >= 0),
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,

        FOREIGN KEY (category_id)
            REFERENCES Categories(id)
            ON DELETE SET NULL
    );
`);
// Добавляем категории, если их ещё нет.
const categories = [
    'Футболки',
    'Штаны',
    'Кроссовки',
    'Толстовки',
    'Шорты',
    'Аксессуары'
];

const insertCategory = db.prepare(`
    INSERT OR IGNORE INTO Categories (name)
    VALUES (?)
`);

for (const category of categories) {
    insertCategory.run(category);
}

// Добавляем начальные товары, если их ещё нет.
const products = [
    ['Футболка Nike Dri-FIT', 'Футболки', 45],
    ['Футболка Adidas Sport', 'Футболки', 39],
    ['Спортивные штаны Nike', 'Штаны', 65],
    ['Штаны Adidas Essentials', 'Штаны', 55],
    ['Кроссовки Nike Air Max', 'Кроссовки', 120],
    ['Кроссовки Adidas Run', 'Кроссовки', 95],
    ['Толстовка Puma', 'Толстовки', 75],
    ['Спортивные шорты', 'Шорты', 30],
    ['Спортивная кепка', 'Аксессуары', 20]
];

const insertProduct = db.prepare(`
    INSERT INTO Products (name, category_id, price, count)
    SELECT ?, Categories.id, ?, 10
    FROM Categories
    WHERE Categories.name = ?
      AND NOT EXISTS (
          SELECT 1 FROM Products WHERE Products.name = ?
      )
`);

for (const [name, category, price] of products) {
    insertProduct.run(name, price, category, name);
}

console.log('Начальные категории и товары добавлены!');
// Экспортируем подключение, чтобы другие файлы сервера
// могли обращаться к базе данных
module.exports = db;

console.log('База данных успешно подключена!');
console.log('Таблицы Users, Categories и Products созданы!');
