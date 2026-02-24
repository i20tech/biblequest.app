import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/politique-de-confidentialite',
      name: 'politique-de-confidentialite',
      component: () => import('../views/PrivacyPolicyView.vue'),
    },
    {
      path: '/conditions-generales',
      name: 'conditions-generales',
      component: () => import('../views/TermsOfServiceView.vue'),
    }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth', top: 80 }
    }
    return { top: 0 }
  }
})

export default router
