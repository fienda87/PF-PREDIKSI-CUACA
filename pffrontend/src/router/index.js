import { createRouter, createWebHistory } from 'vue-router';

// Import halaman
import HomeView from '@/views/HomePage.vue';
import APIView from '@/components/API.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView, 
  },

  {
    path: '/api',
    name: 'API',
    component: APIView,
  },
  // Jika ingin, bisa tambahkan route fallback 404
  {
    path: '/:catchAll(.*)',
    redirect: '/',
  }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;

