import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/show_student.vue'

const routes = [
  {
    path: '/student_list',
    name: 'student_list',
    component: () => import("../views/show_student.vue"),  },
  {
    path: '/add_student',
    name: 'add_student',
    component: () => import("../views/adds_student.vue"),  },
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
