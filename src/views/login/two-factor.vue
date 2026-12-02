<template>
  <div
    class="root"
    :style="{
      backgroundImage: `url(${appStore.getBgImg})`,
      backgroundSize: '100% 100%',
    }"
  >
    <div class="logo">
      <img alt="logo" :src="appStore.getLogo" />
      <div class="logo-text">{{ appStore.getTitle }}</div>
    </div>
    <div class="container">
      <div class="left-banner"></div>
      <div class="login-card two-factor-card">
        <template v-if="isVerify">
          <div class="title">{{ $t('login.two_factor.verify.title') }}</div>
          <div class="subtitle">
            {{ $t('login.two_factor.verify.subtitle') }}
          </div>
        </template>
        <template v-else>
          <div class="title">{{ $t('login.two_factor.bind.title') }}</div>
          <div class="subtitle">
            {{ $t('login.two_factor.bind.subtitle') }}
          </div>
          <div class="qrcode">
            <a-spin :loading="secretLoading">
              <img v-if="qrcode" :src="qrcode" alt="qrcode" />
              <div v-else class="qrcode-empty"></div>
            </a-spin>
          </div>
          <div class="secret">
            <div>{{ $t('login.two_factor.bind.secret') }}</div>
            <a-typography-text
              v-if="secret.secret"
              class="secret-value"
              copyable
            >
              {{ secret.secret }}
            </a-typography-text>
            <a-link v-else @click="getSecret">
              {{ $t('login.two_factor.bind.refresh') }}
            </a-link>
          </div>
        </template>
        <a-form
          :model="form"
          :rules="rules"
          layout="vertical"
          size="large"
          class="two-factor-form"
          @submit="handleSubmit"
        >
          <a-form-item field="code" hide-label>
            <a-verification-code
              ref="codeRef"
              v-model="form.code"
              :formatter="codeFormatter"
              class="code-input"
              @finish="handleFinish"
            />
          </a-form-item>
          <a-button
            class="btn"
            type="primary"
            html-type="submit"
            :loading="loading"
          >
            {{
              isVerify
                ? $t('login.two_factor.verify.button')
                : $t('login.two_factor.bind.button')
            }}
          </a-button>
          <div v-if="!isVerify && !userStore.two_factor_force" class="skip">
            <div class="skip-tips">
              {{ $t('login.two_factor.skip.tips') }}
            </div>
            <a-link :disabled="loading" @click="handleSkip">
              {{ $t('login.two_factor.skip') }}
            </a-link>
          </div>
          <div class="back">
            <a-link @click="handleBack">
              {{ $t('login.two_factor.back') }}
            </a-link>
          </div>
        </a-form>
      </div>
    </div>
    <div class="footer">
      <Footer />
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { computed, nextTick, onMounted, reactive, ref } from 'vue';
  import { useRouter } from 'vue-router';
  import { useI18n } from 'vue-i18n';
  import { FieldRule, Message, ValidatedError } from '@arco-design/web-vue';
  import QRCode from 'qrcode';
  import { useAppStore, useUserStore } from '@/store';
  import {
    TwoFactorSecret,
    getTwoFactorSecret,
    bindTwoFactor,
    verifyTwoFactor,
    skipTwoFactor,
  } from '@/api/user-center';
  import Footer from '@/components/footer/index.vue';

  const { t } = useI18n();
  const router = useRouter();
  const appStore = useAppStore();
  const userStore = useUserStore();

  const loading = ref(false);
  const secretLoading = ref(false);
  const qrcode = ref('');
  const secret = ref<TwoFactorSecret>({} as TwoFactorSecret);
  const codeRef = ref();

  // 已绑定的验证动态码, 未绑定的绑定, 进入页面时确定, 避免验证通过后刷新用户信息时页面切换为绑定状态
  const isVerify = ref(!!userStore.need_two_factor);

  const form = reactive({
    code: '',
  });

  const rules = computed((): Record<string, FieldRule[]> => {
    return {
      code: [
        {
          required: true,
          message: t('login.two_factor.error.required.code'),
        },
        {
          match: /^\d{6}$/,
          message: t('login.two_factor.error.format.code'),
        },
      ],
    };
  });

  /**
   * 获取绑定密钥并生成二维码
   */
  const getSecret = () => {
    secretLoading.value = true;
    getTwoFactorSecret()
      .then(async (res) => {
        secret.value = res.data;
        qrcode.value = await QRCode.toDataURL(res.data.url, {
          width: 180,
          margin: 1,
        });
      })
      .catch(() => {
        // 错误信息由拦截器统一提示
      })
      .finally(() => {
        secretLoading.value = false;
      });
  };

  const gotoLogin = async (notifyServer = false) => {
    const { role } = userStore;
    if (notifyServer) {
      await userStore.logout();
    } else {
      userStore.logoutCallBack();
    }
    if (role === 'reseller') {
      router.replace({ name: 'reseller' });
    } else if (role === 'admin') {
      router.replace({
        path: `/${localStorage.getItem('adminPath') || 'admin'}`,
      });
    } else {
      router.replace({ name: 'login' });
    }
  };

  /**
   * 完成二步认证后, 按会话状态进入修改密码页或工作台, 进入工作台时与登录成功一致提示欢迎回来
   */
  const gotoNext = async () => {
    await userStore.info();
    if (userStore.need_change_password) {
      Message.success(t('login.two_factor.verify.success'));
      router.replace({ name: 'ChangePassword' });
      return;
    }
    router.replace({ name: 'Workplace' });
    Message.success(t('login.success'));
  };

  /**
   * 失败次数达到上限后会话失效, 返回登录页重新登录
   */
  const handleError = async () => {
    try {
      await userStore.info();
    } catch (error) {
      gotoLogin();
    }
  };

  /**
   * 聚焦到第一个未输入的动态码输入框
   */
  const focusCode = () => {
    nextTick(() => {
      codeRef.value?.$el?.querySelector('input')?.focus();
    });
  };

  /**
   * 动态码只允许输入数字, 删除时为空字符
   */
  const codeFormatter = (char: string) => {
    return char === '' || /^\d$/.test(char) ? char : false;
  };

  const submitCode = () => {
    if (loading.value) return;

    loading.value = true;
    const request = isVerify.value
      ? verifyTwoFactor({ code: form.code })
      : bindTwoFactor({ code: form.code });

    request
      .then(() => {
        gotoNext();
      })
      .catch(() => {
        form.code = '';
        focusCode();
        handleError();
      })
      .finally(() => {
        loading.value = false;
      });
  };

  const handleSubmit = ({
    errors,
  }: {
    errors: Record<string, ValidatedError> | undefined;
  }) => {
    if (errors) return;
    submitCode();
  };

  /**
   * 输入满6位后自动提交
   */
  const handleFinish = (value: string) => {
    if (/^\d{6}$/.test(value)) {
      submitCode();
    }
  };

  const handleSkip = () => {
    if (loading.value) return;
    loading.value = true;
    skipTwoFactor()
      .then(() => {
        gotoNext();
      })
      .catch(() => {
        // 错误信息由拦截器统一提示
      })
      .finally(() => {
        loading.value = false;
      });
  };

  const handleBack = () => {
    gotoLogin(true);
  };

  onMounted(() => {
    if (!isVerify.value) {
      getSecret();
    }
    focusCode();
  });
</script>

<script lang="ts">
  export default {
    name: 'TwoFactor',
  };
</script>

<style lang="less" scoped>
  @import '@/assets/style/tokens.less';
  @import './style/login-page-shared.less';

  .two-factor-card {
    .subtitle {
      color: rgb(var(--gray-8));
      font-size: 13px;
      line-height: 20px;
      padding: 8px 5px 0;
    }

    .qrcode {
      display: flex;
      justify-content: center;
      margin-top: 20px;

      img,
      .qrcode-empty {
        width: 180px;
        height: 180px;
        border-radius: 4px;
        background-color: #fff;
      }
    }

    .secret {
      color: rgb(var(--gray-8));
      font-size: 13px;
      line-height: 20px;
      margin-top: 12px;
      text-align: center;
      word-break: break-all;

      &-value {
        display: inline-block;
        margin-top: 4px;
        color: @text-primary-color;
        font-family: Consolas, Menlo, monospace;
        font-size: 14px;
        letter-spacing: 1px;
      }
    }
  }

  .two-factor-form {
    margin-top: 24px;

    .code-input {
      justify-content: center;
      column-gap: 12px;

      :deep(.arco-input-wrapper) {
        width: 48px;
        height: 48px;

        // 动态码输入框使用白色背景, 加细边框区分
        background-color: #fff;
        border-color: var(--color-border-2);

        &:hover,
        &:focus-within {
          background-color: #fff;
        }
      }

      :deep(.arco-input) {
        font-size: 20px;
        text-align: center;
      }
    }

    .btn {
      border-radius: 4px;
      box-shadow: 0 0 0 1px #05f, 0 2px 1px rgba(0, 0, 0, 0.15);
      font-size: 14px;
      font-weight: 500;
      height: 40px;
      width: 100%;
    }

    .skip {
      margin-top: 16px;
      text-align: center;

      &-tips {
        color: rgb(var(--gray-8));
        font-size: 12px;
        line-height: 18px;
        margin-bottom: 4px;
      }
    }

    .back {
      margin-top: 16px;
      text-align: center;
    }
  }
</style>
