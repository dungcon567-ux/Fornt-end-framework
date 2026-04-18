import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

import bookDetail from '@/views/bookDetail.vue'
import bookForm from '@/views/bookForm.vue'
import bookList from '@/views/bookList.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/list',
      name: 'books',
      component: bookList,
    },
    {
      path: '/books/:id',
      name: 'detail',
      component: bookDetail,
    },
    {
      path: '/add',
      name: 'add',
      component: bookForm,
    },
    {
      path: '/edit/:id',
      name: 'edit',
      component: bookForm,
    },
  ],
})

export default router
