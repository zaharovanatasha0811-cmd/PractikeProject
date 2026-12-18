<script setup lang="js">
const orders = [
    {
        id: 993,
        date: '17 декабря 2026, 11:25',
        delivery_address: 'г. Великий Новгород, ул. Большая Санкт-Петербургская, д. 25, кв. 14',
        status: 'В доставке',
        statusClass: 'status--delivery',
        total: 449,
    },
]
</script>

<template>
    <main class="orders-page">
        <h1>Управление заказами</h1>

        <section class="orders-content">
            <div class="content-header">
            <h2>Список заказов</h2>
            <span class="orders-count">Всего: {{ orders.length }}</span>
            </div>

            <div v-if="orders.length === 0" class="no-orders">
            <p>Нет заказов для отображения.</p>
            </div>

            <div v-else class="orders-list">
            <article v-for="order in orders" :key="order.id" class="order-card">
                <div class="order-card__top">
                <h3>Заказ #{{ order.id }}</h3>
                <span class="status-badge" :class="order.statusClass">
                    {{ order.status }}
                </span>
                </div>

                <p class="order-card__meta">Дата: {{ order.date }}</p>
                <p class="order-card__meta">Адрес доставки: {{ order.delivery_address }}</p>

                <div class="order-card__bottom">
                <span class="order-card__total">Сумма: {{ order.total }} ₽</span>
                <RouterLink to="/account/orders/details" class="btn btn--primary">
                    Подробнее
                </RouterLink>
                </div>
            </article>
            </div>
        </section>
    </main>
</template>

<style scoped>
.orders-page {
    padding: 20px 0;
    width: 100%;
}

.orders-container {
    display: grid;
    grid-template-columns: 300px 1fr;
    gap: 24px;
    align-items: start;
}

.orders-sidebar,
.orders-content {
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius);
    padding: 24px;
}

.orders-sidebar h1 {
    font-size: 1.5rem;
    margin-bottom: 10px;
}

.subtitle {
    font-size: 0.9rem;
    color: var(--color-text-muted);
    margin-bottom: 20px;
    line-height: 1.5;
}

.admin-nav {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.content-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 20px;
}

.content-header h2 {
    font-size: 1.3rem;
}

.orders-count {
    font-size: 0.9rem;
    color: var(--color-text-muted);
    font-weight: 600;
}

.orders-list {
    display: flex;
    flex-direction: column;
    gap: 14px;
}

.order-card {
    background: var(--color-bg);
    border: 1px solid var(--color-border);
    border-radius: var(--radius);
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.order-card__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 4px;
}

.order-card__top h3 {
    font-size: 1.15rem;
    font-weight: 700;
}

.order-card__meta {
    font-size: 0.9rem;
    line-height: 1.5;
}

.order-card__bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-top: 8px;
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
    white-space: nowrap;
}

.status--delivery {
    color: var(--color-primary);
    border: 1px solid var(--color-primary);
}

.no-orders {
    text-align: center;
    padding: 40px 20px;
    color: var(--color-text-muted);
}

.btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 9px 15px;
    text-decoration: none;
    color: #fff;
    border-radius: var(--radius);
    font-size: 0.9rem;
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
    background-color: #6c757d;
    border-color: #6c757d;
}

.btn--secondary:hover {
    background-color: #5a6268;
}

@media (max-width: 796px) {
    .orders-container {
        grid-template-columns: 1fr;
    }

    .order-card__top,
    .order-card__bottom {
        flex-direction: column;
        align-items: flex-start;
    }

    .order-card__bottom .btn {
        width: 100%;
    }
}
</style>
