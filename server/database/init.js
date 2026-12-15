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


  console.log('База данных успешно инициализирована!');
}

initDatabase().catch((err) => {
  console.error('Ошибка инициализации БД:', err);
  process.exit(1);
});
