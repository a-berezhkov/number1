const img = (n) => `https://picsum.photos/seed/cyber${n}/600/600`;

module.exports = {
  // Пароли в открытом виде только для seed; в БД попадает хеш
  users: [
    { name: 'Admin', email: 'admin@example.com', password: 'admin123', role: 'admin' },
    { name: 'Manager Anna', email: 'manager@example.com', password: 'manager123', role: 'manager' },
    { name: 'Manager Ivan', email: 'manager2@example.com', password: 'manager123', role: 'manager' },
    { name: 'User Petr', email: 'user@example.com', password: 'user123', role: 'user' },
    { name: 'Blocked User', email: 'blocked@example.com', password: 'user123', role: 'user', isBlocked: true }
  ],
  // author — email автора
  products: [
    { title: 'Apple iPhone 14 Pro 128GB', brand: 'Apple', category: 'Phones', price: 89900, oldPrice: 99900, stock: 15, author: 'manager@example.com', status: 'published', imageUrl: img(1), description: 'Смартфон с дисплеем Super Retina XDR 6.1" и чипом A16 Bionic.' },
    { title: 'Samsung Galaxy S23 256GB', brand: 'Samsung', category: 'Phones', price: 74900, oldPrice: 84900, stock: 20, author: 'manager@example.com', status: 'published', imageUrl: img(2), description: 'Флагман с AMOLED-экраном 120 Гц и тройной камерой.' },
    { title: 'Xiaomi Redmi Note 12', brand: 'Xiaomi', category: 'Phones', price: 21900, stock: 40, author: 'manager2@example.com', status: 'published', imageUrl: img(3), description: 'Доступный смартфон с большой батареей и быстрой зарядкой.' },
    { title: 'Apple MacBook Air 13 M2', brand: 'Apple', category: 'Computers', price: 119900, stock: 8, author: 'manager@example.com', status: 'published', imageUrl: img(4), description: 'Ультратонкий ноутбук на чипе Apple M2, до 18 часов работы.' },
    { title: 'Sony WH-1000XM5', brand: 'Sony', category: 'Headphones', price: 29900, oldPrice: 34900, stock: 25, author: 'manager2@example.com', status: 'published', imageUrl: img(5), description: 'Беспроводные наушники с шумоподавлением.' },
    { title: 'Apple AirPods Pro 2', brand: 'Apple', category: 'Headphones', price: 22900, stock: 30, author: 'manager2@example.com', status: 'published', imageUrl: img(6), description: 'Вкладыши с активным шумоподавлением и MagSafe-кейсом.' },
    { title: 'Apple Watch Series 8', brand: 'Apple', category: 'Smart Watches', price: 39900, stock: 12, author: 'manager@example.com', status: 'published', imageUrl: img(7), description: 'Умные часы с датчиком температуры и ЭКГ.' },
    { title: 'Samsung Galaxy Tab S8', brand: 'Samsung', category: 'Computers', price: 54900, stock: 10, author: 'manager@example.com', status: 'pending', imageUrl: img(8), description: 'Планшет с экраном 11" и S Pen. Ожидает модерации.' },
    { title: 'Canon EOS R50', brand: 'Canon', category: 'Cameras', price: 64900, stock: 5, author: 'manager2@example.com', status: 'pending', imageUrl: img(9), description: 'Беззеркальная камера 24 Мп. Ожидает модерации.' },
    { title: 'Безымянные наушники', brand: 'NoName', category: 'Headphones', price: 990, stock: 100, author: 'manager@example.com', status: 'rejected', rejectionReason: 'Укажите бренд, модель и подробное описание.', imageUrl: img(10), description: 'Коротко.' },
    { title: 'GoPro HERO11 Black', brand: 'GoPro', category: 'Cameras', price: 41900, stock: 7, author: 'manager@example.com', status: 'draft', imageUrl: img(11), description: 'Черновик: экшн-камера 5.3K.' }
  ],
  // Стартовая корзина обычного пользователя
  cart: [
    { user: 'user@example.com', product: 'Sony WH-1000XM5', quantity: 1 },
    { user: 'user@example.com', product: 'Apple AirPods Pro 2', quantity: 2 }
  ]
};
