<template>
  <a-list-item-meta>
    <template #avatar>
      <a-typography-paragraph>
        {{ $t('user.center.label.two_factor') }}
      </a-typography-paragraph>
    </template>
    <template #description>
      <div class="tip">
        {{ $t('user.center.tip.two_factor') }}
        <template v-if="!info.open">
          {{ $t('user.center.tip.two_factor.closed') }}
        </template>
      </div>
      <div class="content">
        <a-typography-paragraph>
          <template v-if="info.is_bind">
            {{ $t('user.center.content.two_factor.bind') }}
            <span v-if="info.bind_at">({{ info.bind_at }})</span>
          </template>
          <template v-else>
            {{ $t('user.center.content.security_email') }}
          </template>
        </a-typography-paragraph>
      </div>
      <div class="operation">
        <template v-if="info.is_bind">
          <a-link
            :title="$t('user.center.button.two_factor.rebind')"
            @click="toBind"
          >
            {{ $t('user.center.button.two_factor.rebind') }}
          </a-link>
          <a-link
            v-if="!info.force"
            :title="$t('user.center.button.two_factor.unbind')"
            @click="toUnbind"
          >
            {{ $t('user.center.button.two_factor.unbind') }}
          </a-link>
        </template>
        <a-link
          v-else
          :title="$t('user.center.button.two_factor.bind')"
          @click="toBind"
        >
          {{ $t('user.center.button.two_factor.bind') }}
        </a-link>
      </div>
    </template>
  </a-list-item-meta>

  <a-modal
    :title="
      info.is_bind
        ? $t('user.center.title.two_factor.rebind')
        : $t('user.center.title.two_factor.bind')
    "
    :visible="bindVisible"
    :mask-closable="false"
    :esc-to-close="false"
    :width="588"
    @open="focusCode(bindFormRef)"
    @ok="handleBind"
    @cancel="handleBindCancel"
  >
    <div class="two-factor-tip">
      {{ $t('user.center.tip.two_factor.scan') }}
    </div>
    <div class="two-factor-qrcode">
      <a-spin :loading="secretLoading">
        <img v-if="qrcode" :src="qrcode" alt="qrcode" />
        <div v-else class="two-factor-qrcode-empty"></div>
      </a-spin>
    </div>
    <div class="two-factor-secret">
      <div>{{ $t('user.center.tip.two_factor.secret') }}</div>
      <a-typography-text
        v-if="secret.secret"
        class="two-factor-secret-value"
        copyable
      >
        {{ secret.secret }}
      </a-typography-text>
    </div>
    <a-form ref="bindFormRef" :model="bindForm" :rules="rules" size="large">
      <a-form-item
        v-if="info.is_bind"
        :label="$t('user.center.form.label.two_factor.old_code')"
        field="oldCode"
      >
        <a-verification-code
          v-model="bindForm.oldCode"
          :formatter="codeFormatter"
          class="two-factor-code"
        />
      </a-form-item>
      <a-form-item
        :label="
          info.is_bind
            ? $t('user.center.form.label.two_factor.new_code')
            : $t('user.center.form.label.two_factor.code')
        "
        field="code"
      >
        <a-verification-code
          v-model="bindForm.code"
          :formatter="codeFormatter"
          class="two-factor-code"
        />
      </a-form-item>
    </a-form>
  </a-modal>

  <a-modal
    :title="$t('user.center.title.two_factor.unbind')"
    :visible="unbindVisible"
    :mask-closable="false"
    :esc-to-close="false"
    @open="focusCode(unbindFormRef)"
    @ok="handleUnbind"
    @cancel="handleUnbindCancel"
  >
    <a-form ref="unbindFormRef" :model="unbindForm" :rules="rules" size="large">
      <a-form-item
        :label="$t('user.center.form.label.two_factor.code')"
        field="code"
      >
        <a-verification-code
          v-model="unbindForm.code"
          :formatter="codeFormatter"
          class="two-factor-code"
        />
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script lang="ts" setup>
  import { computed, nextTick, onMounted, ref, reactive } from 'vue';
  import { FieldRule, Message } from '@arco-design/web-vue';
  import { useI18n } from 'vue-i18n';
  import QRCode from 'qrcode';
  import {
    TwoFactorInfo,
    TwoFactorSecret,
    getTwoFactorInfo,
    getTwoFactorSecret,
    bindTwoFactor,
    unbindTwoFactor,
  } from '@/api/user-center';

  const { t } = useI18n();
  const bindFormRef = ref();
  const unbindFormRef = ref();
  const bindVisible = ref(false);
  const unbindVisible = ref(false);
  const secretLoading = ref(false);
  const qrcode = ref('');
  const info = ref<TwoFactorInfo>({} as TwoFactorInfo);
  const secret = ref<TwoFactorSecret>({} as TwoFactorSecret);

  // 表单数据
  const bindForm = reactive({
    oldCode: '',
    code: '',
  });
  const unbindForm = reactive({
    code: '',
  });

  // 表单验证规则
  const codeRules: FieldRule[] = [
    {
      required: true,
      message: t('user.center.form.placeholder.two_factor.code'),
    },
    {
      match: /^\d{6}$/,
      message: t('user.center.form.error.format.two_factor.code'),
    },
  ];
  const rules = computed((): Record<string, FieldRule[]> => {
    return {
      oldCode: codeRules,
      code: codeRules,
    };
  });

  /**
   * 动态码只允许输入数字, 删除时为空字符
   */
  const codeFormatter = (char: string) => {
    return char === '' || /^\d$/.test(char) ? char : false;
  };

  /**
   * 对话框打开后聚焦到第一个动态码输入框
   */
  const focusCode = (formRef: any) => {
    nextTick(() => {
      formRef?.$el?.querySelector('.two-factor-code input')?.focus();
    });
  };

  /**
   * 获取二步认证信息
   */
  const getInfo = () => {
    getTwoFactorInfo().then((res) => {
      info.value = res.data;
    });
  };

  /**
   * 获取绑定密钥并生成二维码
   */
  const getSecret = () => {
    secretLoading.value = true;
    qrcode.value = '';
    secret.value = {} as TwoFactorSecret;
    getTwoFactorSecret()
      .then(async (res) => {
        secret.value = res.data;
        qrcode.value = await QRCode.toDataURL(res.data.url, {
          width: 180,
          margin: 1,
        });
      })
      .finally(() => {
        secretLoading.value = false;
      });
  };

  /**
   * 取消绑定
   */
  const handleBindCancel = () => {
    bindVisible.value = false;
    bindFormRef.value.resetFields();
  };

  /**
   * 绑定或换绑
   */
  const handleBind = () => {
    bindFormRef.value.validate((valid: any) => {
      if (!valid) {
        bindTwoFactor({
          code: bindForm.code,
          old_code: info.value.is_bind ? bindForm.oldCode : undefined,
        }).then(() => {
          handleBindCancel();
          getInfo();
          Message.success(t('success.operate'));
        });
      }
    });
  };

  /**
   * 取消解绑
   */
  const handleUnbindCancel = () => {
    unbindVisible.value = false;
    unbindFormRef.value.resetFields();
  };

  /**
   * 解绑
   */
  const handleUnbind = () => {
    unbindFormRef.value.validate((valid: any) => {
      if (!valid) {
        unbindTwoFactor({
          code: unbindForm.code,
        }).then(() => {
          handleUnbindCancel();
          getInfo();
          Message.success(t('success.operate'));
        });
      }
    });
  };

  /**
   * 打开绑定对话框
   */
  const toBind = () => {
    bindVisible.value = true;
    getSecret();
  };

  /**
   * 打开解绑对话框
   */
  const toUnbind = () => {
    unbindVisible.value = true;
  };

  onMounted(() => {
    getInfo();
  });
</script>

<script lang="ts">
  export default {
    name: 'UpdateTwoFactor',
  };
</script>

<style scoped lang="less">
  .operation {
    .arco-link + .arco-link {
      margin-left: 8px;
    }
  }

  .two-factor-tip {
    color: rgb(var(--gray-6));
    line-height: 22px;
  }

  .two-factor-qrcode {
    display: flex;
    justify-content: center;
    margin-top: 16px;

    img,
    &-empty {
      width: 180px;
      height: 180px;
    }
  }

  .two-factor-secret {
    color: rgb(var(--gray-6));
    margin: 12px 0 20px;
    text-align: center;
    word-break: break-all;

    &-value {
      display: inline-block;
      margin-top: 4px;
      color: var(--color-text-1);
      font-family: Consolas, Menlo, monospace;
      letter-spacing: 1px;
    }
  }

  .two-factor-code {
    justify-content: flex-start;
    column-gap: 12px;
    width: auto;

    :deep(.arco-input-wrapper) {
      width: 40px;

      // 动态码输入框使用白色背景, 加细边框区分
      background-color: #fff;
      border-color: var(--color-border-2);

      &:hover,
      &:focus-within {
        background-color: #fff;
      }
    }

    :deep(.arco-input) {
      text-align: center;
    }
  }
</style>
