import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { title: 'Каталог' },
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/LoginView.vue'),
      meta: { title: 'Вход' },
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('@/views/RegisterView.vue'),
      meta: { title: 'Регистрация' },
    },
    {
      path: '/account',
      name: 'account',
      component: () => import('@/views/account/AccountView.vue'),
      meta: { title: 'Личный кабинет' },
    },
    {
      path: '/account/cart',
      name: 'cart',
      component: () => import('@/views/account/CartView.vue'),
      meta: { title: 'Корзина' },
    },
    {
      path: '/account/orders',
      name: 'orders',
      component: () => import('@/views/account/MyOrderView.vue'),
      meta: { title: 'Мои заказы' },
    },
    {
      path: '/account/orders/details',
      name: 'order-details',
      component: () => import('@/views/account/OrderDetailsView.vue'),
      meta: { title: 'Детали заказа' },
    },
    {
      path: '/account/order/confirmation',
      name: 'order-confirmation',
      component: () => import('@/views/account/OrderConfirmationView.vue'),
      meta: { title: 'Подтверждение заказа' },
    },
    {
      path: '/admin',
      name: 'admin',
      component: () => import('@/views/admin/AdminPanelView.vue'),
      meta: { title: 'Админ панель' },
    },
    {
      path: '/admin/orders',
      name: 'admin-orders',
      component: () => import('@/views/admin/OrderManagementView.vue'),
      meta: { title: 'Управление заказами' },
    },
    {
      path: '/admin/products',
      name: 'admin-products',
      component: () => import('@/views/admin/ProductManagementView.vue'),
      meta: { title: 'Управление товарами' },
    },

    {
      path: '/403',
      name: 'error403',
      component: () => import('@/views/error_pages/Error403View.vue'),
      meta: { title: 'Ошибка 403' },
    },
    {
      path: '/404',
      name: 'error404',
      component: () => import('@/views/error_pages/Error404View.vue'),
      meta: { title: 'Ошибка 404' },
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

export default router
