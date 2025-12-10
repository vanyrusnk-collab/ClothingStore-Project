Інтернет-магазин (React + Node.js + MongoDB)
Це full-stack проєкт інтернет-магазину, який складається з:
Frontend: React
Backend: Node.js (Express)
База даних: MongoDB / MongoDB Atlas
Нижче наведено повну інструкцію з встановлення та запуску.

Структура проєкту
/project-root
 ├── /backend
 │     ├── server.js
 │     ├── models/
 │     ├── routes/
 │     └── package.json
 └── /frontend
       ├── src/
       ├── public/
       └── package.json

Необхідні інструменти
Для локального запуску потрібні:

Node.js (версія 16 або новіша)
npm
MongoDB (локально) або MongoDB Atlas (хмарна версія)


Налаштування бази даних
Варіант 1 — Локальна MongoDB
Використовується стандартний URL:
mongodb://127.0.0.1:27017/clothing_store

Варіант 2 — MongoDB Atlas (рекомендовано для онлайн-запуску)
Зареєструватися: https://www.mongodb.com/atlas
Створити кластер
Створити користувача
Отримати connection string:
mongodb+srv://<username>:<password>@cluster0.mongodb.net/clothing_store

Вставити його в файл server.js:
mongoose.connect(MONGODB_URI);

Запуск backend
Перейти в папку backend:
cd backend

Встановити залежності:
npm install

Запустити сервер:
node server.js

Сервер запуститься за адресою:
http://localhost:3000

Запуск frontend
Перейти в папку frontend:
cd frontend

Встановити залежності:
npm install

Запуск фронтенду:
npm start

Фронтенд буде доступний за адресою (залежно від конфігурації):
http://localhost:5173

Підключення фронтенду до бекенду
У файлі фронтенду, де виконується запит до API, має бути вказано URL бекенду:

Локально:
const API_URL = "http://localhost:3000/api";

Онлайн (Replit / StackBlitz):
const API_URL = "https://your-backend-url/api";

Використані технології
Backend:
Node.js
Express
MongoDB + Mongoose
Bcrypt
JSON Web Tokens
CORS
Frontend:
React
Fetch API
TailwindCSS
Іконки Lucide

Короткі команди запуску
Backend:
cd backend
npm install
node server.js

Frontend:
cd frontend
npm install
npm start