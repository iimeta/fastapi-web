<template>
  <div class="detail-container">
    <a-descriptions :column="2" bordered :value-style="descriptionValueStyle">
      <a-descriptions-item :label="$t('common.reseller_id')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ currentData.user_id }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('common.account')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ currentData.account }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('common.name')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ currentData.name }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('common.email')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ currentData.email }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('common.current_quota')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          <Quota :model-value="currentData.quota" />
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('common.used_quota')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          <Quota :model-value="currentData.used_quota" />
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('reseller.detail.allocated_quota')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          <Quota :model-value="currentData.allocated_quota" />
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('reseller.detail.to_be_allocated_quota')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          <Quota :model-value="currentData.to_be_allocated_quota" />
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('reseller.label.quota_expires_at')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ currentData.quota_expires_at || '-' }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('common.cycle_reset')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ $t(`dict.${currentData?.is_cycle_reset_quota || false}`) }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('common.reset_quota')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          <Quota
            v-if="currentData.is_cycle_reset_quota"
            :model-value="currentData.reset_quota"
          />
          <span v-else>-</span>
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('common.cycle_period')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          <span v-if="currentData.is_cycle_reset_quota">
            {{ currentData.cycle_period }}
            {{ $t(`unit.${currentData.period_unit}`) }}
            {{ $t(`dict.reset_mode.${currentData.reset_mode}`) }}
          </span>
          <span v-else>-</span>
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('common.reset_at')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          <span v-if="currentData.is_cycle_reset_quota">
            {{ currentData.reset_at || '-' }}
          </span>
          <span v-else>-</span>
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('common.next_reset_at')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          <span v-if="currentData.is_cycle_reset_quota">
            {{ currentData.next_reset_at || '-' }}
          </span>
          <span v-else>-</span>
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('reseller.detail.quota_warning')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{
            $t(
              `dict.open.${
                currentData.quota_warning ||
                (!(currentData.warning_thresholds || []).length &&
                  !(currentData.expire_warning_thresholds || []).length)
              }`
            )
          }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('reseller.detail.warning_thresholds')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{
            (currentData.warning_thresholds || [])
              .map((item) => `${appStore.getCurrencySymbol}${item}`)
              .join(', ') || '-'
          }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item
        :label="$t('reseller.detail.expire_warning_thresholds')"
      >
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{
            (currentData.expire_warning_thresholds || []).length
              ? `${(currentData.expire_warning_thresholds || []).join(
                  ', '
                )}${$t('unit.day')}`
              : '-'
          }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('reseller.detail.exhaustion_notice')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ $t(`dict.notice.${currentData.exhaustion_notice || false}`) }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('reseller.detail.expire_notice')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ $t(`dict.notice.${currentData.expire_notice || false}`) }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('common.groups')" :span="2">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else class="detail-textarea detail-textarea--tall">
          {{ currentData?.group_names?.join('\n') || '-' }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('common.remark')" :span="2">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else class="detail-textarea detail-textarea--compact">
          {{ currentData.remark || '-' }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('reseller.detail.login_ip')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ currentData.login_ip || '-' }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('reseller.detail.login_time')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ currentData.login_time || '-' }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('reseller.detail.login_domain')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ currentData.login_domain || '-' }}
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('reseller.detail.two_factor')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          <a-tag v-if="currentData.is_bind_two_factor" color="green">
            {{ $t('reseller.dict.two_factor.true') }}
          </a-tag>
          <a-tag v-else color="gray">
            {{ $t('reseller.dict.two_factor.false') }}
          </a-tag>
        </span>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('reseller.detail.two_factor_bind_at')">
        <a-skeleton v-if="loading" :animation="true">
          <a-skeleton-line :rows="1" />
        </a-skeleton>
        <span v-else>
          {{ currentData.two_factor_bind_at || '-' }}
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
  </div>
</template>

<script lang="ts" setup>
  import { ref } from 'vue';
  import useLoading from '@/hooks/loading';
  import {
    queryResellerDetail,
    ResellerDetailParams,
    ResellerDetail,
  } from '@/api/admin_reseller';
  import Quota from '@/views/common/quota.vue';
  import { useAppStore } from '@/store';

  const { loading, setLoading } = useLoading(true);
  const appStore = useAppStore();
  const currentData = ref<ResellerDetail>({} as ResellerDetail);
  const descriptionValueStyle = {
    width: '350px',
    padding: '5px 8px 5px 20px',
  };
  const props = defineProps({
    id: {
      type: String,
      default: '',
    },
  });

  const getResellerDetail = async (
    params: ResellerDetailParams = { id: props.id }
  ) => {
    setLoading(true);
    try {
      const { data } = await queryResellerDetail(params);
      currentData.value = data;
    } catch (err) {
      // you can report use errorHandler or other
    } finally {
      setLoading(false);
    }
  };
  getResellerDetail();
</script>

<script lang="ts">
  export default {
    name: 'ResellerDetail',
  };
</script>

<style scoped lang="less">
  // 公共骨架已由 global.less 全局提供
  // 注意: 原 margin 为 10px 0 0 10px, 现已统一为 10px 0 30px 10px
</style>
