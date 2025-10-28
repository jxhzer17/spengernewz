// Composables
import {createRouter, createWebHistory} from 'vue-router'

export const Routes = {
  HOME: 'home',
  SIGNIN: 'signin',
  SIGNUP: 'signup',
  POST_MANAGER: 'post manager',
};

const routes = [
  {
    path: '/',
    name: Routes.HOME,
    component: () => import('@/views/Home.vue'),
  },
  {
    path: '/signin',
    name: Routes.SIGNIN,
    component: () => import('@/views/auth/SignIn.vue')
  },
  {
    path: '/signup',
    name: Routes.SIGNUP,
    component: () => import('@/views/auth/SignUp.vue')
  },
  {
    path: '/manage-posts',
    name: Routes.POST_MANAGER,
    component: () => import('@/views/ManagePosts.vue')
  },
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
})

export default router
