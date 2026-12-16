<script setup>
</script>

<template>
  <footer class="footer">
    <div class="container footer__inner">
      <div class="footer__brand">
        <h3 class="footer__title">FastFoodDelivery</h3>
      </div>

      <div class="foot-link">
        <div class="footer-links footer-links--left">
          <RouterLink to="/cart" class="router-link">
            Корзина
          </RouterLink>
          <RouterLink to="/#documents" class="router-link">
            Документы
          </RouterLink>
        </div>

        <div class="footer-links footer-links--center">
          <a href="https://www.telegram.org" target="_blank" rel="noopener noreferrer">
            Telegram
          </a>
          <a href="https://www.max.ru" target="_blank" rel="noopener noreferrer">
            Max
          </a>
        </div>

        <div class="footer-links footer-links--right">
          <RouterLink to="/" class="router-link">
            Каталог
          </RouterLink>
          <RouterLink to="/#reviews" class="router-link">
            Отзывы
          </RouterLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: auto;
  background-color: #0b0b0b;
  border-top: 1px solid #cbd5e1;
  padding: 40px 0;
  color: #ffffff;
  font-size: 1.25rem;
}

.footer__inner {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.footer__brand {
  text-align: center;
}

.footer__title {
  font-size: 1.25rem;
  font-weight: 800;
}

.foot-link {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  align-items: start;
  gap: 20px;
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 0.95rem;
  font-weight: 500;
}

.footer-links--left {
  align-items: flex-start;
}

.footer-links--center {
  align-items: center;
}

.footer-links--right {
  align-items: flex-end;
}

.footer-links a {
  transition: color 0.2s;
}

.footer-links a:hover {
  color: blue;
}

@media (max-width: 796px) {
  .foot-link {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .footer-links--left,
  .footer-links--center,
  .footer-links--right {
    align-items: center;
  }
}
</style>
