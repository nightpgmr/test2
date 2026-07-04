import { createRouter, createWebHistory } from 'vue-router'
import { appName } from '@/config/app'
import { t } from '@/i18n'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
      meta: { titleKey: 'routes.home' },
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/auth/LoginView.vue'),
      meta: { titleKey: 'routes.login' },
    },
    {
      path: '/appointments/book',
      name: 'book-appointment',
      component: () => import('@/views/appointments/BookAppointmentView.vue'),
      meta: { titleKey: 'routes.bookAppointment' },
    },
    {
      path: '/register/doctor',
      name: 'doctor-register',
      component: () => import('@/views/auth/DoctorRegisterView.vue'),
      meta: { titleKey: 'routes.doctorRegister' },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
      meta: { titleKey: 'routes.notFound' },
    },
  ],
})

router.afterEach((to) => {
  const titleKey = to.meta.titleKey as string | undefined
  const pageTitle = titleKey ? t(titleKey) : ''
  document.title = pageTitle ? `${pageTitle} | ${appName()}` : appName()
})

export default router
