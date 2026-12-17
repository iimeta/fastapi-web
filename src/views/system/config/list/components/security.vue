<template>
  <div class="list-wrap config-list-wrap">
    <a-row class="list-row" :gutter="24">
      <a-col
        v-for="item in sysConfigItems"
        :key="item.action"
        :xs="12"
        :sm="12"
        :md="12"
        :lg="8"
        :xl="8"
        :xxl="6"
        class="list-col"
      >
        <div class="card-wrap">
          <a-card
            :title="item.title"
            :bordered="false"
            :header-style="configCardHeaderStyle"
            :body-style="configCardBodyStyle"
          >
            <template #extra>
              <a-switch
                v-if="item.open !== undefined"
                v-model="item.open"
                @change="sysConfigChangeStatus(item)"
              />
            </template>
            <a-card-meta>
              <template #description>
                {{ item.desc }}
                <a-descriptions
                  :data="item.data"
                  layout="inline-horizontal"
                  :column="2"
                />
              </template>
            </a-card-meta>
            <template #actions>
              <a-button v-if="item.reset" @click="resetHandle(item)">
                {{ $t('button.reset') }}
              </a-button>
              <a-button
                v-if="item.config"
                type="primary"
                @click="configHandle(item)"
              >
                {{ $t('button.config') }}
              </a-button>
            </template>
            <template #skeleton>
              <a-skeleton :animation="true">
                <a-skeleton-line
                  :widths="['50%', '50%', '100%', '40%']"
                  :rows="4"
                />
                <a-skeleton-line :widths="['40%']" :rows="1" />
              </a-skeleton>
            </template>
          </a-card>
        </div>
      </a-col>
    </a-row>

    <a-modal
      v-model:visible="configVisible"
      :title="$t(configTitle)"
      :width="668"
      :body-style="configModalBodyStyle"
      @cancel="handleCancel"
      @before-ok="handleBeforeOk"
    >
      <a-form ref="configForm" :model="configFormData" auto-label-width>
        <a-form-item
          v-if="configFormData.action === 'two_factor'"
          field="two_factor.force"
          :label="$t('sys.config.label.two_factor.force')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-switch v-model="configFormData.two_factor.force" />
          <template #extra>
            {{ $t('sys.config.tip.two_factor.force') }}
          </template>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'two_factor'"
          field="two_factor.max_failures"
          :label="$t('sys.config.label.two_factor.max_failures')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.two_factor.max_failures'),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.two_factor.max_failures"
            :placeholder="$t('sys.config.placeholder.two_factor.max_failures')"
            :precision="0"
            :min="1"
            allow-clear
          >
            <template #append> {{ $t('unit.once') }} </template>
          </a-input-number>
          <template #extra>
            {{ $t('sys.config.tip.two_factor.max_failures') }}
          </template>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'two_factor'"
          field="two_factor.lock_minutes"
          :label="$t('sys.config.label.two_factor.lock_minutes')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.two_factor.lock_minutes'),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.two_factor.lock_minutes"
            :placeholder="$t('sys.config.placeholder.two_factor.lock_minutes')"
            :precision="0"
            :min="1"
            allow-clear
          >
            <template #append> {{ $t('unit.minute') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'ip_blacklist'"
          field="ip_blacklist"
          :label="$t('common.ip_blacklist')"
        >
          <a-textarea
            v-model="ipBlacklist"
            :placeholder="$t('sys.config.placeholder.ip_blacklist')"
            :auto-size="{ minRows: 10, maxRows: 10 }"
          />
          <template #extra>
            {{ $t('sys.config.tip.ip_blacklist') }}
          </template>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'trusted_proxy'"
          field="trusted_proxy"
          :label="$t('sys.config.label.trusted_proxy')"
        >
          <a-textarea
            v-model="trustedProxy"
            :placeholder="$t('sys.config.placeholder.trusted_proxy')"
            :auto-size="{ minRows: 10, maxRows: 10 }"
          />
          <template #extra>
            {{ $t('sys.config.tip.trusted_proxy') }}
          </template>
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script lang="ts" setup>
  import { ref, watch } from 'vue';
  import useLoading from '@/hooks/loading';
  import { FormInstance, Message, Modal } from '@arco-design/web-vue';
  import { useI18n } from 'vue-i18n';
  import {
    SysConfigItem,
    SysConfigUpdate,
    submitSysConfigUpdate,
    submitSysConfigReset,
    submitSysConfigChangeStatus,
  } from '@/api/sys_config';
  import { useSysConfig } from '../composables/use-sys-config';

  const { setLoading } = useLoading(true);
  const { t } = useI18n();
  const { data: sysConfigData, refresh: refreshSysConfig } = useSysConfig();

  const configCardHeaderStyle = {
    padding: '16px',
  };
  const configCardBodyStyle = {
    padding: '0px 16px',
  };
  const configModalBodyStyle = {
    padding: '20px 20px 0 20px',
    maxHeight: '520px',
  };

  const configVisible = ref(false);
  const configTitle = ref('');
  const configForm = ref<FormInstance>();
  const configFormData = ref<SysConfigUpdate>({
    two_factor: {},
    ip_blacklist: {},
    trusted_proxy: {},
  } as SysConfigUpdate);

  // IP黑名单、可信代理在表单中按一行一个编辑, 提交时再转换为数组
  const ipBlacklist = ref('');
  const trustedProxy = ref('');

  const configHandle = async (sysConfigItem: SysConfigItem) => {
    if (sysConfigItem.action === 'ip_blacklist') {
      ipBlacklist.value =
        configFormData.value.ip_blacklist.ips?.join('\n') || '';
    }
    if (sysConfigItem.action === 'trusted_proxy') {
      trustedProxy.value =
        configFormData.value.trusted_proxy?.ips?.join('\n') || '';
    }
    configTitle.value = t(`sys.config.item.title.${sysConfigItem.action}`);
    configFormData.value.action = sysConfigItem.action;
    configVisible.value = true;
  };

  const resetHandle = async (sysConfigItem: SysConfigItem) => {
    Modal.warning({
      title: t('modal.warning.title'),
      titleAlign: 'center',
      content: `${t('sys.config.placeholder.are_you_sure')}${t(
        'button.reset'
      )}${t(`sys.config.item.title.${sysConfigItem.action}`)}?`,
      okText: t('button.ok'),
      cancelText: t('button.cancel'),
      hideCancel: false,
      onOk: () => {
        sysConfigReset(sysConfigItem);
      },
    });
  };

  const handleBeforeOk = async (done: any) => {
    const res = await configForm.value?.validate();
    if (res) {
      configVisible.value = true;
      done(false);
      return;
    }

    setLoading(true);
    try {
      if (configFormData.value.action === 'ip_blacklist') {
        configFormData.value.ip_blacklist = {
          ips: ipBlacklist.value.split('\n'),
        };
      }
      if (configFormData.value.action === 'trusted_proxy') {
        configFormData.value.trusted_proxy = {
          ips: trustedProxy.value.split('\n'),
        };
      }
      await submitSysConfigUpdate(configFormData.value);
      done();
      Message.success(t('success.operate'));
      refreshSysConfig();
    } catch (err) {
      done(false);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    configVisible.value = false;
  };

  const sysConfigReset = async (sysConfigItem: SysConfigItem) => {
    setLoading(true);
    try {
      await submitSysConfigReset({
        action: sysConfigItem.action,
      });
      Message.success(t('success.operate'));
      refreshSysConfig();
    } finally {
      setLoading(false);
    }
  };

  const sysConfigChangeStatus = async (sysConfigItem: SysConfigItem) => {
    setLoading(true);
    try {
      await submitSysConfigChangeStatus({
        action: sysConfigItem.action,
        open: sysConfigItem.open || false,
      });
      Message.success(t('success.operate'));
      refreshSysConfig();
    } finally {
      setLoading(false);
    }
  };

  const sysConfigItems = ref<SysConfigItem[]>({} as SysConfigItem[]);

  watch(
    sysConfigData,
    (data) => {
      if (!data) return;
      configFormData.value.two_factor = data.two_factor;
      configFormData.value.ip_blacklist = data.ip_blacklist;
      configFormData.value.trusted_proxy = data.trusted_proxy;
      sysConfigItems.value = [
        {
          action: 'two_factor',
          title: t('sys.config.item.title.two_factor'),
          desc: t('sys.config.item.desc.two_factor'),
          open: configFormData.value.two_factor.open,
          config: true,
          reset: true,
        },
        {
          action: 'ip_blacklist',
          title: t('sys.config.item.title.ip_blacklist'),
          desc: t('sys.config.item.desc.ip_blacklist'),
          config: true,
          reset: true,
        },
        {
          action: 'trusted_proxy',
          title: t('sys.config.item.title.trusted_proxy'),
          desc: t('sys.config.item.desc.trusted_proxy'),
          config: true,
          reset: true,
        },
      ];
    },
    { immediate: true }
  );
</script>

<script lang="ts">
  export default {
    name: 'Security',
  };
</script>

<style scoped lang="less">
  @import '../style/config-card-shared.less';

  .config-list-wrap {
    margin-top: 10px;
  }
</style>
