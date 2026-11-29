import { defineStore } from 'pinia';
import {
  login as userLogin,
  logout as userLogout,
  getUserInfo,
  LoginData,
} from '@/api/auth';
import { setToken, clearToken, clearRole, setRole } from '@/utils/auth';
import { removeRouteListener } from '@/utils/route-listener';
import { UserState } from './types';
import useAppStore from '../app';

const useUserStore = defineStore('user', {
  state: (): UserState => ({
    user_id: undefined,
    account: undefined,
    name: undefined,
    avatar: undefined,
    email: undefined,
    phone: undefined,
    created_at: undefined,
    expires_at: undefined,
    role: '',
    rid: undefined,
    need_change_password: false,
    skip_old_password: false,
    need_two_factor: false,
    need_bind_two_factor: false,
    two_factor_force: false,
  }),

  getters: {
    userInfo(state: UserState): UserState {
      return { ...state };
    },
  },

  actions: {
    switchRoles() {
      return new Promise((resolve) => {
        this.role = this.role === 'user' ? 'admin' : 'user';
        resolve(this.role);
      });
    },
    // Set user's information
    setInfo(partial: Partial<UserState>) {
      this.$patch(partial);
    },

    // Reset user's information
    resetInfo() {
      this.$reset();
    },

    // Get user's information
    async info() {
      const res = await getUserInfo();
      this.setInfo(res.data);
      this.need_change_password = !!res.data.need_change_password;
      this.skip_old_password = !!res.data.skip_old_password;
      this.need_two_factor = !!res.data.need_two_factor;
      this.need_bind_two_factor = !!res.data.need_bind_two_factor;
      this.two_factor_force = !!res.data.two_factor_force;
    },

    // Login
    async login(loginForm: LoginData) {
      try {
        const res = await userLogin(loginForm);
        setToken(res.data.token);
        setRole(loginForm.channel);
        this.need_change_password = !!res.data.need_change_password;
        this.skip_old_password = !!res.data.skip_old_password;
        this.need_two_factor = !!res.data.need_two_factor;
        this.need_bind_two_factor = !!res.data.need_bind_two_factor;
        this.two_factor_force = !!res.data.two_factor_force;
        return res.data;
      } catch (err) {
        clearToken();
        throw err;
      }
    },
    logoutCallBack() {
      const appStore = useAppStore();
      this.resetInfo();
      clearToken();
      clearRole();
      removeRouteListener();
      appStore.clearServerMenu();
    },
    // Logout
    async logout() {
      try {
        await userLogout();
      } finally {
        this.logoutCallBack();
      }
    },
  },
});

export default useUserStore;
