<script setup lang="js">
  
</script>

<template>
  <main class="main-page">
    <div class="info-section">
      <div class="image-wrapper order-mobile-2">
        <img src="@/assets/first-img.jpeg" alt="Рекламное фото" class="responsive-img">
      </div>
                
      <div class="info-text-block order-mobile-1">
        <h2 class="section-title">FastFoodDelivery</h2>
        <p class="section-paragraph">
          Самая лучшая доставка еды в Великом Новгороде. У нас есть разнообразное меню на любой вкус. Нас выбирают потому-что мы доставляем еду быстро и качественно. Вы всегда можете порадавать себя воспользовавшись нашей доставкой.
        </p>
      </div>
    </div>

    <div class="Stocks">
      
    </div>
    <div class="Catalog">
      <h1>Каталог блюд</h1>
      <p>Сейчас каталог пуст</p>
    </div>
  </main>
</template>

<style scoped>
.main-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 10px;
}

.info-section {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 40px;
  margin-bottom: 40px;
}

.hero-text-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.hero-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: #111827;
  line-height: 1.15;
  margin-bottom: 1.5rem;
}

.accent-text {
  color: #2563eb;
}

.desktop-only {
  display: none;
}

.info-text-block {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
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

.Catalog {
  text-align: center;
  margin-top: 40px;
}
</style>