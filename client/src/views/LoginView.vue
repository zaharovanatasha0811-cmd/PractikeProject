<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { apiRequest } from '@/services/api'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const errorMessage = ref('')
const isLoading = ref(false)

async function handleLogin() {
  errorMessage.value = ''

  if (!email.value.trim() || !password.value) {
    errorMessage.value = 'Заполните e-mail и пароль.'
    return
  }

  isLoading.value = true
  try {
    const response = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        email: email.value.trim(),
        password: password.value,
      }),
    })

    const { user, token } = response.data
    authStore.setSession(user, token)

    if (user.role === 'admin') {
      router.push('/admin')
    } else if (user.role === 'courier') {
      router.push('/courier')
    } else {
      router.push('/')
    }
  } catch (err) {
    errorMessage.value =
      err.data?.error?.errors?.email?.[0] ||
      err.message ||
      'Неверный e-mail или пароль.'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <section class="auth-page">
    <div class="auth-card">
      <h1 class="auth-card__title">Вход в аккаунт</h1>

      <div v-if="errorMessage" class="alert alert--error" role="alert">
        {{ errorMessage }}
      </div>

      <form class="auth-form" @submit.prevent="handleLogin" novalidate>
        <div class="field">
          <label for="login-email" class="field__label">E-mail</label>
          <input
            id="login-email"
            v-model="email"
            type="email"
            class="field__input"
            placeholder="Введите почту"
            required
          />
        </div>

        <div class="field">
          <label for="login-password" class="field__label">Пароль</label>
          <input
            id="login-password"
            v-model="password"
            type="password"
            class="field__input"
            placeholder="Введите пароль"
            required
          />
        </div>

        <button type="submit" class="btn btn--primary btn--full" :disabled="isLoading">
          {{ isLoading ? 'Входим...' : 'Войти' }}
        </button>
      </form>

      <div class="auth-card__footer">
        <span>Нет аккаунта?</span>
        <RouterLink to="/register" class="btn btn--ghost btn--full">
          Зарегистрироваться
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
  gap: 16px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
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

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 16px;
  border-radius: var(--radius);
  font-weight: 600;
  cursor: pointer;
  border: 1px solid transparent;
  transition: background-color 0.15s;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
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
