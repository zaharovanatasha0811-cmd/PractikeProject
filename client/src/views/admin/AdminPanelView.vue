<script setup lang="js">
import { useAuthStore } from '@/stores/auth'
const authStore = useAuthStore()
</script>

<template>
    <div class="apmin-panel">
        <h1>Административная панель</h1>
        <p>Добро пожаловать в административную панель. Здесь вы можете управлять пользователями, заказами и настройками системы.</p>
        <div class="info">
            <p>Статистика заказов</p>
            <ul>
                <li>Новые заказы: 0 {{ authStore.totalOrders }}</li>
                <li>Заказы в работе: 0 {{ authStore.activeOrdersCount }}</li>
                <li>Доставленные заказы: 0 {{ authStore.completedOrdersCount }}</li>
                <li>Отмененные заказы: 0 {{ authStore.cancelledOrdersCount }}</li>
            </ul>
        </div>
        <router-link to="/admin/products" class="btn btn--primary">Управление товарами</router-link>
        <router-link to="/admin/orders" class="btn btn--secondary">Управление заказами</router-link>
    <Router-View />
    </div>
</template>

<style scoped>
* {
    margin-bottom: 20px;
}
.apmin-panel {
    padding: 20px;
    border: 2px solid var(--color-border);
    border-radius: 0.5rem;
}
.apmin-panel h1 {
    text-align: center;
    margin-bottom: 20px;
}
.info {
    margin-top: 20px;
}
.info ul {
    list-style-type: none;
    padding: 0;
}
.btn {
    display: inline-block;
    padding: 10px 15px;
    margin-right: 10px;
    text-decoration: none;
    color: #fff;
    border-radius: 5px;
}
.btn--primary {
    border: 1px solid var(--color-primary);
    background-color: var(--color-primary);
}
.btn--primary:hover {
    background-color: #ffffff;
    border-color: var(--color-primary);
    color: var(--color-primary);
}
.btn--secondary {
    border: 1px solid var(--color-primary);
    background-color: var(--color-primary);
}
.btn--secondary:hover {
    background-color: #ffffff;
    border-color: var(--color-primary);
    color: var(--color-primary);
}
</style>