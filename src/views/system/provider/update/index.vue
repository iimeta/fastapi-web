<template>
  <div class="container">
    <a-breadcrumb class="container-breadcrumb">
      <a-breadcrumb-item>
        <lucide-settings />
      </a-breadcrumb-item>
      <a-breadcrumb-item>{{ $t('sys.menu') }}</a-breadcrumb-item>
      <a-breadcrumb-item>{{ $t('provider.menu.update') }}</a-breadcrumb-item>
    </a-breadcrumb>
    <a-spin :loading="loading" class="provider-form-full-width">
      <a-card
        class="general-card"
        :body-style="cardBodyStyle"
        :bordered="false"
      >
        <div class="wrapper">
          <a-form
            ref="formRef"
            :model="formData"
            class="form"
            :label-col-props="{ span: 4 }"
            :wrapper-col-props="{ span: 18 }"
          >
            <a-form-item
              field="name"
              :label="$t('provider.label.name')"
              :rules="[
                {
                  required: true,
                  message: $t('provider.placeholder.name'),
                },
                {
                  match: /^.{1,100}$/,
                  message: $t('provider.error.pattern.name'),
                },
              ]"
            >
              <a-select
                v-model="formData.name"
                :placeholder="$t('provider.placeholder.name')"
                :options="nameOptions"
                :scrollbar="false"
                allow-search
                allow-clear
                allow-create
              />
            </a-form-item>
            <a-form-item
              field="code"
              :label="$t('provider.label.code')"
              :rules="[
                {
                  required: true,
                  message: $t('provider.placeholder.code'),
                },
                {
                  match: /^.{1,100}$/,
                  message: $t('provider.error.pattern.code'),
                },
              ]"
            >
              <a-select
                v-model="formData.code"
                :placeholder="$t('provider.placeholder.code')"
                :options="codeOptions"
                :scrollbar="false"
                allow-search
                allow-clear
                allow-create
              />
            </a-form-item>
            <a-form-item field="sort" :label="$t('provider.label.sort')">
              <a-input-number
                v-model="formData.sort"
                :placeholder="$t('provider.placeholder.sort')"
                :precision="0"
                :min="-10"
                :max="999"
              />
            </a-form-item>
            <a-form-item field="is_public" :label="$t('common.public')">
              <a-switch v-model="formData.is_public" />
            </a-form-item>
            <a-form-item field="remark" :label="$t('common.remark')">
              <a-textarea
                v-model="formData.remark"
                :placeholder="$t('placeholder.remark')"
              />
            </a-form-item>
            <a-space>
              <div class="submit-btn">
                <a-button
                  type="secondary"
                  @click="
                    $router.push({
                      name: 'ProviderList',
                    })
                  "
                >
                  {{ $t('button.cancel') }}
                </a-button>
                <a-button type="primary" @click="submitForm">
                  {{ $t('button.submit') }}
                </a-button>
              </div>
            </a-space>
          </a-form>
        </div>
      </a-card>
    </a-spin>
  </div>
</template>

<script lang="ts" setup>
  import { ref, computed } from 'vue';
  import { useI18n } from 'vue-i18n';
  import useLoading from '@/hooks/loading';
  import {
    submitProviderUpdate,
    ProviderUpdate,
    queryProviderDetail,
    ProviderDetailParams,
  } from '@/api/provider';
  import { FormInstance, Message } from '@arco-design/web-vue';
  import type { SelectOptionData } from '@arco-design/web-vue/es/select/interface';
  import { useRouter, useRoute } from 'vue-router';

  const { loading, setLoading } = useLoading(false);
  const cardBodyStyle = { padding: '0 20px 20px 20px' };

  const { t } = useI18n();

  const router = useRouter();
  const route = useRoute();
  const formRef = ref<FormInstance>();
  const formData = ref<ProviderUpdate>({
    id: '',
    name: '',
    code: '',
    sort: 0,
    is_public: true,
    remark: '',
    status: 1,
  });

  const nameOptions = computed<SelectOptionData[]>(() => [
    {
      label: t('provider.dict.name.OpenAI'),
      value: t('provider.dict.name.OpenAI'),
    },
    {
      label: t('provider.dict.name.Anthropic'),
      value: t('provider.dict.name.Anthropic'),
    },
    {
      label: t('provider.dict.name.Google'),
      value: t('provider.dict.name.Google'),
    },
    {
      label: t('provider.dict.name.Azure'),
      value: t('provider.dict.name.Azure'),
    },
    {
      label: t('provider.dict.name.DeepSeek'),
      value: t('provider.dict.name.DeepSeek'),
    },
    {
      label: t('provider.dict.name.Baidu'),
      value: t('provider.dict.name.Baidu'),
    },
    {
      label: t('provider.dict.name.Aliyun'),
      value: t('provider.dict.name.Aliyun'),
    },
    {
      label: t('provider.dict.name.Bailian'),
      value: t('provider.dict.name.Bailian'),
    },
    {
      label: t('provider.dict.name.MiniMax'),
      value: t('provider.dict.name.MiniMax'),
    },
    {
      label: t('provider.dict.name.TypeSafe'),
      value: t('provider.dict.name.TypeSafe'),
    },
    {
      label: t('provider.dict.name.Kling'),
      value: t('provider.dict.name.Kling'),
    },
    {
      label: t('provider.dict.name.X'),
      value: t('provider.dict.name.X'),
    },
    {
      label: t('provider.dict.name.Xfyun'),
      value: t('provider.dict.name.Xfyun'),
    },
    {
      label: t('provider.dict.name.ZhipuAI'),
      value: t('provider.dict.name.ZhipuAI'),
    },
    {
      label: t('provider.dict.name.VolcEngine'),
      value: t('provider.dict.name.VolcEngine'),
    },
    {
      label: t('provider.dict.name.Sand'),
      value: t('provider.dict.name.Sand'),
    },
    {
      label: t('provider.dict.name.AWSClaude'),
      value: t('provider.dict.name.AWSClaude'),
    },
    {
      label: t('provider.dict.name.GCPClaude'),
      value: t('provider.dict.name.GCPClaude'),
    },
    {
      label: t('provider.dict.name.GCPGemini'),
      value: t('provider.dict.name.GCPGemini'),
    },
    {
      label: t('provider.dict.name.ElevenLabs'),
      value: t('provider.dict.name.ElevenLabs'),
    },
    {
      label: t('provider.dict.name.FastAPI'),
      value: t('provider.dict.name.FastAPI'),
    },
  ]);

  const codeOptions = computed<SelectOptionData[]>(() => [
    {
      label: t('provider.dict.code.OpenAI'),
      value: t('provider.dict.code.OpenAI'),
    },
    {
      label: t('provider.dict.code.Anthropic'),
      value: t('provider.dict.code.Anthropic'),
    },
    {
      label: t('provider.dict.code.Google'),
      value: t('provider.dict.code.Google'),
    },
    {
      label: t('provider.dict.code.Azure'),
      value: t('provider.dict.code.Azure'),
    },
    {
      label: t('provider.dict.code.DeepSeek'),
      value: t('provider.dict.code.DeepSeek'),
    },
    {
      label: t('provider.dict.code.DeepSeek-Baidu'),
      value: t('provider.dict.code.DeepSeek-Baidu'),
    },
    {
      label: t('provider.dict.code.Baidu'),
      value: t('provider.dict.code.Baidu'),
    },
    {
      label: t('provider.dict.code.Aliyun'),
      value: t('provider.dict.code.Aliyun'),
    },
    {
      label: t('provider.dict.code.Bailian'),
      value: t('provider.dict.code.Bailian'),
    },
    {
      label: t('provider.dict.code.MiniMax'),
      value: t('provider.dict.code.MiniMax'),
    },
    {
      label: t('provider.dict.code.TypeSafe'),
      value: t('provider.dict.code.TypeSafe'),
    },
    {
      label: t('provider.dict.code.Kling'),
      value: t('provider.dict.code.Kling'),
    },
    {
      label: t('provider.dict.code.X'),
      value: t('provider.dict.code.X'),
    },
    {
      label: t('provider.dict.code.Xfyun'),
      value: t('provider.dict.code.Xfyun'),
    },
    {
      label: t('provider.dict.code.ZhipuAI'),
      value: t('provider.dict.code.ZhipuAI'),
    },
    {
      label: t('provider.dict.code.VolcEngine'),
      value: t('provider.dict.code.VolcEngine'),
    },
    {
      label: t('provider.dict.code.Doubao'),
      value: t('provider.dict.code.Doubao'),
    },
    {
      label: t('provider.dict.code.Sand'),
      value: t('provider.dict.code.Sand'),
    },
    {
      label: t('provider.dict.code.AWSClaude'),
      value: t('provider.dict.code.AWSClaude'),
    },
    {
      label: t('provider.dict.code.GCPClaude'),
      value: t('provider.dict.code.GCPClaude'),
    },
    {
      label: t('provider.dict.code.GCPGemini'),
      value: t('provider.dict.code.GCPGemini'),
    },
    {
      label: t('provider.dict.code.ElevenLabs'),
      value: t('provider.dict.code.ElevenLabs'),
    },
    {
      label: t('provider.dict.code.FastAPI'),
      value: t('provider.dict.code.FastAPI'),
    },
  ]);

  const getProviderDetail = async (
    params: ProviderDetailParams = { id: route.query.id }
  ) => {
    setLoading(true);
    try {
      const { data } = await queryProviderDetail(params);
      formData.value.id = data.id;
      formData.value.name = data.name;
      formData.value.code = data.code;
      formData.value.sort = data.sort;
      formData.value.is_public = data.is_public;
      formData.value.remark = data.remark;
      formData.value.status = data.status;
    } catch (err) {
      // you can report use errorHandler or other
    } finally {
      setLoading(false);
    }
  };
  getProviderDetail();

  const submitForm = async () => {
    const res = await formRef.value?.validate();
    if (!res) {
      setLoading(true);
      try {
        await submitProviderUpdate(formData.value).then(() => {
          Message.success(t('success.update'));
          router.push({
            name: 'ProviderList',
          });
        });
      } catch (err) {
        // you can report use errorHandler or other
      } finally {
        setLoading(false);
      }
    }
  };
</script>

<script lang="ts">
  export default {
    name: 'ProviderUpdate',
  };
</script>

<style scoped lang="less">
  @import '../style/provider-form-shared.less';

  // 公共骨架已由 page-form.less 全局提供
  // 表单共享样式已由 provider-form-shared.less 提供
</style>
