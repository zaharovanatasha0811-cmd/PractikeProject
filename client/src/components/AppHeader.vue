<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import {
  DialogRoot,
  DialogTrigger,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogTitle,
  DialogClose,
  DropdownMenuRoot,
  DropdownMenuTrigger,
  DropdownMenuPortal,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from 'reka-ui'
import {
  Search,
  ShoppingCart,
  Menu,
  X,
  LogOut,
  User,
  Compass,
} from '@lucide/vue'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import { apiRequest } from '@/services/api'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const cartStore = useCartStore()

const searchQuery = ref('')
const mobileMenuOpen = ref(false)

const currentSectionLabel = computed(() => route.meta?.title || 'Каталог')

const navItems = computed(() => {
  const items = [{ label: 'Каталог', path: '/' }]

  if (authStore.role === 'guest' || authStore.role === 'client') {
    items.push({ label: 'Корзина', path: '/cart' })
  }
  if (authStore.role === 'client') {
    items.push({ label: 'Мои заказы', path: '/orders' })
  }
  if (authStore.role === 'courier') {
    items.push({ label: 'Активные доставки', path: '/courier' })
  }
  if (authStore.role === 'admin') {
    items.push({ label: 'Панель администратора', path: '/admin' })
  }

  return items
})

function navigateTo(path) {
  router.push(path)
  mobileMenuOpen.value = false
}

function handleSearch() {
  router.push({
    path: '/',
    query: searchQuery.value.trim() ? { q: searchQuery.value.trim() } : {},
  })
  mobileMenuOpen.value = false
}

async function handleLogout() {
  try {
    await apiRequest('/auth/logout', { method: 'POST' })
  } catch {
  } finally {
    authStore.logout()
    mobileMenuOpen.value = false
    router.push('/')
  }
}
</script>

<template>
  <header class="header">
    <div class="container header__inner">
      <RouterLink to="/" class="brand">
        <span class="brand__name">FastFoodDelivery</span>
      </RouterLink>

      <form class="search desktop-only" @submit.prevent="handleSearch">
        <input
          v-model="searchQuery"
          type="search"
          class="search__input"
          placeholder="Найти блюдо..."
          aria-label="Поиск по товарам"
        />
        <button type="submit" class="search__btn" aria-label="Искать">
          <Search :size="18" />
        </button>
      </form>

      <div class="actions">
        <DropdownMenuRoot>
          <DropdownMenuTrigger as-child>
            <button
              type="button"
              class="icon-btn desktop-only"
              :title="`Разделы (${currentSectionLabel})`"
              aria-label="Разделы сервиса"
            >
              <Compass :size="20" />
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuPortal>
            <DropdownMenuContent class="reka-dropdown-content" :side-offset="8" align="end">
              <DropdownMenuLabel class="reka-dropdown-label">
                Вы здесь: {{ currentSectionLabel }}
              </DropdownMenuLabel>
              <DropdownMenuSeparator class="reka-dropdown-separator" />
              <DropdownMenuItem
                v-for="item in navItems"
                :key="item.path"
                class="reka-dropdown-item"
                :class="{ 'is-active': route.path === item.path }"
                @select="navigateTo(item.path)"
              >
                {{ item.label }}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenuPortal>
        </DropdownMenuRoot>

        <RouterLink
          v-if="authStore.role === 'guest' || authStore.role === 'client'"
          to="/cart"
          class="icon-btn cart-btn"
          aria-label="Корзина"
        >
          <ShoppingCart :size="20" />
          <span v-if="cartStore.totalCount > 0" class="cart-btn__badge">
            {{ cartStore.totalCount }}
          </span>
        </RouterLink>

        <div class="auth-actions desktop-only">
          <RouterLink v-if="!authStore.isAuthenticated" to="/login" class="btn btn--primary">
            Войти
          </RouterLink>

          <template v-else>
            <span class="user-chip">
              <User :size="16" />
              {{ authStore.user?.name }}
            </span>
            <button type="button" class="btn btn--ghost" @click="handleLogout">
              <LogOut :size="16" />
              Выйти
            </button>
          </template>
        </div>

        <DialogRoot v-model:open="mobileMenuOpen">
          <DialogTrigger as-child>
            <button type="button" class="icon-btn mobile-only" aria-label="Открыть меню">
              <Menu :size="22" />
            </button>
          </DialogTrigger>

          <DialogPortal>
            <DialogOverlay class="drawer-overlay" />
            <DialogContent class="drawer-content">
              <div class="drawer-header">
                <DialogTitle class="drawer-title">Меню</DialogTitle>
                <DialogClose as-child>
                  <button type="button" class="icon-btn" aria-label="Закрыть меню">
                    <X :size="22" />
                  </button>
                </DialogClose>
              </div>

              <form class="search search--mobile" @submit.prevent="handleSearch">
                <input
                  v-model="searchQuery"
                  type="search"
                  class="search__input"
                  placeholder="Найти блюдо..."
                />
                <button type="submit" class="search__btn" aria-label="Искать">
                  <Search :size="18" />
                </button>
              </form>

              <nav class="mobile-nav">
                <RouterLink
                  v-for="item in navItems"
                  :key="item.path"
                  :to="item.path"
                  class="mobile-nav__link"
                  @click="mobileMenuOpen = false"
                >
                  {{ item.label }}
                </RouterLink>
              </nav>

              <div class="mobile-auth">
                <RouterLink
                  v-if="!authStore.isAuthenticated"
                  to="/login"
                  class="btn btn--primary btn--full"
                  @click="mobileMenuOpen = false"
                >
                  Войти
                </RouterLink>
                <template v-else>
                  <p class="mobile-auth__user">{{ authStore.user?.name }} ({{ authStore.role }})</p>
                  <button type="button" class="btn btn--ghost btn--full" @click="handleLogout">
                    Выйти из системы
                  </button>
                </template>
              </div>
            </DialogContent>
          </DialogPortal>
        </DialogRoot>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
}

.header__inner {
  display: grid;
  grid-template-columns: 1fr minmax(240px, 420px) 1fr;
  align-items: center;
  gap: 16px;
  min-height: 72px;
}

.brand {
  justify-self: start;
  display: flex;
  flex-direction: column;
}

.brand__name {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--color-primary);
  line-height: 1.1;
}

.brand__desc {
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

.search {
  justify-self: center;
  display: flex;
  align-items: center;
  width: 100%;
  border: 1px solid var(--color-border);
  border-radius: 40px;
  background: var(--color-bg);
  overflow: hidden;
}

.search__input {
  width: 100%;
  border: none;
  background: transparent;
  padding: 8px 12px;
  font-size: 0.9rem;

}

.search__input:focus {
  outline: none;
}

.search__btn {
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  color: var(--color-text-muted);
  padding: 8px 12px;
  cursor: pointer;
}

.search__btn:hover {
  color: var(--color-primary);
}

.actions {
  justify-self: end;
  display: flex;
  align-items: center;
  gap: 10px;
}

.auth-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.9rem;
  font-weight: 500;
  padding: 0 8px;
}

.icon-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius);
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  color: var(--color-text);
  cursor: pointer;
  transition: border-color 0.15s, color 0.15s;
}

.icon-btn:hover {
  border-color: var(--color-primary);
}

.cart-btn__badge {
  position: absolute;
  top: -6px;
  right: -6px;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--color-primary);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: var(--radius);
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid transparent;
  transition: background-color 0.15s, border-color 0.15s;
}

.btn--primary {
  background: var(--color-primary);
  color: #fff;
}

.btn--primary:hover {
  border-color: var(--color-primary);
  background: #ffffff;
  color: var(--color-primary);
}

.btn--ghost {
  background: transparent;
  border-color: var(--color-border);
  color: var(--color-text);
}

.btn--ghost:hover {
  background: var(--color-bg);
}

.btn--full {
  width: 100%;
}

.mobile-only {
  display: none;
}

@media (max-width: 796px) {
  .header__inner {
    display: flex;
    justify-content: space-between;
  }

  .desktop-only {
    display: none;
  }

  .mobile-only {
    display: inline-flex;
  }
}
</style>

<style>
.reka-dropdown-content {
  z-index: 60;
  min-width: 220px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 6px;
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.12);
}

.reka-dropdown-label {
  padding: 6px 10px;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-text-muted);
}

.reka-dropdown-separator {
  height: 1px;
  background: var(--color-border);
  margin: 4px 0;
}

.reka-dropdown-item {
  padding: 8px 10px;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--color-text);
  cursor: pointer;
  outline: none;
  user-select: none;
}

.reka-dropdown-item[data-highlighted],
.reka-dropdown-item:hover {
  background: var(--color-bg);
  color: var(--color-primary);
}

.reka-dropdown-item.is-active {
  font-weight: 700;
  color: var(--color-primary);
}

.drawer-overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  background: rgba(15, 23, 42, 0.45);
}

.drawer-content {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 60;
  width: min(320px, 85vw);
  background: var(--color-surface);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  box-shadow: -4px 0 24px rgba(0, 0, 0, 0.12);
}

.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.drawer-title {
  font-size: 1.1rem;
  font-weight: 700;
}

.search--mobile {
  max-width: 100%;
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mobile-nav__link {
  padding: 10px 12px;
  border-radius: var(--radius);
  font-weight: 500;
}

.mobile-nav__link:hover,
.mobile-nav__link.router-link-active {
  background: var(--color-bg);
  color: var(--color-primary);
}

.mobile-auth {
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  border-top: 1px solid var(--color-border);
  padding-top: 16px;
}

.mobile-auth__user {
  font-size: 0.9rem;
  color: var(--color-text-muted);
}
</style>
