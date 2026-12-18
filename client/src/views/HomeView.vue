<script setup lang="js">
import { ref } from 'vue'
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import cheeseburgerImg from '@/assets/images/cheeseburger.jpg'
import friesImg from '@/assets/images/fries.jpg'
import colaImg from '@/assets/images/cola.jpg'

const currentSlide = ref(0)

const promos = ref([
  {
    id: 1,
    badge: 'Акция недели',
    title: 'Скидка 20% на комбо дня',
    description: 'Чизбургер, картошка фри и кола по выгодной цене каждый день до 18:00.',
  },
  {
    id: 2,
    badge: 'Доставка 0 ₽',
    title: 'Бесплатная доставка от 990 ₽',
    description: 'Привезём горячий заказ по Великому Новгороду за 30 минут без доплат.',
  },
  {
    id: 3,
    badge: 'Подарок к заказу',
    title: 'Кола 0.5 л бесплатно',
    description: 'Добавьте в корзину два любых бургера и получите напиток в подарок.',
  },
])

const products = ref([
  {
    id: 1,
    title: 'Чизбургер',
    description: 'Чизбургер это чизбургер.',
    price: 106,
    image: cheeseburgerImg,
  },
  {
    id: 2,
    title: 'Картошка фри',
    description: 'Жареная и хрустящая картошка.',
    price: 120,
    image: friesImg,
  },
  {
    id: 3,
    title: 'Кола',
    description: 'Газированный напиток добрый кола 0.5 л.',
    price: 117,
    image: colaImg,
  },
])

function prevSlide() {
  currentSlide.value = (currentSlide.value - 1 + promos.value.length) % promos.value.length
}

function nextSlide() {
  currentSlide.value = (currentSlide.value + 1) % promos.value.length
}
</script>

<template>
  <main class="main-page">
    <div class="info-section">
      <div class="image-wrapper order-mobile-2">
        <img src="@/assets/images/first-img.jpeg" alt="Рекламное фото" class="responsive-img" />
      </div>

      <div class="info-text-block order-mobile-1">
        <h2 class="section-title">FastFoodDelivery</h2>
        <p class="section-paragraph">
          Самая лучшая доставка еды в Великом Новгороде. У нас есть разнообразное меню на любой вкус. Нас выбирают потому что мы доставляем еду быстро и качественно. Вы всегда можете порадовать себя, воспользовавшись нашей доставкой.
        </p>
      </div>
    </div>

    <section class="stocks" aria-label="Акции">
      <div class="carousel">
        <button type="button" class="carousel__arrow carousel__arrow--prev" aria-label="Предыдущая акция" @click="prevSlide">
          <ChevronLeft :size="22" />
        </button>

        <div class="carousel__viewport">
          <div class="carousel__track" :style="{ transform: `translateX(-${currentSlide * 100}%)` }">
            <article
              v-for="promo in promos"
              :key="promo.id"
              class="promo-slide"
            >
              <span class="promo-slide__badge">{{ promo.badge }}</span>
              <h3 class="promo-slide__title">{{ promo.title }}</h3>
              <p class="promo-slide__desc">{{ promo.description }}</p>
            </article>
          </div>
        </div>

        <button type="button" class="carousel__arrow carousel__arrow--next" aria-label="Следующая акция" @click="nextSlide">
          <ChevronRight :size="22" />
        </button>
      </div>

      <div class="carousel__dots">
        <button
          v-for="(promo, index) in promos"
          :key="promo.id"
          type="button"
          class="carousel__dot"
          :class="{ 'is-active': currentSlide === index }"
          :aria-label="`Акция ${index + 1}`"
          @click="currentSlide = index"
        />
      </div>
    </section>

    <section class="catalog">
      <h1 class="catalog__title">Каталог блюд</h1>

      <div v-if="products.length" class="catalog__grid">
        <article v-for="product in products" :key="product.id" class="product-card">
          <div class="product-card__media">
            <img :src="product.image" :alt="product.title" class="product-card__img" />
          </div>

          <div class="product-card__body">
            <h2 class="product-card__title">{{ product.title }}</h2>
            <p class="product-card__desc">{{ product.description }}</p>

            <div class="product-card__footer">
              <span class="product-card__price">{{ product.price }} ₽</span>
              <button type="button" class="product-card__btn">В корзину</button>
            </div>
          </div>
        </article>
      </div>

      <p v-else class="catalog__empty">Сейчас каталог пуст</p>
    </section>
  </main>
</template>

<style scoped>
.main-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 10px 0;
}

.info-section {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 40px;
  margin-bottom: 48px;
  width: 100%;
}

.image-wrapper {
  flex: 1;
}

.responsive-img {
  width: 100%;
  max-height: 440px;
  object-fit: cover;
  border-radius: var(--radius);
  display: block;
}

.info-text-block {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.section-title {
  font-size: 2.25rem;
  font-weight: 700;
  color: #111827;
}

.section-paragraph {
  font-size: 1.125rem;
  line-height: 1.625;
}

.stocks {
  width: 100%;
  margin-bottom: 48px;
}

.carousel {
  position: relative;
  display: flex;
  align-items: center;
}

.carousel__viewport {
  width: 100%;
  overflow: hidden;
  border-radius: var(--radius);
}

.carousel__track {
  display: flex;
  transition: transform 0.35s ease;
}

.promo-slide {
  min-width: 100%;
  padding: 40px 64px;
  background-color: var(--color-primary);
  color: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.promo-slide__badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  background: grey;
  font-size: 0.8rem;
  font-weight: 600;
}

.promo-slide__title {
  font-size: 1.75rem;
  font-weight: 800;
  line-height: 1.2;
}

.promo-slide__desc {
  font-size: 1rem;
  max-width: 560px;
  opacity: 0.92;
}

.carousel__arrow {
  position: absolute;
  z-index: 2;
  width: 40px;
  height: 40px;
  border-radius: 999px;
  border: 1px solid;
  background: black;
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.15s;
}

.carousel__arrow--prev {
  left: 12px;
}

.carousel__arrow--next {
  right: 12px;
}

.carousel__dots {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 14px;
}

.carousel__dot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  border: none;
  background: #cbd5e1;
  cursor: pointer;
  transition: background-color 0.2s, width 0.2s;
}

.carousel__dot.is-active {
  width: 24px;
  background: var(--color-primary);
}

.catalog {
  width: 100%;
}

.catalog__title {
  font-size: 2rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 28px;
}

.catalog__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.product-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.product-card__media {
  width: 100%;
  aspect-ratio: 4 / 3;
  background: #e2e8f0;
  overflow: hidden;
}

.product-card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.product-card__body {
  padding: 18px;
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 10px;
}

.product-card__title {
  font-size: 1.2rem;
  font-weight: 700;
}

.product-card__desc {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  flex: 1;
}

.product-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 8px;
  padding-top: 12px;
  border-top: 1px solid grey;
}

.product-card__price {
  font-size: 1.15rem;
  font-weight: 800;
}

.product-card__btn {
  padding: 8px 16px;
  border: 1px solid var(--color-primary);
  border-radius: var(--radius);
  background: var(--color-primary);
  color: #ffffff;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s;
}

.product-card__btn:hover {
  color: var(--color-primary);
  background: #ffffff;
  border: 1px solid var(--color-primary);
}

.catalog__empty {
  text-align: center;
  color: var(--color-text-muted);
}

@media (max-width: 960px) {
  .catalog__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 796px) {
  .info-section {
    flex-direction: column;
    gap: 24px;
  }

  .order-mobile-1 {
    order: 1;
  }

  .order-mobile-2 {
    order: 2;
  }

  .promo-slide {
    padding: 32px 52px;
  }

  .promo-slide__title {
    font-size: 1.35rem;
  }

  .catalog__grid {
    grid-template-columns: 1fr;
  }
}
</style>
