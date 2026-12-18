<script setup lang="js">
import { Clock, Truck, Check } from '@lucide/vue'
import {
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperRoot,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from 'reka-ui'

const steps = [
  {
    step: 1,
    title: 'В работе',
    description: 'Взят в работу',
    icon: Clock,
  },
  {
    step: 2,
    title: 'В доставке',
    description: 'Заказ передан курьеру',
    icon: Truck,
  },
  {
    step: 3,
    title: 'Доставлен',
    description: 'Ваш заказ доставлен',
    icon: Check,
  },
]
</script>

<template>
  <main class="confirmation-page">
    <div class="order-confirmation">
      <h1>Спасибо за заказ!</h1>
      <p class="subtitle">
        Ваш заказ был успешно оформлен. Мы свяжемся с вами в ближайшее время.
      </p>

      <StepperRoot :default-value="2" class="stepper">
        <StepperItem
          v-for="(item, index) in steps"
          :key="item.step"
          :step="item.step"
          class="stepper-item"
        >
          <StepperTrigger class="stepper-trigger">
            <StepperIndicator class="stepper-indicator">
              <component :is="item.icon" :size="20" />
            </StepperIndicator>
          </StepperTrigger>

          <StepperSeparator
            v-if="index < steps.length - 1"
            class="stepper-separator"
          />

          <div class="stepper-text">
            <StepperTitle class="stepper-title">{{ item.title }}</StepperTitle>
            <StepperDescription class="stepper-desc">
              {{ item.description }}
            </StepperDescription>
          </div>
        </StepperItem>
      </StepperRoot>

      <RouterLink to="/" class="btn btn--primary">Вернуться на главную</RouterLink>
    </div>
  </main>
</template>

<style scoped>
.confirmation-page {
  display: flex;
  justify-content: center;
  padding: 20px 0;
  width: 100%;
}

.order-confirmation {
  width: 100%;
  max-width: 680px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 36px 28px;
  text-align: center;
}

.order-confirmation h1 {
  font-size: 1.75rem;
  font-weight: 800;
  margin-bottom: 8px;
}

.subtitle {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  margin-bottom: 36px;
}

.stepper {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  width: 100%;
  margin-bottom: 40px;
}

.stepper-item {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 0 8px;
}

.stepper-trigger {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 999px;
  border: 2px solid var(--color-border);
  background: var(--color-surface);
  color: var(--color-text-muted);
  cursor: pointer;
  transition: background-color 0.2s, border-color 0.2s, color 0.2s;
}

.stepper-item[data-state='completed'] .stepper-trigger,
.stepper-item[data-state='active'] .stepper-trigger {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: #ffffff;
}

.stepper-indicator {
  display: flex;
  align-items: center;
  justify-content: center;
}

.stepper-separator {
  position: absolute;
  top: 21px;
  left: calc(50% + 26px);
  right: calc(-50% + 26px);
  height: 2px;
  background: var(--color-border);
  z-index: 1;
}

.stepper-separator[data-state='completed'] {
  background: var(--color-primary);
}

.stepper-text {
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stepper-title {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--color-text);
}

.stepper-item[data-state='inactive'] .stepper-title {
  color: var(--color-text-muted);
}

.stepper-desc {
  font-size: 0.8rem;
  color: var(--color-text-muted);
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 20px;
  border-radius: var(--radius);
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid transparent;
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s;
}

.btn--primary {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: #ffffff;
}

.btn--primary:hover {
  background: #ffffff;
  color: var(--color-primary);
}

@media (max-width: 600px) {
  .order-confirmation {
    padding: 24px 16px;
  }

  .stepper-desc {
    display: none;
  }

  .stepper-trigger {
    width: 38px;
    height: 38px;
  }

  .stepper-separator {
    top: 18px;
    left: calc(50% + 22px);
    right: calc(-50% + 22px);
  }
}
</style>
