
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const db = require('./database');
const app = express();

if (!process.env.JWT_SECRET) {
    throw new Error('Не задан JWT_SECRET в файле .env');
}

// Настройки сервера.
app.use(cors({
    origin: 'http://localhost:4200'
}));

app.use(express.json());

// Проверка работы сервера и базы данных.
app.get('/api/health', (req, res) => {
    res.json({
        message: 'Сервер работает!',
        database: 'SQLite подключена'
    });
});

// ==========================================
// РЕГИСТРАЦИЯ ПОЛЬЗОВАТЕЛЯ
// ==========================================

app.post('/api/auth/register', (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            message: 'Заполните все поля'
        });
    }

    if (
        typeof name !== 'string' ||
        typeof email !== 'string' ||
        typeof password !== 'string' ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        password.length < 8 ||
        password.length > 72
    ) {
        return res.status(400).json({
            message: 'Проверьте имя, email и пароль (не менее 8 символов)'
        });
    }

    try {
        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = db.prepare(
            'SELECT id FROM Users WHERE email = ?'
        ).get(normalizedEmail);

        if (existingUser) {
            return res.status(409).json({
                message: 'Пользователь с таким email уже существует'
            });
        }

        // Хешируем пароль перед сохранением.
        const passwordHash = bcrypt.hashSync(password, 12);

        const result = db.prepare(`
            INSERT INTO Users (name, email, password_hash)
            VALUES (?, ?, ?)
        `).run(
            name.trim(),
            normalizedEmail,
            passwordHash
        );

        res.status(201).json({
            message: 'Регистрация прошла успешно!',
            user: {
                id: result.lastInsertRowid,
                name: name.trim(),
                email: normalizedEmail
            }
        });

    } catch (error) {
        console.error('Ошибка регистрации:', error);

        res.status(500).json({
            message: 'Ошибка сервера при регистрации'
        });
    }
});

// ==========================================
// АВТОРИЗАЦИЯ ПОЛЬЗОВАТЕЛЯ
// ==========================================

app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;

    if (
        typeof email !== 'string' ||
        typeof password !== 'string' ||
        !email.trim() ||
        !password
    ) {
        return res.status(400).json({
            message: 'Введите email и пароль'
        });
    }

    try {
        const user = db.prepare(
            'SELECT * FROM Users WHERE email = ?'
        ).get(email.trim().toLowerCase());

        if (
            !user ||
            !bcrypt.compareSync(password, user.password_hash)
        ) {
            return res.status(401).json({
                message: 'Неверный email или пароль'
            });
        }

        // Создаём JWT-токен.
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email
            },
            process.env.JWT_SECRET,
            { expiresIn: '2h' }
        );

        res.json({
            message: 'Вход выполнен успешно!',
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error('Ошибка авторизации:', error);

        res.status(500).json({
            message: 'Ошибка сервера при авторизации'
        });
    }
});

// ==========================================
// ПОЛУЧЕНИЕ СПИСКА ТОВАРОВ
// ==========================================

app.get('/api/products', (req, res) => {
    try {
        const products = db.prepare(`
            SELECT
                Products.id,
                Products.name,
                Products.price,
                Products.count,
                Categories.name AS category
            FROM Products
            LEFT JOIN Categories
                ON Products.category_id = Categories.id
            ORDER BY Products.id
        `).all();

        res.json(products);

    } catch (error) {
        console.error('Ошибка получения товаров:', error);

        res.status(500).json({
            message: 'Не удалось получить товары'
        });
    }
});

// ==========================================
// ЗАПУСК СЕРВЕРА
// ==========================================

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Сервер запущен: http://localhost:${PORT}`);
});
