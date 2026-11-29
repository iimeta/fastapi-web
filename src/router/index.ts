import { createRouter, createWebHistory } from 'vue-router';
import NProgress from 'nprogress'; // progress bar
import 'nprogress/nprogress.css';

import { appRoutes } from './routes';
import { REDIRECT_MAIN, NOT_FOUND_ROUTE } from './routes/base';
import createRouteGuard from './guard';

NProgress.configure({ showSpinner: false }); // NProgress Configuration

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: 'login',
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/login/index.vue'),
      meta: {
        requiresAuth: false,
      },
    },
    {
      path: '/register/invite/:inviteCode',
      name: 'InviteRegister',
      component: () => import('@/views/login/index.vue'),
      meta: {
        requiresAuth: false,
      },
    },
    {
      path: '/reseller',
      name: 'reseller',
      component: () => import('@/views/login/reseller.vue'),
      meta: {
        requiresAuth: false,
      },
    },
    {
      path: '/change-password',
      name: 'ChangePassword',
      component: () => import('@/views/login/change-password.vue'),
      meta: {
        requiresAuth: true,
        hideInMenu: true,
      },
    },
    {
      path: '/two-factor',
      name: 'TwoFactor',
      component: () => import('@/views/login/two-factor.vue'),
      meta: {
        requiresAuth: true,
        hideInMenu: true,
      },
    },
    {
      path: '/user-agreement',
      name: 'UserAgreement',
      component: () => import('@/views/login/components/user-agreement.vue'),
      meta: {
        requiresAuth: false,
      },
    },
    {
      path: '/privacy-policy',
      name: 'PrivacyPolicy',
      component: () => import('@/views/login/components/privacy-policy.vue'),
      meta: {
        requiresAuth: false,
      },
    },
    ...appRoutes,
    REDIRECT_MAIN,
    {
      path: '/:adminPath',
      name: 'admin',
      component: () => import('@/views/login/admin.vue'),
      meta: {
        requiresAuth: false,
      },
    },
    NOT_FOUND_ROUTE,
  ],
  scrollBehavior() {
    return { top: 0 };
  },
});

createRouteGuard(router);

export default router;
