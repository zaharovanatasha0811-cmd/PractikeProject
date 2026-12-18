<script setup lang="js">
const orders = [
  {
    id: 993,
    date: '17 декабря 2026, 11:25',
    status: 'В доставке',
    statusClass: 'status--delivery',
    total: 449,
  },
]
</script>

<template>
  <main class="order-container">
    <div class="orders-header">
      <h1>Мои заказы</h1>
      <RouterLink to="/account" class="back-link">В личный кабинет</RouterLink>
    </div>

    <div v-if="orders.length === 0" class="no-orders">
      <p>У вас пока нет заказов.</p>
      <RouterLink to="/" class="btn btn--primary">Перейти в каталог</RouterLink>
    </div>

    <div v-else class="orders-list">
      <article v-for="order in orders" :key="order.id" class="order-card">
        <div class="order-card__top">
          <h2>Заказ #{{ order.id }}</h2>
          <span class="status-badge" :class="order.statusClass">
            {{ order.status }}
          </span>
        </div>

        <p class="order-card__meta">Дата: {{ order.date }}</p>

        <div class="order-card__bottom">
          <span class="order-card__total">Сумма: {{ order.total }} ₽</span>
          <RouterLink to="/account/orders/details" class="btn btn--primary">
            Подробнее
          </RouterLink>
        </div>
      </article>
    </div>
  </main>
</template>

<style scoped>
.order-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px 0;
  width: 100%;
}

.orders-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
}

.orders-header h1 {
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

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.order-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.order-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.order-card__top h2 {
  font-size: 1.2rem;
  font-weight: 700;
}

.order-card__meta {
  font-size: 0.9rem;
  color: var(--color-text-muted);
}

.order-card__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 6px;
  padding-top: 12px;
  border-top: 1px solid var(--color-border);
}

.order-card__total {
  font-size: 1.1rem;
  font-weight: 800;
}

.status-badge {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
}

.status--delivery {
  color: var(--color-primary);
  border: 1px solid var(--color-primary);
}

.status--done {
  background: #f0fdf4;
  color: #15803d;
  border: 1px solid #bbf7d0;
}

.status--cancelled {
  background: #fef2f2;
  color: #dc2626;
  border: 1px solid #fecaca;
}

.no-orders {
  text-align: center;
  padding: 40px 20px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  color: var(--color-text-muted);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 9px 16px;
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
  .orders-header,
  .order-card__top,
  .order-card__bottom {
    flex-direction: column;
    align-items: flex-start;
  }

  .btn {
    width: 100%;
  }
}
</style>
