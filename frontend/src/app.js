import React, { useState, useEffect } from 'react';
import { ShoppingCart, User, Search, Menu, X, Plus, Minus, Trash2, LogOut, Package } from 'lucide-react';
const API_URL = 'http://localhost:3000/api';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  useEffect(() => {
    
    setCategories([
      { _id: '1', назва: 'Футболки', опис: 'Стильні футболки' },
      { _id: '2', назва: 'Джинси', опис: 'Якісні джинси' },
      { _id: '3', назва: 'Сукні', опис: 'Елегантні сукні' },
      { _id: '4', назва: 'Взуття', опис: 'Комфортне взуття' }
    ]);

    setProducts([
      {
        _id: 
'1',
        назва: 'Класична біла футболка',
        опис: 'Базова біла футболка з бавовни',
        ціна: 350,
        категорія: { _id: '1', назва: 'Футболки' },
        розміри: ['S', 'M', 'L', 'XL'],
        кольори: ['Білий', 'Чорний', 'Сірий'],
        зображення: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400'],
        наявність: 25
      },
      
{
        _id: '2',
        назва: 'Сині джинси',
        опис: 'Класичні сині джинси прямого крою',
        ціна: 1200,
        категорія: { _id: '2', назва: 'Джинси' },
        розміри: ['28', '30', '32', '34'],
        кольори: ['Синій', 'Чорний'],
        зображення: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=400'],
        наявність: 15
     
},
      {
        _id: '3',
        назва: 'Літня сукня',
        опис: 'Легка літня сукня з квітковим принтом',
        ціна: 890,
        категорія: { _id: '3', назва: 'Сукні' },
        розміри: ['XS', 'S', 'M', 'L'],
        кольори: ['Квітковий', 'Синій', 'Рожевий'],
        зображення: ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400'],
     
    наявність: 10
      },
      {
        _id: '4',
        назва: 'Чорна футболка',
        опис: 'Стильна чорна футболка з принтом',
        ціна: 420,
        категорія: { _id: '1', назва: 'Футболки' },
        розміри: ['S', 'M', 'L', 'XL'],
        кольори: ['Чорний'],
        
 зображення: ['https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400'],
        наявність: 20
      },
      {
        _id: '5',
        назва: 'Спортивні кросівки',
        опис: 'Зручні кросівки для активного життя',
        ціна: 1650,
        категорія: { _id: '4', назва: 'Взуття' },
        розміри: ['38', '39', '40', '41', '42'],
        кольори: ['Білий', 
 'Чорний', 'Сірий'],
        зображення: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400'],
        наявність: 30
      },
      {
        _id: '6',
        назва: 'Вечірня сукня',
        опис: 'Елегантна вечірня сукня для особливих подій',
        ціна: 2400,
        категорія: { _id: '3', назва: 'Сукні' },
        розміри: ['XS', 'S', 'M', 'L'],
 
        кольори: ['Чорний', 'Червоний', 'Синій'],
        зображення: ['https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400'],
        наявність: 8
      }
    ]);
    
    const token = localStorage.getItem('token');
 if (token) {
      setUser({ імя: 'Користувач', email: 'user@example.com' });
    }
  }, []);
  
  const addToCart = (product, size, color) => {
    const cartItem = {
      ...product,
      вибранийРозмір: size,
      вибранийКолір: color,
      кількість: 1,
      cartId: `${product._id}-${size}-${color}`
    };
 const existingItem = cart.find(item => item.cartId === cartItem.cartId);
    if (existingItem) {
      setCart(cart.map(item => 
        item.cartId === cartItem.cartId 
          ? { ...item, кількість: item.кількість + 1 }
          : item
      ));
 } else {
      setCart([...cart, cartItem]);
    }
  };
 const updateCartQuantity = (cartId, change) => {
    setCart(cart.map(item => {
      if (item.cartId === cartId) {
        const newQuantity = item.кількість + change;
        return newQuantity > 0 ? { ...item, кількість: newQuantity } : item;
      }
      return item;
    }).filter(item => item.кількість > 0));
 };

  const removeFromCart = (cartId) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };
 const getTotalPrice = () => {
    return cart.reduce((sum, item) => sum + (item.ціна * item.кількість), 0);
  };
  
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.назва.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.опис.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || product.категорія._id === selectedCategory;
    return matchesSearch && matchesCategory;
  });
  
  const Header = () => (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              className="lg:hidden"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
     
        >
              {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
            </button>
            <h1 
              className="text-2xl font-bold text-gray-800 cursor-pointer"
              onClick={() => setCurrentPage('home')}
            >
 
              🛍️ Магазин Одягу
            </h1>
          </div>

          <div className="hidden lg:flex items-center gap-2 flex-1 max-w-md mx-8">
            <Search className="text-gray-400" size={20} />
            <input
              type="text"
     
              placeholder="Пошук товарів..."
              className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-4">
    
         <button
              className="relative p-2 hover:bg-gray-100 rounded-lg"
              onClick={() => setCurrentPage('cart')}
            >
              <ShoppingCart size={24} />
              {cart.length > 0 && (
             
    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>

            {user ?
 (
              <div className="flex items-center gap-2">
                <button
                  className="p-2 hover:bg-gray-100 rounded-lg"
                  onClick={() => setCurrentPage('orders')}
                >
           
        <Package size={24} />
                </button>
                <button
                  className="p-2 hover:bg-gray-100 rounded-lg"
                  onClick={() => {
                   
 setUser(null);
                    localStorage.removeItem('token');
                    setCurrentPage('home');
                  }}
                >
                  <LogOut size={24} />
     
            </button>
              </div>
            ) : (
              <button
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                onClick={() => setCurrentPage('login')}
     
          >
                <User size={20} />
                <span className="hidden sm:inline">Вхід</span>
              </button>
            )}
          </div>
        </div>

        <div className="lg:hidden mt-4 
 flex items-center gap-2">
          <Search className="text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Пошук товарів..."
            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
     
      />
        </div>
      </div>
    </header>
  );
  
  const ProductCard = ({ product }) => (
    <div 
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
      onClick={() => {
        setSelectedProduct(product);
        setCurrentPage('product');
      }}
    >
      <div className="aspect-square overflow-hidden bg-gray-200">
        <img
          src={product.зображення[0]}
          alt={product.назва}
 
          className="w-full h-full object-cover hover:scale-105 transition-transform"
        />
      </div>
      <div className="p-4">
        <p className="text-sm text-gray-500 mb-1">{product.категорія.назва}</p>
        <h3 className="font-semibold text-lg mb-2">{product.назва}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.опис}</p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-blue-600">{product.ціна} ₴</span>
       
    <span className="text-sm text-gray-500">В наявності: {product.наявність}</span>
        </div>
      </div>
    </div>
  );
  
  const HomePage = () => (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex gap-8">
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="font-bold text-lg mb-4">Категорії</h2>
            <div className="space-y-2">
              <button
     
            className={`w-full text-left px-4 py-2 rounded-lg ${!selectedCategory ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                onClick={() => setSelectedCategory('')}
              >
                Всі товари
              </button>
              {categories.map(cat => 
 (
                <button
                  key={cat._id}
                  className={`w-full text-left px-4 py-2 rounded-lg ${selectedCategory === cat._id ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                  onClick={() => setSelectedCategory(cat._id)}
                
 >
                  {cat.назва}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <main className="flex-1">
          <h2 className="text-2xl font-bold 
 mb-6">
            {selectedCategory 
              ?
 categories.find(c => c._id === selectedCategory)?.назва 
              : 'Всі товари'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
 
          {filteredProducts.length === 0 && (
            <p className="text-center text-gray-500 py-12">Товари не знайдені</p>
          )}
        </main>
      </div>
    </div>
  );
  
  const ProductPage = () => {
    const [selectedSize, setSelectedSize] = useState('');
 const [selectedColor, setSelectedColor] = useState('');

    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <button
          onClick={() => setCurrentPage('home')}
          className="mb-6 text-blue-600 hover:text-blue-700 flex items-center gap-2"
        >
          ← Назад до товарів
        </button>

        <div className="grid md:grid-cols-2 gap-8">
         
  <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
            <img
              src={selectedProduct.зображення[0]}
              alt={selectedProduct.назва}
              className="w-full h-full object-cover"
            />
          </div>

          <div>
       
      <p className="text-gray-500 mb-2">{selectedProduct.категорія.назва}</p>
            <h1 className="text-3xl font-bold mb-4">{selectedProduct.назва}</h1>
            <p className="text-2xl font-bold text-blue-600 mb-4">{selectedProduct.ціна} ₴</p>
            <p className="text-gray-600 mb-6">{selectedProduct.опис}</p>

            <div className="mb-6">
              <label className="block font-semibold mb-2">Розмір:</label>
              <div className="flex gap-2 
 flex-wrap">
                {selectedProduct.розміри.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 
 border rounded-lg ${
                      selectedSize === size 
                        ?
 'bg-blue-600 text-white border-blue-600' 
                        : 'hover:border-blue-600'
                    }`}
                  >
                    {size}
              
     </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label className="block font-semibold mb-2">Колір:</label>
              <div className="flex gap-2 flex-wrap">
       
          {selectedProduct.кольори.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 border rounded-lg ${
     
                  selectedColor === color 
                        ? 'bg-blue-600 text-white border-blue-600' 
                        : 'hover:border-blue-600'
                    }`}
       
            >
                    {color}
                  </button>
                ))}
              </div>
            </div>

         
    <button
              onClick={() => {
                if (selectedSize && selectedColor) {
                  addToCart(selectedProduct, selectedSize, selectedColor);
 alert('Товар додано до кошика!');
                } else {
                  alert('Будь ласка, оберіть розмір та колір');
 }
              }}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Додати до кошика
            </button>

            <p className="text-gray-500 mt-4">В наявності: {selectedProduct.наявність} шт.</p>
        
   </div>
        </div>
      </div>
    );
 };

  
  const CartPage = () => (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Кошик</h1>

      {cart.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">Ваш кошик порожній</p>
          <button
            onClick={() => setCurrentPage('home')}
            className="bg-blue-600 text-white px-6 
 py-3 rounded-lg hover:bg-blue-700"
          >
            Перейти до покупок
          </button>
        </div>
      ) : (
        <>
          <div className="space-y-4 mb-8">
            {cart.map(item => (
              
 <div key={item.cartId} className="bg-white rounded-lg shadow-md p-4 flex gap-4">
                <img
                  src={item.зображення[0]}
                  alt={item.назва}
                  className="w-24 h-24 object-cover rounded"
                />
    
             <div className="flex-1">
                  <h3 className="font-semibold text-lg">{item.назва}</h3>
                  <p className="text-gray-600 text-sm">
                    Розмір: {item.вибранийРозмір} |
 Колір: {item.вибранийКолір}
                  </p>
                  <p className="text-blue-600 font-bold mt-2">{item.ціна} ₴</p>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <button
     
                onClick={() => removeFromCart(item.cartId)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={20} />
                  </button>
    
               <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateCartQuantity(item.cartId, -1)}
                      className="p-1 border rounded hover:bg-gray-100"
             
        >
                      <Minus size={16} />
                    </button>
                    <span className="w-8 text-center font-semibold">{item.кількість}</span>
                    <button
      
                 onClick={() => updateCartQuantity(item.cartId, 1)}
                      className="p-1 border rounded hover:bg-gray-100"
                    >
                      <Plus size={16} />
            
         </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
        
     <div className="flex justify-between items-center mb-4">
              <span className="text-xl font-semibold">Разом:</span>
              <span className="text-2xl font-bold text-blue-600">{getTotalPrice()} ₴</span>
            </div>
            <button
              onClick={() => {
                if (user) 
 {
                  setCurrentPage('checkout');
 } else {
                  alert('Будь ласка, увійдіть в систему для оформлення замовлення');
 setCurrentPage('login');
                }
              }}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
            >
              Оформити замовлення
            </button>
          </div>
        </>
      )}
  
   </div>
  );

  
  const CheckoutPage = () => {
    const [formData, setFormData] = useState({
      місто: '',
      вулиця: '',
      будинок: '',
      квартира: '',
      телефон: '',
      коментар: ''
    });
 const handleSubmit = () => {
      if (!formData.місто || !formData.вулиця || !formData.будинок || !formData.телефон) {
        alert('Будь ласка, заповніть всі обов\'язкові поля');
 return;
      }
      alert('Замовлення оформлено! Наш менеджер зв\'яжеться з вами найближчим часом.');
      setCart([]);
      setCurrentPage('home');
    };
 return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Оформлення замовлення</h1>

        <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
          <div>
            <label className="block font-semibold mb-2">Місто *</label>
            <input
              type="text"
            
   className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.місто}
              onChange={(e) => setFormData({...formData, місто: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
            
   <label className="block font-semibold mb-2">Вулиця *</label>
              <input
                type="text"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.вулиця}
                onChange={(e) => setFormData({...formData, вулиця: e.target.value})}
     
          />
            </div>
            <div>
              <label className="block font-semibold mb-2">Будинок *</label>
              <input
                type="text"
                className="w-full px-4 py-2 
 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.будинок}
                onChange={(e) => setFormData({...formData, будинок: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block 
 font-semibold mb-2">Квартира</label>
            <input
              type="text"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.квартира}
              onChange={(e) => setFormData({...formData, квартира: e.target.value})}
            />
        
   </div>

          <div>
            <label className="block font-semibold mb-2">Телефон *</label>
            <input
              type="tel"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.телефон}
           
    onChange={(e) => setFormData({...formData, телефон: e.target.value})}
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Коментар до замовлення</label>
            <textarea
              rows={3}
              className="w-full px-4 py-2 border 
 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.коментар}
              onChange={(e) => setFormData({...formData, коментар: e.target.value})}
            />
          </div>

          <div className="border-t pt-4">
            <div className="flex justify-between items-center mb-4">
              <span 
 className="text-xl font-semibold">До сплати:</span>
              <span className="text-2xl font-bold text-blue-600">{getTotalPrice()} ₴</span>
            </div>
            <button
              onClick={handleSubmit}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
            >
          
     Підтвердити замовлення
            </button>
          </div>
        </div>
      </div>
    );
 };

  
  const LoginPage = () => {
    const [isRegister, setIsRegister] = useState(false);
 const [formData, setFormData] = useState({
      email: '',
      пароль: '',
      імя: ''
    });
 const handleSubmit = () => {
      if (!formData.email || !formData.пароль || (isRegister && !formData.імя)) {
        alert('Будь ласка, заповніть всі поля');
 return;
      }
      setUser({ імя: formData.імя || 'Користувач', email: formData.email });
      localStorage.setItem('token', 'demo_token');
      setCurrentPage('home');
    };
 return (
      <div className="max-w-md mx-auto px-4 py-16">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-2xl font-bold mb-6 text-center">
            {isRegister ? 'Реєстрація' : 'Вхід'}
          </h1>

          <div className="space-y-4">
            {isRegister && (
            
   <div>
                <label className="block font-semibold mb-2">Ім'я</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.імя}
  
                 onChange={(e) => setFormData({...formData, імя: e.target.value})}
                />
              </div>
            )}

            <div>
              <label className="block font-semibold mb-2">Email</label>
         
           <input
                type="email"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
      
           </div>

            <div>
              <label className="block font-semibold mb-2">Пароль</label>
              <input
                type="password"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            
     value={formData.пароль}
                onChange={(e) => setFormData({...formData, пароль: e.target.value})}
              />
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
    
         >
              {isRegister ?
 'Зареєструватися' : 'Увійти'}
            </button>
          </div>

          <p className="text-center mt-4 text-gray-600">
            {isRegister ?
 'Вже маєте акаунт?' : 'Немає акаунту?'}{' '}
            <button
              onClick={() => setIsRegister(!isRegister)}
              className="text-blue-600 hover:text-blue-700 font-semibold"
            >
              {isRegister ?
 'Увійти' : 'Зареєструватися'}
            </button>
          </p>
        </div>
      </div>
    );
 };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'product' && selectedProduct && <ProductPage />}
      {currentPage === 'cart' && <CartPage />}
      {currentPage === 'checkout' && <CheckoutPage />}
      {currentPage === 'login' && <LoginPage />}
    </div>
  );
 };

export default App;