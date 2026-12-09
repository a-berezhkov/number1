const img = (n) => `https://picsum.photos/seed/avito${n}/600/400`;

module.exports = {
  // Пароли в открытом виде только для seed; в БД попадает хеш
  users: [
    { name: 'Admin', email: 'admin@example.com', password: 'admin123', role: 'admin' },
    { name: 'Manager Anna', email: 'manager@example.com', password: 'manager123', role: 'manager' },
    { name: 'Manager Ivan', email: 'manager2@example.com', password: 'manager123', role: 'manager' },
    { name: 'User Petr', email: 'user@example.com', password: 'user123', role: 'user' },
    { name: 'Blocked User', email: 'blocked@example.com', password: 'user123', role: 'user', isBlocked: true }
  ],
  categories: [
    { name: 'Электроника', description: 'Телефоны, ноутбуки, планшеты' },
    { name: 'Транспорт', description: 'Автомобили, мотоциклы, велосипеды' },
    { name: 'Недвижимость', description: 'Квартиры, дома, участки' },
    { name: 'Одежда', description: 'Одежда и обувь' },
    { name: 'Для дома', description: 'Мебель и товары для дома' }
  ],
  // author — email автора, category — название категории
  ads: [
    { title: 'iPhone 13, 128 ГБ', description: 'Отличное состояние, полный комплект.', price: 45000, city: 'Москва', author: 'manager@example.com', category: 'Электроника', status: 'published', imageUrl: img(1) },
    { title: 'Ноутбук Lenovo ThinkPad', description: '16 ГБ ОЗУ, SSD 512 ГБ.', price: 52000, city: 'Казань', author: 'manager@example.com', category: 'Электроника', status: 'published', imageUrl: img(2) },
    { title: 'Велосипед горный', description: '21 скорость, алюминиевая рама.', price: 18000, city: 'Самара', author: 'manager2@example.com', category: 'Транспорт', status: 'published', imageUrl: img(3) },
    { title: 'Диван угловой', description: 'Почти новый, самовывоз.', price: 25000, city: 'Москва', author: 'manager2@example.com', category: 'Для дома', status: 'published', imageUrl: img(4) },
    { title: 'Куртка зимняя', description: 'Размер M, чёрная.', price: 6500, city: 'Тверь', author: 'manager2@example.com', category: 'Одежда', status: 'published', imageUrl: img(5) },
    { title: 'Планшет Samsung Tab', description: 'Ждёт проверки администратором.', price: 21000, city: 'Москва', author: 'manager@example.com', category: 'Электроника', status: 'pending', imageUrl: img(6) },
    { title: 'Квартира-студия 25 м²', description: 'Ждёт проверки администратором.', price: 4200000, city: 'Сочи', author: 'manager2@example.com', category: 'Недвижимость', status: 'pending', imageUrl: img(7) },
    { title: 'Наушники без описания', description: 'Слишком короткое описание.', price: 3000, city: 'Омск', author: 'manager@example.com', category: 'Электроника', status: 'rejected', rejectionReason: 'Добавьте подробное описание и фото товара.', imageUrl: img(8) },
    { title: 'Чёрновик: игровая приставка', description: 'Ещё не отправлено на модерацию.', price: 30000, city: 'Москва', author: 'manager@example.com', category: 'Электроника', status: 'draft', imageUrl: img(9) }
  ]
};
