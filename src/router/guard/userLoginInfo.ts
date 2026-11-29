import type { Router, LocationQueryRaw } from 'vue-router';
import NProgress from 'nprogress'; // progress bar

import { useUserStore, useAppStore } from '@/store';
import { isLogin } from '@/utils/auth';

export default function setupUserLoginInfoGuard(router: Router) {
  router.beforeEach(async (to, _from, next) => {
    NProgress.start();
    const userStore = useUserStore();
    const appStore = useAppStore();
    appStore.init();
    if (isLogin()) {
      if (!userStore.role) {
        try {
          await userStore.info();
        } catch (error) {
          await userStore.logout();
          next({
            name: 'login',
            query: {
              redirect: to.name === 'login' ? undefined : to.name,
              ...to.query,
            } as LocationQueryRaw,
          });
          return;
        }
      }

      // 已绑定二步认证时, 验证动态码前只允许停留在二步认证页
      if (userStore.need_two_factor) {
        if (to.name !== 'TwoFactor') {
          next({ name: 'TwoFactor' });
          return;
        }
        next();
        return;
      }

      // 首次登录或密码已过有效期时, 未修改密码前只允许停留在修改密码页
      if (userStore.need_change_password) {
        if (to.name !== 'ChangePassword') {
          next({ name: 'ChangePassword' });
          return;
        }
        next();
        return;
      }

      // 已开启二步认证但未绑定时, 修改密码后再进行绑定, 绑定或跳过前只允许停留在二步认证页
      if (userStore.need_bind_two_factor) {
        if (to.name !== 'TwoFactor') {
          next({ name: 'TwoFactor' });
          return;
        }
        next();
        return;
      }

      if (to.name === 'ChangePassword' || to.name === 'TwoFactor') {
        next({ name: 'Workplace' });
        return;
      }

      next();
    } else {
      if (
        to.name === 'reseller' ||
        to.name === 'login' ||
        to.name === 'InviteRegister' ||
        to.name === 'admin' ||
        to.name === 'UserAgreement' ||
        to.name === 'PrivacyPolicy'
      ) {
        next();
        return;
      }
      next({
        name: 'login',
        query: {
          redirect: to.name === 'login' ? undefined : to.name,
          ...to.query,
        } as LocationQueryRaw,
      });
    }
  });
}
