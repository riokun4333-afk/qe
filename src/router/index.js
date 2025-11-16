import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import CashierPage from '../views/CashierPage.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomePage
  },
  {
    path: '/cashier/:orderSN',
    name: 'Cashier',
    component: CashierPage
  },
  {
    path: '/payment/:orderSN',
    name: 'Payment',
    component: () => import('../views/PaymentConfirm.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

