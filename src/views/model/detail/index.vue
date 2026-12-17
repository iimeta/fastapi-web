<template>
  <div class="detail-container">
    <a-descriptions
      :column="2"
      bordered
      :label-style="{ padding: '5px 8px 5px 15px' }"
      :value-style="descriptionValueStyle"
      class="model-detail-descriptions"
    >
      <a-descriptions-item :label="$t('common.provider')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ currentData.provider_name }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('common.model_name')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ currentData.name }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('common.model')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ currentData.model }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('common.model_type')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ $t(`dict.model_type.${currentData.type}`) }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('model.label.tags')" :span="2">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          <template v-if="currentData.tags?.length">
            <a-tag
              v-for="item in currentData.tags"
              :key="item"
              size="small"
              color="arcoblue"
              style="margin-right: 4px"
            >
              {{ item }}
            </a-tag>
          </template>
          <template v-else>-</template>
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('model.label.billing_rule')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{
            $t(
              `model.dict.billing_rule.${currentData.pricing.billing_rule || 1}`
            )
          }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('common.billing_methods')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{
            $t(
              `dict.billing_methods.${currentData.pricing.billing_methods || 1}`
            )
          }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('model.label.data_passthrough')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{
            $t(`dict.enable.${currentData.is_enable_data_passthrough || false}`)
          }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('model.label.req_passthrough')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          <template v-if="currentData.req_passthrough_params?.length">
            <a-tag
              v-for="item in currentData.req_passthrough_params"
              :key="item"
              size="small"
              style="margin-right: 4px"
            >
              {{ $t(`dict.req_passthrough.${item}`) }}
            </a-tag>
          </template>
          <template v-else>-</template>
        </span>
      </a-descriptions-item>
      <a-descriptions-item
        :label="$t('model.label.req_header_passthrough_mode')"
      >
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{
            currentData.req_passthrough_params?.includes('req_header')
              ? $t(
                  `dict.passthrough_mode.${
                    currentData.req_header_passthrough_mode || 1
                  }`
                )
              : '-'
          }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item
        :label="$t('model.label.req_header_passthrough_list')"
      >
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ currentData.req_header_passthrough_list?.join(', ') || '-' }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('model.label.res_passthrough')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          <template v-if="currentData.res_passthrough_params?.length">
            <a-tag
              v-for="item in currentData.res_passthrough_params"
              :key="item"
              size="small"
              style="margin-right: 4px"
            >
              {{ $t(`dict.res_passthrough.${item}`) }}
            </a-tag>
          </template>
          <template v-else>-</template>
        </span>
      </a-descriptions-item>
      <a-descriptions-item
        :label="$t('model.label.res_header_passthrough_mode')"
      >
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{
            currentData.res_passthrough_params?.includes('res_header')
              ? $t(
                  `dict.passthrough_mode.${
                    currentData.res_header_passthrough_mode || 1
                  }`
                )
              : '-'
          }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item
        :label="$t('model.label.res_header_passthrough_list')"
      >
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ currentData.res_header_passthrough_list?.join(', ') || '-' }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('model.label.disable_reasoning')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ $t(`dict.enable.${currentData.is_disable_reasoning || false}`) }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('common.group')" :span="2">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else class="detail-textarea detail-textarea--compact">
          {{ currentData?.group_names?.join('\n') || '-' }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('common.is_public')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ $t(`dict.public.${currentData.is_public || false}`) }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('model.label.is_enable_preset_config')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{
            $t(`dict.enable.${currentData.is_enable_preset_config || false}`)
          }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item
        :label="$t('model.label.preset_config.is_support_system_role')"
      >
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{
            $t(
              `model.dict.is_support_system_role.${
                currentData?.preset_config?.is_support_system_role || false
              }`
            )
          }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item
        :label="$t('model.label.preset_config.is_support_stream')"
      >
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{
            $t(
              `model.dict.is_support_system_role.${
                currentData?.preset_config?.is_support_stream || false
              }`
            )
          }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item
        :label="$t('model.label.preset_config.system_role_prompt')"
        :span="2"
      >
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else class="detail-textarea detail-textarea--compact">
          {{ currentData?.preset_config?.system_role_prompt || '-' }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item
        :label="$t('model.placeholder.preset_config.min_tokens')"
      >
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ currentData?.preset_config?.min_tokens || '-' }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item
        :label="$t('model.placeholder.preset_config.max_tokens')"
      >
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ currentData?.preset_config?.max_tokens || '-' }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('common.endpoints')" :span="2">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ endpointLabels(currentData.endpoints) }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('model.columns.lb_strategy')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ $t(`dict.lb_strategy.${currentData.lb_strategy || 1}`) }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('common.model_agents')" :span="2">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else class="detail-textarea detail-textarea--compact">
          {{ currentData?.model_agent_names?.join('\n') || '-' }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('model.label.model_forward')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ $t(`dict.enable.${currentData.is_enable_forward || false}`) }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('model.label.forward_rule')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{
            currentData?.forward_config?.forward_rule
              ? $t(
                  `dict.forward_rule.${
                    currentData?.forward_config?.forward_rule || 1
                  }`
                )
              : '-'
          }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('model.label.forward_mode')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{
            currentData?.forward_config?.forward_mode
              ? $t(
                  `dict.forward_mode.${
                    currentData?.forward_config?.forward_mode || 1
                  }`
                )
              : '-'
          }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('model.label.content_length')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ currentData?.forward_config?.content_length || '-' }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('model.label.target_model')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else class="detail-textarea detail-textarea--compact">
          {{
            currentData?.forward_config?.forward_rule &&
            String(currentData?.forward_config?.forward_rule) === '1'
              ? currentData?.forward_config?.forward_mode &&
                currentData?.forward_config?.forward_mode === 1
                ? currentData?.forward_config?.target_model_name
                : currentData?.forward_config?.target_model_names?.join('\n')
              : '-'
          }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('model.label.match_rule')" :span="2">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{
            currentData?.forward_config?.match_rule
              ? $t(
                  `dict.match_rule.${
                    currentData?.forward_config?.match_rule || 1
                  }`
                )
              : '-'
          }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('model.detail.decision_model_name')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ currentData?.forward_config?.decision_model_name || '-' }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('model.label.keywords')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else class="detail-textarea detail-textarea--compact">
          {{
            currentData?.forward_config?.forward_rule &&
            String(currentData?.forward_config?.forward_rule) === '2'
              ? currentData?.forward_config?.keywords?.join('\n')
              : '-'
          }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('model.detail.target_model_names')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else class="detail-textarea detail-textarea--compact">
          {{
            currentData?.forward_config?.forward_rule &&
            String(currentData?.forward_config?.forward_rule) === '2'
              ? currentData?.forward_config?.target_model_names?.join('\n')
              : '-'
          }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('model.label.is_enable_fallback')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ $t(`dict.enable.${currentData.is_enable_fallback || false}`) }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('model.label.fallback_model_agent')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ currentData?.fallback_config?.model_agent_name || '-' }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('model.label.fallback_model')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ currentData?.fallback_config?.model_name || '-' }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('common.status')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          <a-tag v-if="currentData.status === 1" color="green">
            {{ $t(`dict.status.${currentData.status}`) }}
          </a-tag>
          <a-tag v-else color="red">
            {{ $t(`dict.status.${currentData.status}`) }}
          </a-tag>
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('model.label.remark')" :span="2">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else class="detail-textarea detail-textarea--compact">
          {{ currentData.remark || '-' }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('common.created_at')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ currentData.created_at }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('common.updated_at')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ currentData.updated_at }}
        </span>
      </a-descriptions-item>
    </a-descriptions>

    <!-- 定价 -->
    <PricingDetail
      v-model="pricing"
      :model-type="modelType"
      :time-rules="timeRules"
      :provider-code="currentData.provider_code"
      :provider-name="currentData.provider_name"
    />
  </div>
</template>

<script lang="ts" setup>
  import { ref } from 'vue';
  import { useI18n } from 'vue-i18n';
  import useLoading from '@/hooks/loading';
  import { Pricing, ENDPOINTS } from '@/api/common';
  import {
    queryModelDetail,
    ModelDetailParams,
    ModelDetail,
  } from '@/api/model';
  import PricingDetail from '../components/pricing_detail.vue';

  const { loading, setLoading } = useLoading(true);
  const { t } = useI18n();
  const currentData = ref<ModelDetail>({} as ModelDetail);
  const endpointLabels = (values?: string[]) => {
    if (!values || values.length === 0) {
      return '-';
    }
    return values
      .map((v) => {
        const ep = ENDPOINTS.find((item) => item.value === v);
        return ep ? ep.label : v;
      })
      .join('、');
  };
  const descriptionValueStyle = {
    width: '350px',
    padding: '5px 8px 5px 15px',
  };
  const props = defineProps({
    id: {
      type: String,
      default: '',
    },
  });

  const pricing = ref<Pricing>({ billing_items: [] } as unknown as Pricing);
  const modelType = ref(0);
  const timeRules = ref<any[]>([]);

  const getModelDetail = async (
    params: ModelDetailParams = { id: props.id }
  ) => {
    setLoading(true);
    try {
      const { data } = await queryModelDetail(params);
      currentData.value = data;
      pricing.value = data.pricing;
      modelType.value = data.type;
      timeRules.value = data.time_rules || [];
    } catch (err) {
      // you can report use errorHandler or other
    } finally {
      setLoading(false);
    }
  };
  getModelDetail();
</script>

<script lang="ts">
  export default {
    name: 'ModelDetail',
  };
</script>

<style scoped lang="less">
  // 公共骨架已由 global.less 全局提供
  .model-detail-descriptions {
    margin-bottom: 15px;
  }
</style>
