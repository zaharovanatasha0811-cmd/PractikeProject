<script setup lang="js">
import cheeseburgerImg from '@/assets/images/cheeseburger.jpg'
import friesImg from '@/assets/images/fries.jpg'
import colaImg from '@/assets/images/cola.jpg'

const products = [
  {
    id: 1,
    name: 'Чизбургер',
    description: 'Чизбургер это чизбургер.',
    price: 106,
    quantity: 25,
    image: cheeseburgerImg,
  },
  {
    id: 2,
    name: 'Картошка фри',
    description: 'Жареная и хрустящая картошка.',
    price: 120,
    quantity: 40,
    image: friesImg,
  },
  {
    id: 3,
    name: 'Кола',
    description: 'Газированный напиток добрый кола 0.5 л.',
    price: 117,
    quantity: 18,
    image: colaImg,
  },
]
</script>

<template>
  <main class="products-page">
    <div class="products-container">
      <aside class="products-sidebar">
        <form class="create-product">
          <h2>Новый товар</h2>

          <div class="form-group">
            <label for="productName">Название продукта:</label>
            <input type="text" id="productName" placeholder="НАЗВАНИЕ" />
          </div>

          <div class="form-group">
            <label for="productDescription">Описание продукта:</label>
            <textarea id="productDescription" rows="3" placeholder="ОПИСАНИЕ"></textarea>
          </div>

          <div class="form-group">
            <label for="productPrice">Цена продукта (₽):</label>
            <input type="number" id="productPrice" min="0" placeholder="МНОГО ДЕНЕГ(Число)" />
          </div>

          <div class="form-group">
            <label for="productQuantity">Количество в наличии:</label>
            <input type="number" id="productQuantity" min="0" placeholder="НЕМАЛО(Число)" />
          </div>

          <button type="button" class="btn btn--primary btn--full">Создать продукт</button>
        </form>
      </aside>

      <section class="products-content">
        <div class="content-header">
          <h2>Список товаров</h2>
          <span class="products-count">Всего: {{ products.length }}</span>
        </div>

        <div v-if="products.length === 0" class="no-products">
          <p>Нет товаров для отображения.</p>
        </div>

        <div v-else class="products-list">
          <article v-for="product in products" :key="product.id" class="product-card">
            <img :src="product.image" :alt="product.name" class="product-card__img" />

            <div class="product-card__info">
              <div class="product-card__top">
                <h3>{{ product.name }}</h3>
                <span class="product-card__price">{{ product.price }} ₽</span>
              </div>

              <p class="product-card__desc">{{ product.description }}</p>

              <div class="product-card__bottom">
                <span class="product-card__qty">В наличии: {{ product.quantity }} шт.</span>
                <button type="button" class="btn btn--danger">Удалить</button>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  </main>
</template>

<style scoped>
.products-page {
  padding: 20px 0;
  width: 100%;
}

.products-container {
  display: grid;
  grid-template-columns: 340px 1fr;
  gap: 24px;
  align-items: start;
}

.products-sidebar,
.products-content {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 24px;
}

.create-product h2 {
  font-size: 1.15rem;
  margin-bottom: 14px;
}

.form-group {
  margin-bottom: 14px;
}

.form-group label {
  display: block;
  margin-bottom: 6px;
  font-weight: 600;
  font-size: 0.9rem;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-bg);
  box-sizing: border-box;
  font-family: inherit;
  font-size: 0.9rem;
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

.products-count {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  font-weight: 600;
}

.products-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.product-card {
  display: flex;
  align-items: center;
  gap: 16px;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 16px;
}

.product-card__img {
  width: 96px;
  height: 96px;
  object-fit: cover;
  border-radius: var(--radius);
  background: #ffffff;
  flex-shrink: 0;
}

.product-card__info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.product-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.product-card__top h3 {
  font-size: 1.1rem;
  font-weight: 700;
}

.product-card__price {
  font-size: 1.05rem;
  font-weight: 800;
  white-space: nowrap;
}

.product-card__desc {
  font-size: 0.9rem;
  color: var(--color-text-muted);
}

.product-card__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 8px;
}

.product-card__qty {
  font-size: 0.85rem;
  color: var(--color-text-muted);
  font-weight: 600;
}

.no-products {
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

.btn--danger {
  background-color: #dc3545;
  border-color: #dc3545;
  padding: 6px 12px;
  font-size: 0.85rem;
}

.btn--danger:hover {
  background-color: #ffffff;
  color: #dc3545;
}

@media (max-width: 796px) {
  .products-container {
    grid-template-columns: 1fr;
  }

  .product-card {
    flex-direction: column;
    align-items: flex-start;
  }

  .product-card__img {
    width: 100%;
    height: 180px;
  }

  .product-card__top,
  .product-card__bottom {
    width: 100%;
  }
}
</style>
