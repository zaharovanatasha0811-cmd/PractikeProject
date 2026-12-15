require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const bcrypt = require('bcryptjs');
const { getDb } = require('./db');

async function initDatabase() {
  const db = await getDb();

  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      phone TEXT NOT NULL,
      password TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'client',
      address TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS tokens (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      token TEXT NOT NULL UNIQUE,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      price REAL NOT NULL CHECK(price > 0),
      image_url TEXT NOT NULL,
      is_active INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      courier_id INTEGER,
      delivery_address TEXT NOT NULL,
      comment TEXT,
      status TEXT NOT NULL DEFAULT 'created',
      total REAL NOT NULL,
      cancel_reason TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id),
      FOREIGN KEY (courier_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER NOT NULL,
      product_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      price REAL NOT NULL,
      quantity INTEGER NOT NULL CHECK(quantity > 0),
      line_total REAL NOT NULL,
      FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
      FOREIGN KEY (product_id) REFERENCES products(id)
    );
  `);

  // Заполнение тестовых пользователей (если таблица пуста)
  const usersCount = await db.get('SELECT COUNT(*) as count FROM users');
  if (usersCount.count === 0) {
    const adminPass = await bcrypt.hash('Ed@P@ss1', 10);
    const courierPass = await bcrypt.hash('Ed@C0ur2026', 10);
    const clientPass = await bcrypt.hash('Ed@Cl1ent', 10);

    await db.run(
      `INSERT INTO users (name, email, phone, password, role, address) VALUES
       ('Администратор', 'admin_eda@eda.ru', '+7 900 111-11-11', ?, 'admin', NULL),
       ('Курьер Иван', 'courier_eda@eda.ru', '+7 900 222-22-22', ?, 'courier', NULL),
       ('Алексей', 'client_eda@eda.ru', '+7 900 333-33-33', ?, 'client', 'г. Москва, ул. Ленина, д. 10, кв. 5')`,
      [adminPass, courierPass, clientPass]
    );
    console.log('Тестовые пользователи созданы.');
  }

  // Заполнение тестового каталога (если таблица пуста)
  const productsCount = await db.get('SELECT COUNT(*) as count FROM products');
  if (productsCount.count === 0) {
    await db.run(
      `INSERT INTO products (title, description, price, image_url, is_active) VALUES
       ('Пицца Маргарита', 'Классическая пицца 30 см с томатным соусом, моцареллой и базиликом', 550, 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600', 1),
       ('Пицца Пепперони', 'Острая пицца 30 см с колбасками пепперони и тянущимся сыром', 690, 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600', 1),
       ('Сет Филадельфия', '24 шт.: Филадельфия классик, Калифорния, запечённый ролл с лососем', 1250, 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600', 1),
       ('Бургер Классический', 'Сочная говяжья котлета, сыр чеддер, маринованные огурцы и фирменный соус', 420, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600', 1),
       ('Вок с курицей терияки', 'Лапша удон, куриное филе, овощи и соус терияки', 390, 'https://images.unsplash.com/photo-1552611052-33e04de081de?w=600', 1),
       ('Сезонный десерт (нет в наличии)', 'Клубничный чизкейк', 310, 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600', 0)`
    );
    console.log('Тестовые товары добавлены.');
  }

  console.log('База данных успешно инициализирована!');
}

initDatabase().catch((err) => {
  console.error('Ошибка инициализации БД:', err);
  process.exit(1);
});
