<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { apiRequest } from '@/services/api'

const router = useRouter()

const form = reactive({
  name: '',
  email: '',
  phone: '',
  password: '',
})

const fieldErrors = ref({})
const generalError = ref('')
const isSuccess = ref(false)
const isLoading = ref(false)

async function handleRegister() {
  fieldErrors.value = {}
  generalError.value = ''
  isLoading.value = true

  try {
    await apiRequest('/auth/registration', {
      method: 'POST',
      body: JSON.stringify({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        password: form.password,
      }),
    })

    isSuccess.value = true
    setTimeout(() => {
      router.push('/login')
    }, 1200)
  } catch (err) {
    if (err.status === 422 && err.data?.error?.errors) {
      fieldErrors.value = err.data.error.errors
    } else {
      generalError.value = err.message || 'Не удалось выполнить регистрацию.'
    }
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <section class="auth-page">
    <div class="auth-card">
      <h1 class="auth-card__title">Регистрация</h1>
      <p class="auth-card__subtitle">Создайте аккаунт клиента для оформления заказов</p>

      <div v-if="isSuccess" class="alert alert--success" role="status">
        Регистрация прошла успешно! Перенаправляем на страницу входа...
      </div>

      <div v-if="generalError" class="alert alert--error" role="alert">
        {{ generalError }}
      </div>

      <form class="auth-form" @submit.prevent="handleRegister" novalidate>
        <div class="field">
          <label for="reg-name" class="field__label">Имя</label>
          <input
            id="reg-name"
            v-model="form.name"
            type="text"
            class="field__input"
            placeholder="Иван"
            required
          />
          <span v-if="fieldErrors.name" class="field__error">{{ fieldErrors.name[0] }}</span>
        </div>

        <div class="field">
          <label for="reg-email" class="field__label">E-mail</label>
          <input
            id="reg-email"
            v-model="form.email"
            type="email"
            class="field__input"
            placeholder="ivan@yandex.ru"
            required
          />
          <span v-if="fieldErrors.email" class="field__error">{{ fieldErrors.email[0] }}</span>
        </div>

        <div class="field">
          <label for="reg-phone" class="field__label">Телефон</label>
          <input
            id="reg-phone"
            v-model="form.phone"
            type="tel"
            class="field__input"
            placeholder="+7 000 000-00-00"
            required
          />
          <span v-if="fieldErrors.phone" class="field__error">{{ fieldErrors.phone[0] }}</span>
        </div>

        <div class="field">
          <label for="reg-password" class="field__label">Пароль</label>
          <input
            id="reg-password"
            v-model="form.password"
            type="password"
            class="field__input"
            placeholder="Минимум 8 символов (A-z и цифра)"
            required
          />
          <span v-if="fieldErrors.password" class="field__error">{{ fieldErrors.password[0] }}</span>
        </div>

        <button type="submit" class="btn btn--primary btn--full" :disabled="isLoading">
          {{ isLoading ? 'Создаём аккаунт...' : 'Зарегистрироваться' }}
        </button>
      </form>

      <div class="auth-card__footer">
        <span>Уже есть аккаунт?</span>
        <RouterLink to="/login" class="btn btn--ghost btn--full">
          Войти
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.auth-page {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px 0;
}

.auth-card {
  width: 100%;
  max-width: 420px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 28px;
}

.auth-card__title {
  font-size: 1.5rem;
  font-weight: 700;
}

.auth-card__subtitle {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  margin-top: 4px;
  margin-bottom: 20px;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.field__label {
  font-size: 0.9rem;
  font-weight: 600;
}

.field__input {
  padding: 10px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-bg);
}

.field__error {
  font-size: 0.8rem;
  color: var(--color-danger);
}

.alert {
  padding: 10px 12px;
  border-radius: var(--radius);
  font-size: 0.9rem;
  margin-bottom: 16px;
}

.alert--error {
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: var(--color-danger);
}

.alert--success {
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  color: #15803d;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 16px;
  border-radius: var(--radius);
  font-weight: 600;
  cursor: pointer;
  border: 1px solid transparent;
}

.btn--primary {
  background: var(--color-primary);
  color: #fff;
}

.btn--primary:hover:not(:disabled) {
  background: var(--color-primary-hover);
}

.btn--ghost {
  background: transparent;
  color: var(--color-text);
}

.btn--ghost:hover {
  background: var(--color-bg);
}

.btn--full {
  width: 100%;
}

.auth-card__footer {
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  font-size: 0.9rem;
  color: var(--color-text-muted);
}
</style>
