<script setup lang="js">
const order = {
  id: 993,
  date: '17 декабря 2026, 11:25',
  status: 'В доставке',
  statusClass: 'status--delivery',
  delivery_address: 'г. Великий Новгород, ул. Большая Санкт-Петербургская, д. 25, кв. 14',
  items: [
    {
      id: 1,
      name: 'Чизбургер',
      quantity: 2,
      price: 106,
    },
    {
      id: 2,
      name: 'Картошка фри',
      quantity: 1,
      price: 120,
    },
    {
      id: 3,
      name: 'Кола',
      quantity: 1,
      price: 117,
    },
  ],
  total: 449,
}
</script>

<template>
  <main class="order-details-page">
    <div class="details-header">
      <h1>Детали заказа #{{ order.id }}</h1>
    </div>

    <div class="order-card">
      <div class="order-card__top">
        <div>
          <p class="order-date">Дата: {{ order.date }}</p>
          <p class="order-address">Адрес доставки: {{ order.delivery_address }}</p>
        </div>
        <span class="status-badge" :class="order.statusClass">
          {{ order.status }}
        </span>
      </div>

      <div class="order-items">
        <h2>Состав заказа</h2>
        <ul class="items-list">
          <li v-for="item in order.items" :key="item.id" class="item-row">
            <span class="item-name">{{ item.name }}</span>
            <span class="item-qty">{{ item.quantity }} * {{ item.price }} руб</span>
            <span class="item-sum">{{ item.quantity * item.price }} руб</span>
          </li>
        </ul>
      </div>

      <div class="order-footer">
        <span class="order-total">Итого: {{ order.total }} руб</span>
        <RouterLink to="/account/orders/details" class="btn btn--primary">
          Подробнее
        </RouterLink>
      </div>
    </div>
  </main>
</template>

<style scoped>
h1 {
  text-align: center;
  margin-bottom: 10px;
}
.order-details-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 10px 0;
  width: 100%;
}

.details-header h1 {
  font-size: 1.75rem;
  font-weight: 800;
}

.back-link {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  text-decoration: none;
}

.back-link:hover {
  color: var(--color-primary);
}

.order-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.order-card__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--color-border);
}

.order-date,
.order-address {
  font-size: 0.95rem;
  line-height: 1.6;
}

.status-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 600;
  white-space: nowrap;
}

.status--delivery {
  color: var(--color-primary);
  border: 1px solid var(--color-primary);
}

.order-items h2 {
  font-size: 1.15rem;
  font-weight: 700;
  margin-bottom: 12px;
}

.items-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.item-row {
  display: grid;
  grid-template-columns: 1fr auto 90px;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  background: var(--color-bg);
  border-radius: var(--radius);
  font-size: 0.95rem;
}

.item-name {
  font-weight: 600;
}

.item-qty {
  color: var(--color-text-muted);
}

.item-sum {
  text-align: right;
  font-weight: 700;
}

.order-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--color-border);
}

.order-total {
  font-size: 1.25rem;
  font-weight: 800;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 18px;
  text-decoration: none;
  color: #fff;
  border-radius: var(--radius);
  font-size: 0.9rem;
  font-weight: 600;
  border: 1px solid transparent;
  transition: background-color 0.15s, color 0.15s;
}

.btn--primary {
  background-color: var(--color-primary);
  border-color: var(--color-primary);
}

.btn--primary:hover {
  background-color: #ffffff;
  color: var(--color-primary);
}

@media (max-width: 600px) {
  .details-header,
  .order-card__top,
  .order-footer {
    flex-direction: column;
    align-items: flex-start;
  }

  .item-row {
    grid-template-columns: 1fr auto;
  }

  .item-qty {
    grid-column: 1 / 2;
  }

  .btn {
    width: 100%;
  }
}
</style>