const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const JWT_SECRET = 'ваш_секретний_ключ_тут';
const MONGODB_URI = 'mongodb://localhost:27017/clothing_store';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const UserSchema = new mongoose.Schema({
  імя: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  пароль: { type: String, required: true },
  телефон: String,
  адреса: String,
  роль: { type: String, enum: ['користувач', 'адмін'], default: 'користувач' },
  створено: { type: Date, default: Date.now }
});

const User = mongoose.model('User', UserSchema);

const CategorySchema = new mongoose.Schema({
  назва: { type: String, required: true, unique: true },
  опис: String,
  зображення: String
});

const Category = mongoose.model('Category', CategorySchema);

const ProductSchema = new mongoose.Schema({
  назва: { type: String, required: true },
  опис: { type: String, required: true },
  ціна: { type: Number, required: true },
  категорія: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  розміри: [{ type: String }],
  кольори: [{ type: String }],
  зображення: [{ type: String }],
  наявність: { type: Number, default: 0 },
  популярність: { type: Number, default: 0 },
  створено: { type: Date, default: Date.now }
});

const Product = mongoose.model('Product', ProductSchema);

const OrderSchema = new mongoose.Schema({
  користувач: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  товари: [{
    товар: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    назва: String,
    ціна: Number,
    кількість: Number,
    розмір: String,
    колір: String
  }],
  загальнаСума: { type: Number, required: true },
  статус: { 
    type: String, 
    enum: ['нове', 'підтверджено', 'відправлено', 'доставлено', 'скасовано'],
    default: 'нове'
  },
  адресаДоставки: {
    місто: String,
    вулиця: String,
    будинок: String,
    квартира: String,
    поштовийІндекс: String
  },
  контактніДані: {
    імя: String,
    телефон: String,
    email: String
  },
  коментар: String,
  створено: { type: Date, default: Date.now }
});

const Order = mongoose.model('Order', OrderSchema);

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ повідомлення: 'Необхідна авторизація' });
    }
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.userId;
    req.userRole = decoded.роль;
    next();
  } catch (error) {
    res.status(401).json({ повідомлення: 'Недійсний токен' });
  }
};

const adminMiddleware = (req, res, next) => {
  if (req.userRole !== 'адмін') {
    return res.status(403).json({ повідомлення: 'Доступ заборонено' });
  }
  next();
};

app.post('/api/auth/register', async (req, res) => {
  try {
    const { імя, email, пароль, телефон } = req.body;
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ повідомлення: 'Користувач з таким email вже існує' });
    }

    const hashedPassword = await bcrypt.hash(пароль, 10);
    const user = new User({
      імя,
      email,
      пароль: hashedPassword,
      телефон
    });

    await user.save();
    
    const token = jwt.sign({ userId: user._id, роль: user.роль }, JWT_SECRET, { expiresIn: '7d' });
    
    res.status(201).json({
      повідомлення: 'Реєстрація успішна',
      token,
      користувач: { id: user._id, імя: user.імя, email: user.email, роль: user.роль }
    });
  } catch (error) {
    res.status(500).json({ повідомлення: 'Помилка сервера', помилка: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, пароль } = req.body;
    
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ повідомлення: 'Невірний email або пароль' });
    }

    const isValidPassword = await bcrypt.compare(пароль, user.пароль);
    if (!isValidPassword) {
      return res.status(400).json({ повідомлення: 'Невірний email або пароль' });
    }

    const token = jwt.sign({ userId: user._id, роль: user.роль }, JWT_SECRET, { expiresIn: '7d' });
    
    res.json({
      повідомлення: 'Вхід успішний',
      token,
      користувач: { id: user._id, імя: user.імя, email: user.email, роль: user.роль }
    });
  } catch (error) {
    res.status(500).json({ повідомлення: 'Помилка сервера', помилка: error.message });
  }
});

app.get('/api/auth/profile', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-пароль');
    res.json(user);
  } catch (error) {
    res.status(500).json({ повідомлення: 'Помилка сервера', помилка: error.message });
  }
});

app.get('/api/categories', async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ повідомлення: 'Помилка сервера', помилка: error.message });
  }
});

app.post('/api/categories', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const category = new Category(req.body);
    await category.save();
    res.status(201).json({ повідомлення: 'Категорію створено', категорія: category });
  } catch (error) {
    res.status(500).json({ повідомлення: 'Помилка сервера', помилка: error.message });
  }
});

app.put('/api/categories/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ повідомлення: 'Категорію оновлено', категорія: category });
  } catch (error) {
    res.status(500).json({ повідомлення: 'Помилка сервера', помилка: error.message });
  }
});

app.delete('/api/categories/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ повідомлення: 'Категорію видалено' });
  } catch (error) {
    res.status(500).json({ повідомлення: 'Помилка сервера', помилка: error.message });
  }
});

app.get('/api/products', async (req, res) => {
  try {
    const { категорія, мінЦіна, максЦіна, пошук, сортування } = req.query;
    let query = {};

    if (категорія) query.категорія = категорія;
    if (мінЦіна || максЦіна) {
      query.ціна = {};
      if (мінЦіна) query.ціна.$gte = Number(мінЦіна);
      if (максЦіна) query.ціна.$lte = Number(максЦіна);
    }
    if (пошук) {
      query.$or = [
        { назва: { $regex: пошук, $options: 'i' } },
        { опис: { $regex: пошук, $options: 'i' } }
      ];
    }

    let sortOption = {};
    if (сортування === 'ціна_зростання') sortOption.ціна = 1;
    else if (сортування === 'ціна_спадання') sortOption.ціна = -1;
    else if (сортування === 'популярність') sortOption.популярність = -1;
    else sortOption.створено = -1;

    const products = await Product.find(query).populate('категорія').sort(sortOption);
    res.json(products);
  } catch (error) {
    res.status(500).json({ повідомлення: 'Помилка сервера', помилка: error.message });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('категорія');
    if (!product) {
      return res.status(404).json({ повідомлення: 'Товар не знайдено' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ повідомлення: 'Помилка сервера', помилка: error.message });
  }
});

app.post('/api/products', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json({ повідомлення: 'Товар створено', товар: product });
  } catch (error) {
    res.status(500).json({ повідомлення: 'Помилка сервера', помилка: error.message });
  }
});

app.put('/api/products/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ повідомлення: 'Товар оновлено', товар: product });
  } catch (error) {
    res.status(500).json({ повідомлення: 'Помилка сервера', помилка: error.message });
  }
});

app.delete('/api/products/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ повідомлення: 'Товар видалено' });
  } catch (error) {
    res.status(500).json({ повідомлення: 'Помилка сервера', помилка: error.message });
  }
});

app.post('/api/orders', authMiddleware, async (req, res) => {
  try {
    const { товари, адресаДоставки, контактніДані, коментар } = req.body;
    
    let загальнаСума = 0;
    const orderItems = [];

    for (let item of товари) {
      const product = await Product.findById(item.товар);
      if (!product) {
        return res.status(404).json({ повідомлення: `Товар ${item.товар} не знайдено` });
      }
      
      orderItems.push({
        товар: product._id,
        назва: product.назва,
        ціна: product.ціна,
        кількість: item.кількість,
        розмір: item.розмір,
        колір: item.колір
      });
      
      загальнаСума += product.ціна * item.кількість;
    }

    const order = new Order({
      користувач: req.userId,
      товари: orderItems,
      загальнаСума,
      адресаДоставки,
      контактніДані,
      коментар
    });

    await order.save();
    res.status(201).json({ повідомлення: 'Замовлення створено', замовлення: order });
  } catch (error) {
    res.status(500).json({ повідомлення: 'Помилка сервера', помилка: error.message });
  }
});

app.get('/api/orders/my', authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({ користувач: req.userId }).sort({ створено: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ повідомлення: 'Помилка сервера', помилка: error.message });
  }
});

app.get('/api/orders', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const orders = await Order.find().populate('користувач', 'імя email телефон').sort({ створено: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ повідомлення: 'Помилка сервера', помилка: error.message });
  }
});

app.get('/api/orders/:id', authMiddleware, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('користувач', 'імя email телефон');
    
    if (!order) {
      return res.status(404).json({ повідомлення: 'Замовлення не знайдено' });
    }
    
    if (order.користувач._id.toString() !== req.userId && req.userRole !== 'адмін') {
      return res.status(403).json({ повідомлення: 'Доступ заборонено' });
    }
    
    res.json(order);
  } catch (error) {
    res.status(500).json({ повідомлення: 'Помилка сервера', помилка: error.message });
  }
});

app.patch('/api/orders/:id/status', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { статус } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { статус },
      { new: true }
    );
    res.json({ повідомлення: 'Статус оновлено', замовлення: order });
  } catch (error) {
    res.status(500).json({ повідомлення: 'Помилка сервера', помилка: error.message });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Сервер запущено на порті ${PORT}`);
});