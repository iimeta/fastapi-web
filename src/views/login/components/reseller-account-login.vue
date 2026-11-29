<template>
  <a-form
    ref="formRef"
    :model="form"
    :rules="rules"
    layout="vertical"
    size="large"
    class="login-form"
    @submit="handleLogin"
  >
    <a-form-item field="username" hide-label>
      <a-input
        v-model="form.username"
        :placeholder="$t('login.account.placeholder.username')"
        allow-clear
      />
    </a-form-item>
    <a-form-item field="password" hide-label>
      <a-input-password
        v-model="form.password"
        :placeholder="$t('login.account.placeholder.password')"
        allow-clear
      />
    </a-form-item>
    <div class="remember-me">
      <a-checkbox :model-value="loginConfig.rememberMe" @change="setRememberMe">
        {{ $t('login.remember_me') }}
      </a-checkbox>
      <span class="tabs-extra-link" @click="$emit('toggleForget')">{{
        $t('login.form.forget')
      }}</span>
    </div>
    <a-button class="btn" :loading="loading" type="primary" html-type="submit"
      >{{ $t('login.button') }}
    </a-button>
    <div class="agreement">
      <a-checkbox v-model="isAgreed">
        {{ $t('login.agreement') }}
      </a-checkbox>
      <a-link href="/user-agreement" target="_blank">
        {{ $t('login.user_agreement') }}
      </a-link>
      {{ $t('login.and') }}
      <a-link href="/privacy-policy" target="_blank">
        {{ $t('login.privacy_policy') }}
      </a-link>
    </div>
  </a-form>
</template>

<script lang="ts" setup>
  import { ref, toRefs, reactive } from 'vue';
  import { useI18n } from 'vue-i18n';
  import { useStorage } from '@vueuse/core';
  import { useUserStore } from '@/store';
  import { ValidatedError, Message } from '@arco-design/web-vue';
  import { useRouter } from 'vue-router';

  const { t } = useI18n();
  const router = useRouter();
  const userStore = useUserStore();
  const loading = ref(false);
  const isAgreed = useStorage('login-agreement', false);

  defineEmits(['toggleForget']);

  const loginConfig = useStorage('login-config', {
    rememberMe: true,
    username: '',
    password: '',
  });

  const data = reactive({
    form: {
      username: loginConfig.value.username,
      password: loginConfig.value.password,
      captcha: '',
      uuid: '',
    },
    rules: {
      username: [
        { required: true, message: t('login.account.error.required.username') },
      ],
      password: [
        { required: true, message: t('login.account.error.required.password') },
      ],
      captcha: [
        { required: true, message: t('login.account.error.required.captcha') },
      ],
    },
  });

  const { form, rules } = toRefs(data);

  /**
   * 登录
   *
   * @param errors 表单验证错误
   * @param values 表单数据
   */
  const handleLogin = ({
    errors,
    values,
  }: {
    errors: Record<string, ValidatedError> | undefined;
    values: Record<string, any>;
  }) => {
    if (loading.value) return;
    if (!isAgreed.value) {
      Message.warning(t('login.error.agreement'));
      return;
    }
    if (!errors) {
      loading.value = true;
      userStore
        .login({
          account: values.username,
          // password: encryptByRsa(values.password) || '',
          password: values.password,
          terminal: 'web',
          channel: 'reseller',
          method: 'account',
          domain: window.location.hostname,
          path: window.location.pathname,
        })
        .then((res) => {
          window.localStorage.setItem('userRole', 'reseller');
          // 已绑定二步认证的先验证动态码, 未绑定的先修改密码再绑定
          if (res?.need_two_factor) {
            router.push({ name: 'TwoFactor' });
            return;
          }
          if (res?.need_change_password) {
            router.push({ name: 'ChangePassword' });
            return;
          }
          if (res?.need_bind_two_factor) {
            router.push({ name: 'TwoFactor' });
            return;
          }
          const { redirect, ...othersQuery } = router.currentRoute.value.query;
          router.push({
            name: (redirect as string) || 'Workplace',
            query: {
              ...othersQuery,
            },
          });
          const { rememberMe } = loginConfig.value;
          const { username } = values;
          loginConfig.value.username = rememberMe ? username : '';
          Message.success(t('login.success'));
        })
        .catch(() => {
          // ignore
        })
        .finally(() => {
          loading.value = false;
        });
    }
  };

  /**
   * 记住我
   *
   * @param value 是否记住我
   */
  const setRememberMe = (value: boolean) => {
    loginConfig.value.rememberMe = value;
  };
</script>

<script lang="ts">
  export default {
    name: 'ResellerAccountLogin',
  };
</script>

<style lang="less" scoped>
  @import '../style/login-form-shared.less';

  .login-form {
    margin-top: 16px;

    .captcha {
      width: 111px;
      height: 36px;
      margin: 0 0 0 5px;
      cursor: pointer;
    }

    .remember-me {
      display: flex;
      justify-content: space-between;
      .arco-checkbox {
        padding-left: 0;
      }
    }

    .tabs-extra-link {
      cursor: pointer;
      color: rgb(var(--primary-6));
      font-size: 14px;
      &:hover {
        color: rgb(var(--primary-5));
      }
    }

    .btn {
      border-radius: 4px;
      box-shadow: 0 0 0 1px #05f, 0 2px 1px rgba(0, 0, 0, 0.15);
      font-size: 14px;
      font-weight: 500;
      height: 40px;
      line-height: 22px;
      margin: 20px 0 12px;
      width: 100%;
    }

    .agreement {
      margin-top: 10px;
      display: flex;
      align-items: center;
      .arco-checkbox {
        padding-left: 0;
      }
      a:hover {
        color: rgb(var(--primary-5));
      }
    }
  }
</style>
