# Схема базы данных

В проекте используется реляционная база данных SQLite. Файл базы данных создаётся автоматически при инициализации в server/database/food_delivery.sqlite.

## Таблицы и поля

### 1 users
| Поле | Тип | Ограничения | Описание |
| :--- | :--- | :--- | :--- |
| `id` | INTEGER | PRIMARY KEY AUTOINCREMENT | Уникальный идентификатор |
| `name` | TEXT | NOT NULL | Имя пользователя (с заглавной буквы) |
| `email` | TEXT | NOT NULL UNIQUE | E-mail (логин) |
| `phone` | TEXT | NOT NULL | Телефон в формате `+7 XXX XXX-XX-XX` |
| `password` | TEXT | NOT NULL | Хэш пароля (`bcrypt`) |
| `role` | TEXT | NOT NULL DEFAULT 'client' | Роль: `client`, `courier`, `admin` |
| `address` | TEXT | NULL | Адрес доставки по умолчанию |
| `created_at` | DATETIME | DEFAULT CURRENT_TIMESTAMP | Дата регистрации |

### 2 tokens
| Поле | Тип | Ограничения | Описание |
| :--- | :--- | :--- | :--- |
| `id` | INTEGER | PRIMARY KEY AUTOINCREMENT | Идентификатор записи |
| `user_id` | INTEGER | NOT NULL, FK -> `users(id)` | Владелец токена |
| `token` | TEXT | NOT NULL UNIQUE | Случайный Bearer-токен |
| `created_at` | DATETIME | DEFAULT CURRENT_TIMESTAMP | Время выдачи токена |

### 3 products
| Поле | Тип | Ограничения | Описание |
| :--- | :--- | :--- | :--- |
| `id` | INTEGER | PRIMARY KEY AUTOINCREMENT | Идентификатор товара |
| `title` | TEXT | NOT NULL | Наименование |
| `description` | TEXT | NULL | Описание состава или веса |
| `price` | REAL | NOT NULL CHECK(price > 0) | Актуальная цена |
| `image_url` | TEXT | NOT NULL | Ссылка или имя файла изображения |
| `is_active` | INTEGER | NOT NULL DEFAULT 1 | Доступность (`1` — в наличии, `0` — скрыт) |

### 4 orders
| Поле | Тип | Ограничения | Описание |
| :--- | :--- | :--- | :--- |
| `id` | INTEGER | PRIMARY KEY AUTOINCREMENT | Номер заказа |
| `user_id` | INTEGER | NOT NULL, FK -> `users(id)` | Клиент, оформивший заказ |
| `courier_id` | INTEGER | NULL, FK -> `users(id)` | Назначенный курьер |
| `delivery_address` | TEXT | NOT NULL | Адрес доставки |
| `comment` | TEXT | NULL | Комментарий к заказу |
| `status` | TEXT | NOT NULL DEFAULT 'created' | Статус: `created`, `assigned`, `in_progress`, `delivered`, `cancelled` |
| `total` | REAL | NOT NULL | Итоговая сумма заказа |
| `cancel_reason` | TEXT | NULL | Причина отмены заказа |
| `created_at` | DATETIME | DEFAULT CURRENT_TIMESTAMP | Дата и время создания |

### 5 order_items
| Поле | Тип | Ограничения | Описание |
| :--- | :--- | :--- | :--- |
| `id` | INTEGER | PRIMARY KEY AUTOINCREMENT | Идентификатор позиции |
| `order_id` | INTEGER | NOT NULL, FK -> `orders(id)` | Ссылка на заказ (`ON DELETE CASCADE`) |
| `product_id` | INTEGER | NOT NULL, FK -> `products(id)` | Ссылка на товар |
| `title` | TEXT | NOT NULL | Название товара на момент покупки |
| `price` | REAL | NOT NULL | Цена единицы на момент покупки |
| `quantity` | INTEGER | NOT NULL CHECK(quantity > 0) | Количество |
| `line_total` | REAL | NOT NULL | Стоимость позиции (`price * quantity`) |

## Связи между таблицами
- (`users` $\rightarrow$ `tokens`): у пользователя может быть несколько активных сессий; при выходе удаляется конкретный токен.
- (`users` $\rightarrow$ `orders` по `user_id`): один клиент оформляет множество заказов.
- (`users` $\rightarrow$ `orders` по `courier_id`): курьер может выполнять несколько назначенных заказов.
- (`orders` $\rightarrow$ `order_items`): один заказ включает от одной до нескольких товарных позиций.
