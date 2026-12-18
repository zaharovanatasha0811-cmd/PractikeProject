<script setup lang="js">
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()

const testUser = ref({
  name: 'Иван',
  email: 'ivan@yandex.ru',
  phone: '+7 000 000-00-00',
})

function handleSave() {
  alert('Письмо отправлено на почту (тестовый режим)')
}

function handleLogout() {
  authStore.logout?.()
}
</script>

<template>
  <main class="account-page">
    <div v-if="authStore.isAuthenticated && authStore.user?.role === 'user'">
      <h1>Личный кабинет</h1>
      <p>Добро пожаловать в ваш личный кабинет. Здесь вы можете управлять своими заказами и аккаунтом.</p>
      <RouterLink to="/account/orders" class="btn btn--primary">Мои заказы</RouterLink>
    </div>

    <div v-else-if="authStore.user && authStore.user.role === 'courier'">
      <h1>Активные заказы</h1>
      <div v-for="order in authStore.activeOrders" :key="order.id" class="order-card">
        <h2>Заказ #{{ order.id }}</h2>
        <p>Адрес доставки: {{ order.delivery_address }}</p>
        <p>Номер телефона: {{ order.phone }}</p>
        <p>Статус: {{ order.status }}</p>
        <button @click="authStore.updateOrderStatus(order.id, 'in_progress')" class="btn btn--primary">
          Взять в работу
        </button>
        <button @click="authStore.updateOrderStatus(order.id, 'delivered')" class="btn btn--success">
          Доставлено
        </button>
      </div>
    </div>

    <div v-else class="test-container">
      <aside class="test-sidebar">
        <h1>Личный кабинет</h1>
        <p class="subtitle">
          Добро пожаловать в ваш личный кабинет. Здесь вы можете управлять своими заказами и настройками аккаунта.
        </p>

        <nav class="account-nav">
          <RouterLink to="/account/orders" class="btn btn--primary btn--full">Мои заказы</RouterLink>
          <RouterLink to="/account/cart" class="btn btn--primary btn--full">Корзина</RouterLink>
          <button type="button" class="btn btn--secondary btn--full" @click="handleLogout">
            Выйти из аккаунта
          </button>
        </nav>
      </aside>

      <section class="form-account">
        <h2>Информация об аккаунте</h2>
        <form @submit.prevent="handleSave">
          <div class="form-group">
            <label for="name">Имя:</label>
            <p>{{ testUser.name }}</p>
          </div>
          <div class="form-group">
            <label for="email">Email:</label>
            <p>{{ testUser.email }}</p>
          </div>
          <div class="form-group">
            <label for="phone">Телефон:</label>
            <p>{{ testUser.phone }}</p>
          </div>
          <button type="submit" class="btn btn--primary btn--full">Изменить информацию</button>
        </form>
      </section>
    </div>
  </main>
</template>

<style scoped>
.account-page {
  padding: 20px 0;
  width: 100%;
}

.test-container {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 24px;
  align-items: start;
}

.test-sidebar,
.form-account {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 24px;
}

.test-sidebar h1 {
  font-size: 1.5rem;
  margin-bottom: 10px;
}

.subtitle {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  margin-bottom: 20px;
  line-height: 1.5;
}

.account-nav {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.form-account h2 {
  font-size: 1.3rem;
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  margin-bottom: 6px;
  font-weight: 600;
  font-size: 0.9rem;
}

.form-group input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-bg);
  box-sizing: border-box;
}

.order-card {
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 15px;
  margin-bottom: 10px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 16px;
  text-decoration: none;
  color: #fff;
  border-radius: var(--radius);
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid transparent;
  transition: background-color 0.15s, color 0.15s, border-color 0.15s;
}

.btn--full {
  width: 100%;
}

.btn--primary {
  background-color: var(--color-primary);
  border-color: var(--color-primary);
}

.btn--primary:hover {
  background-color: #ffffff;
  color: var(--color-primary);
}

.btn--secondary {
  background-color: #ff3939;
  border-color: #ff3939;
}

.btn--secondary:hover {
  background-color: #ffffff;
  color: #ff3939;
}

.btn--success {
  background-color: #28a745;
  border-color: #28a745;
}

@media (max-width: 796px) {
  .test-container {
    grid-template-columns: 1fr;
  }
}
</style>
