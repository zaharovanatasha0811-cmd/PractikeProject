<script setup lang="js">
import cheeseburgerImg from '@/assets/images/cheeseburger.jpg'
import friesImg from '@/assets/images/fries.jpg'
import colaImg from '@/assets/images/cola.jpg'
</script>

<template>
  <main class="shopping-cart">
    <div class="cart-header">
      <h1>Корзина товаров</h1>
      <RouterLink to="/account" class="back-link">В личный кабинет</RouterLink>
    </div>

    <div class="cart-layout">
      <div class="container-cart">
        <div class="cart-item">
          <img :src="cheeseburgerImg" alt="Чизбургер" class="cart-item__img" />
          <div class="item-details">
            <h2>Чизбургер</h2>
            <p class="item-price">Цена: 106 ₽</p>
            <div class="item-controls">
              <div class="qty-control">
                <button type="button" class="qty-btn">−</button>
                <span class="qty-value">2</span>
                <button type="button" class="qty-btn">+</button>
              </div>
              <span class="item-subtotal">212 ₽</span>
              <button type="button" class="btn btn--danger">Удалить</button>
            </div>
          </div>
        </div>

        <div class="cart-item">
          <img :src="friesImg" alt="Картошка фри" class="cart-item__img" />
          <div class="item-details">
            <h2>Картошка фри</h2>
            <p class="item-price">Цена: 120 ₽</p>
            <div class="item-controls">
              <div class="qty-control">
                <button type="button" class="qty-btn">−</button>
                <span class="qty-value">1</span>
                <button type="button" class="qty-btn">+</button>
              </div>
              <span class="item-subtotal">120 ₽</span>
              <button type="button" class="btn btn--danger">Удалить</button>
            </div>
          </div>
        </div>

        <div class="cart-item">
          <img :src="colaImg" alt="Кола" class="cart-item__img" />
          <div class="item-details">
            <h2>Кола</h2>
            <p class="item-price">Цена: 117 ₽</p>
            <div class="item-controls">
              <div class="qty-control">
                <button type="button" class="qty-btn">−</button>
                <span class="qty-value">1</span>
                <button type="button" class="qty-btn">+</button>
              </div>
              <span class="item-subtotal">117 ₽</span>
              <button type="button" class="btn btn--danger">Удалить</button>
            </div>
          </div>
        </div>
      </div>

      <aside class="cart-summary">
        <h2>Итого</h2>
        <div class="summary-row">
          <span>Товаров:</span>
          <span>4</span>
        </div>
        <div class="summary-row summary-row--total">
          <span>К оплате:</span>
          <span>449 рублей</span>
        </div>

        <RouterLink to="/account/order/confirmation" class="btn btn--primary btn--full">
          Оформить заказ
        </RouterLink>
        <button type="button" class="btn btn--ghost btn--full">
          Очистить корзину
        </button>
      </aside>
    </div>
  </main>
</template>

<style scoped>
.shopping-cart {
  max-width: 960px;
  margin: 0 auto;
  padding: 20px 0;
  width: 100%;
}

.cart-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
}

.back-link {
  font-size: 1rem;
  color: var(--color-text-muted);
  text-decoration: none;
}

.back-link:hover {
  color: var(--color-primary);
}

.cart-layout {
  display: grid;
  grid-template-columns: 1fr 280px;
  gap: 24px;
  align-items: start;
}

.container-cart {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.cart-item {
  display: flex;
  align-items: center;
  gap: 16px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  padding: 16px;
  border-radius: var(--radius);
}

.cart-item__img {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: var(--radius);
  background: #ffffff;
  flex-shrink: 0;
}

.item-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.item-details h2 {
  font-size: 1.1rem;
  font-weight: 700;
}

.item-price {
  font-size: 0.9rem;
  color: var(--color-text-muted);
}

.item-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 8px;
}

.qty-control {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--color-border);
  overflow: hidden;
}

.qty-btn {
  width: 32px;
  height: 32px;
  border: none;
  background: var(--color-bg);
  color: var(--color-text);
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
}

.qty-btn:hover {
  background: #e2e8f0;
}

.qty-value {
  min-width: 32px;
  text-align: center;
  font-weight: 600;
  font-size: 0.95rem;
}

.item-subtotal {
  font-size: 1.05rem;
  font-weight: 700;
}

.cart-summary {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.cart-summary h2 {
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 4px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.95rem;
  color: var(--color-text-muted);
}

.summary-row--total {
  padding-top: 10px;
  border-top: 1px solid var(--color-border);
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--color-text);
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

.btn--ghost {
  background: transparent;
  color: var(--color-text);
}

.btn--ghost:hover {
  background: var(--color-bg);
}

.btn--danger {
  background-color: #dc3545;
  border-color: #dc3545;
}

.btn--danger:hover {
  background-color: #ffffff;
  color: #dc3545;
}

@media (max-width: 796px) {
  .cart-layout {
    grid-template-columns: 1fr;
  }

  .cart-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .cart-item {
    flex-direction: column;
    align-items: flex-start;
  }

  .cart-item__img {
    width: 100%;
    height: 180px;
  }
}
</style>
