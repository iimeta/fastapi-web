<template>
  <div class="container">
    <a-breadcrumb class="container-breadcrumb">
      <a-breadcrumb-item>
        <lucide-bug />
      </a-breadcrumb-item>
      <a-breadcrumb-item>{{ $t('model.agent.menu') }}</a-breadcrumb-item>
      <a-breadcrumb-item>{{ $t('model.agent.menu.update') }}</a-breadcrumb-item>
    </a-breadcrumb>
    <a-spin :loading="loading" class="model-agent-form-full-width">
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
            <a-divider orientation="left">
              {{ $t('common.title.base_info') }}
            </a-divider>
            <a-form-item
              field="provider_id"
              :label="$t('common.provider')"
              :rules="[
                {
                  required: true,
                  message: $t('placeholder.provider'),
                },
              ]"
            >
              <a-select
                v-model="formData.provider_id"
                :placeholder="$t('placeholder.provider')"
                :scrollbar="false"
                allow-search
                @change="getKeyPlaceholder"
              >
                <a-option
                  v-for="item in providers"
                  :key="item.id"
                  :value="item.id"
                  :label="item.name"
                />
              </a-select>
            </a-form-item>
            <a-form-item
              field="name"
              :label="$t('model.agent.label.name')"
              :rules="[
                {
                  required: true,
                  message: $t('model.agent.placeholder.name'),
                },
                {
                  match: /^.{1,100}$/,
                  message: $t('model.agent.error.pattern.name'),
                },
              ]"
            >
              <a-input
                v-model="formData.name"
                :placeholder="$t('model.agent.placeholder.name')"
              />
            </a-form-item>
            <a-form-item
              field="base_url"
              :label="$t('model.agent.label.base_url')"
              :rules="[
                {
                  required: true,
                  message: $t('model.agent.error.required.base_url'),
                },
              ]"
            >
              <a-input
                v-model="formData.base_url"
                :placeholder="$t('model.agent.placeholder.base_url')"
              />
            </a-form-item>
            <a-form-item field="path" :label="$t('model.agent.label.path')">
              <a-input
                v-model="formData.path"
                :placeholder="$t('model.agent.placeholder.path')"
              />
            </a-form-item>
            <a-form-item field="endpoints" :label="$t('common.endpoints')">
              <a-checkbox-group v-model="formData.endpoints">
                <a-checkbox
                  v-for="ep in ENDPOINTS"
                  :key="ep.value"
                  :value="ep.value"
                  class="endpoint-checkbox"
                >
                  {{ ep.label }}
                </a-checkbox>
              </a-checkbox-group>
            </a-form-item>
            <a-form-item field="weight" :label="$t('common.weight')">
              <a-input-number
                v-model="formData.weight"
                :placeholder="$t('placeholder.weight')"
                :precision="0"
                :min="0"
                :max="999"
              />
            </a-form-item>
            <a-form-item field="tags" :label="$t('model.agent.label.tags')">
              <a-select
                v-model="formData.tags"
                :placeholder="$t('model.agent.placeholder.tags')"
                :max-tag-count="10"
                :scrollbar="false"
                multiple
                allow-create
                allow-search
                allow-clear
              >
                <a-option
                  v-for="item in tagOptions"
                  :key="item"
                  :value="item"
                  :label="item"
                />
              </a-select>
            </a-form-item>
            <a-form-item field="remark" :label="$t('common.remark')">
              <a-textarea
                v-model="formData.remark"
                :placeholder="$t('placeholder.remark')"
              />
            </a-form-item>

            <a-divider orientation="left">
              {{ $t('common.title.advanced') }}
            </a-divider>

            <a-form-item
              field="billing_methods"
              :label="$t('common.billing_methods')"
              :rules="[
                {
                  required: true,
                  message: $t('placeholder.billing_methods'),
                },
              ]"
            >
              <a-space size="large">
                <a-checkbox v-model="formData.billing_methods" :value="1">
                  {{ $t('dict.billing_methods.1') }}
                </a-checkbox>
                <a-checkbox v-model="formData.billing_methods" :value="2">
                  {{ $t('dict.billing_methods.2') }}
                </a-checkbox>
              </a-space>
            </a-form-item>
            <a-form-item field="groups" :label="$t('common.bind_group')">
              <a-select
                v-model="formData.groups"
                :placeholder="$t('model.agent.placeholder.groups')"
                :max-tag-count="5"
                :scrollbar="false"
                multiple
                allow-search
                allow-clear
              >
                <a-option
                  v-for="item in groups"
                  :key="item.id"
                  :value="item.id"
                  :label="item.name"
                />
              </a-select>
            </a-form-item>
            <a-form-item
              field="models"
              :label="$t('common.bind_models')"
              :rules="[
                {
                  required: false,
                },
              ]"
            >
              <model-select
                v-model="formData.models"
                :placeholder="$t('model.agent.placeholder.models')"
              />
              <a-button @click="handleQuickFill">
                {{ $t('model.agent.button.quick_fill') }}
              </a-button>
            </a-form-item>
            <a-form-item
              field="is_enable_model_replace"
              :label="$t('model.agent.label.replace_models')"
            >
              <a-switch
                v-model="formData.is_enable_model_replace"
                @change="handleIsEnableModelReplaceChange"
              />
            </a-form-item>
            <a-form-item
              v-for="(models, index) of formData.replace_models"
              v-show="formData.is_enable_model_replace"
              :key="index"
              :field="`replace_models[${index}]` && `target_models[${index}]`"
              :label="`${index + 1}. ` + $t('model.agent.label.replace_models')"
              :rules="[
                {
                  required: true,
                  message: $t('model.agent.error.required.replace_models'),
                },
              ]"
            >
              <a-input
                v-model="formData.replace_models[index]"
                :placeholder="$t('model.agent.placeholder.replace_models')"
                class="model-agent-form-replace-input"
              />
              <a-input
                v-model="formData.target_models[index]"
                :placeholder="$t('model.agent.placeholder.target_models')"
                class="model-agent-form-target-input"
              />
              <a-button
                type="primary"
                shape="circle"
                class="model-agent-form-add-btn"
                @click="handleModelReplaceAdd"
              >
                <icon-plus />
              </a-button>
              <a-button
                type="secondary"
                shape="circle"
                @click="handleModelReplaceDel(index)"
              >
                <icon-minus />
              </a-button>
            </a-form-item>
            <a-form-item
              field="is_enable_health_check"
              :label="$t('model.agent.label.is_enable_health_check')"
            >
              <a-switch v-model="formData.is_enable_health_check" />
            </a-form-item>
            <a-form-item
              v-if="formData.is_enable_health_check"
              field="is_remove_abnormal_model"
              :label="$t('model.agent.label.is_remove_abnormal_model')"
            >
              <a-switch v-model="formData.is_remove_abnormal_model" />
            </a-form-item>
            <a-form-item
              field="is_enable_session_keep"
              :label="$t('model.agent.label.is_enable_session_keep')"
            >
              <a-switch v-model="formData.is_enable_session_keep" />
            </a-form-item>
            <a-form-item
              v-if="formData.is_enable_session_keep"
              field="session_keep_config.mode"
              :label="$t('model.agent.label.session_keep_mode')"
            >
              <a-radio-group v-model="formData.session_keep_config.mode">
                <a-radio value="rule">
                  {{ $t('model.agent.label.session_keep_mode_rule') }}
                </a-radio>
                <a-radio value="user">
                  {{ $t('model.agent.label.session_keep_mode_user') }}
                </a-radio>
              </a-radio-group>
            </a-form-item>
            <a-form-item
              v-for="(rule, ruleIndex) in formData.session_keep_config.rules"
              v-show="
                formData.is_enable_session_keep &&
                formData.session_keep_config.mode === 'rule'
              "
              :key="ruleIndex"
              :label="`${ruleIndex + 1}.`"
            >
              <div
                style="display: flex; flex-direction: column; flex: 1; gap: 5px"
              >
                <div style="display: flex; align-items: center">
                  <a-input
                    v-model="rule.name"
                    :placeholder="
                      $t('model.agent.placeholder.session_keep_rule_name')
                    "
                    allow-clear
                    style="width: 18%; margin-right: 5px"
                  />
                  <a-select
                    v-model="rule.transform"
                    :placeholder="
                      $t('model.agent.label.session_keep_rule_transform')
                    "
                    allow-clear
                    style="width: 15%; margin-right: 5px"
                  >
                    <a-option value="none">none</a-option>
                    <a-option value="md5">md5</a-option>
                    <a-option value="prefix:8">prefix:8</a-option>
                    <a-option value="prefix:16">prefix:16</a-option>
                  </a-select>
                  <a-input
                    v-model="rule.model_regex_str"
                    :placeholder="
                      $t(
                        'model.agent.placeholder.session_keep_rule_model_regex'
                      )
                    "
                    allow-clear
                    style="width: 32%; margin-right: 5px"
                    @change="onModelRegexChange(rule)"
                  />
                  <a-input
                    v-model="rule.path_regex_str"
                    :placeholder="
                      $t('model.agent.placeholder.session_keep_rule_path_regex')
                    "
                    allow-clear
                    style="width: 32%; margin-right: 5px"
                    @change="onPathRegexChange(rule)"
                  />
                </div>
                <div>
                  <div
                    v-for="(src, srcIndex) in rule.key_sources"
                    :key="srcIndex"
                    style="
                      display: flex;
                      align-items: center;
                      margin-right: 10px;
                      margin-bottom: 5px;
                    "
                  >
                    <a-select
                      v-model="src.type"
                      style="width: 18.4%; margin-right: 5px"
                    >
                      <a-option value="body">body</a-option>
                      <a-option value="header">header</a-option>
                    </a-select>
                    <a-input
                      v-model="src.key"
                      :placeholder="
                        $t(
                          'model.agent.placeholder.session_keep_rule_key_source_key'
                        )
                      "
                      allow-clear
                      style="width: 70%; margin-right: 8px"
                    />
                    <a-button
                      type="primary"
                      shape="circle"
                      size="small"
                      style="margin-right: 5px"
                      @click="rule.key_sources.push({ type: 'body', key: '' })"
                    >
                      <icon-plus />
                    </a-button>
                    <a-button
                      type="secondary"
                      shape="circle"
                      size="small"
                      @click="rule.key_sources.splice(srcIndex, 1)"
                    >
                      <icon-minus />
                    </a-button>
                  </div>
                  <a-button
                    v-if="!rule.key_sources.length"
                    type="text"
                    size="small"
                    @click="rule.key_sources.push({ type: 'body', key: '' })"
                  >
                    <icon-plus />
                    {{
                      $t('model.agent.label.session_keep_rule_add_key_source')
                    }}
                  </a-button>
                </div>
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  gap: 5px;
                  margin-left: 10px;
                  flex-shrink: 0;
                "
              >
                <a-button
                  type="primary"
                  shape="circle"
                  @click="
                    formData.session_keep_config.rules.push({
                      name: '',
                      model_regex: [],
                      model_regex_str: '',
                      path_regex: [],
                      path_regex_str: '',
                      key_sources: [{ type: 'body', key: '' }],
                      transform: 'none',
                    })
                  "
                >
                  <icon-plus />
                </a-button>
                <a-button
                  type="secondary"
                  shape="circle"
                  @click="
                    formData.session_keep_config.rules.splice(ruleIndex, 1)
                  "
                >
                  <icon-minus />
                </a-button>
              </div>
            </a-form-item>
            <a-form-item
              v-if="
                formData.is_enable_session_keep &&
                formData.session_keep_config.mode === 'rule' &&
                (!formData.session_keep_config.rules ||
                  formData.session_keep_config.rules.length === 0)
              "
              :label="$t('model.agent.label.session_keep_rules')"
            >
              <a-button
                type="dashed"
                long
                @click="
                  formData.session_keep_config.rules.push({
                    name: '',
                    model_regex: [],
                    model_regex_str: '',
                    path_regex: [],
                    path_regex_str: '',
                    key_sources: [{ type: 'body', key: '' }],
                    transform: 'none',
                  })
                "
              >
                <icon-plus />
                {{ $t('model.agent.label.session_keep_rule_add') }}
              </a-button>
            </a-form-item>
            <a-form-item
              v-if="formData.is_enable_session_keep"
              field="session_keep_config.ttl"
              :label="$t('model.agent.label.session_keep_ttl')"
            >
              <a-input-number
                v-model="formData.session_keep_config.ttl"
                :min="1"
                :placeholder="$t('model.agent.placeholder.session_keep_ttl')"
              >
                <template #append>{{ $t('unit.second') }}</template>
              </a-input-number>
            </a-form-item>
            <a-form-item
              v-if="formData.is_enable_session_keep"
              field="session_keep_config.fail_ttl"
              :label="$t('model.agent.label.session_keep_fail_ttl')"
            >
              <a-input-number
                v-model="formData.session_keep_config.fail_ttl"
                :min="1"
                :placeholder="
                  $t('model.agent.placeholder.session_keep_fail_ttl')
                "
              >
                <template #append>{{ $t('unit.second') }}</template>
              </a-input-number>
            </a-form-item>
            <a-form-item
              v-if="formData.is_enable_session_keep"
              field="session_keep_config.fail_switch_threshold"
              :label="
                $t('model.agent.label.session_keep_fail_switch_threshold')
              "
            >
              <a-input-number
                v-model="formData.session_keep_config.fail_switch_threshold"
                :min="1"
                :placeholder="
                  $t(
                    'model.agent.placeholder.session_keep_fail_switch_threshold'
                  )
                "
              >
                <template #append> {{ $t('unit.once') }} </template>
              </a-input-number>
            </a-form-item>
            <a-form-item
              v-if="formData.is_enable_session_keep"
              field="session_keep_config.user_limit"
              :label="$t('model.agent.label.session_keep_user_limit')"
            >
              <a-input-number
                v-model="formData.session_keep_config.user_limit"
                :min="1"
                :placeholder="
                  $t('model.agent.placeholder.session_keep_user_limit')
                "
              >
                <template #append> {{ $t('unit.item') }} </template>
              </a-input-number>
            </a-form-item>
            <a-form-item
              v-if="formData.is_enable_session_keep"
              field="session_keep_config.agent_limit"
              :label="$t('model.agent.label.session_keep_agent_total_limit')"
            >
              <a-input-number
                v-model="formData.session_keep_config.agent_limit"
                :min="1"
                :placeholder="
                  $t('model.agent.placeholder.session_keep_agent_total_limit')
                "
              >
                <template #append> {{ $t('unit.item') }} </template>
              </a-input-number>
            </a-form-item>
            <a-form-item
              v-if="
                formData.is_enable_session_keep &&
                formData.session_keep_config.mode === 'rule'
              "
              field="session_keep_config.enable_system_prompt_hash"
              :label="
                $t('model.agent.label.session_keep_enable_system_prompt_hash')
              "
            >
              <a-switch
                v-model="formData.session_keep_config.enable_system_prompt_hash"
              />
            </a-form-item>
            <a-form-item
              field="is_never_disable"
              :label="$t('model.agent.label.is_never_disable')"
            >
              <a-switch v-model="formData.is_never_disable" />
            </a-form-item>
            <a-form-item
              field="lb_strategy"
              :label="$t('model.agent.label.lb_strategy')"
            >
              <a-space size="large">
                <a-radio
                  v-model="formData.lb_strategy"
                  value="2"
                  :default-checked="true"
                >
                  {{ $t('dict.lb_strategy.2') }}
                </a-radio>
                <a-radio v-model="formData.lb_strategy" value="1">
                  {{ $t('dict.lb_strategy.1') }}
                </a-radio>
              </a-space>
            </a-form-item>
            <a-form-item field="key" :label="$t('common.key')">
              <a-textarea
                v-model="formData.key"
                :placeholder="keyPlaceholder"
                :auto-size="{ minRows: 5, maxRows: 10 }"
              />
            </a-form-item>
            <a-form-item
              field="is_never_disable_key"
              :label="$t('model.agent.label.is_never_disable_key')"
            >
              <a-switch v-model="formData.is_never_disable_key" />
            </a-form-item>
            <a-form-item
              field="is_enable_data_passthrough"
              :label="$t('model.agent.label.data_passthrough')"
            >
              <a-switch v-model="formData.is_enable_data_passthrough" />
            </a-form-item>
            <a-form-item
              v-if="formData.is_enable_data_passthrough"
              field="req_passthrough_params"
              :label="$t('model.agent.label.req_passthrough')"
            >
              <a-checkbox-group v-model="formData.req_passthrough_params">
                <a-checkbox value="req_header">{{
                  $t('dict.req_passthrough.req_header')
                }}</a-checkbox>
                <a-checkbox value="req_path">{{
                  $t('dict.req_passthrough.req_path')
                }}</a-checkbox>
                <a-checkbox value="req_data">{{
                  $t('dict.req_passthrough.req_data')
                }}</a-checkbox>
              </a-checkbox-group>
            </a-form-item>
            <a-form-item
              v-if="
                formData.is_enable_data_passthrough &&
                formData.req_passthrough_params.includes('req_header')
              "
              field="req_header_passthrough_mode"
              :label="$t('model.agent.label.req_header_passthrough_mode')"
            >
              <a-space size="large">
                <a-radio
                  v-model="formData.req_header_passthrough_mode"
                  value="1"
                  :default-checked="true"
                >
                  {{ $t('dict.passthrough_mode.1') }}
                </a-radio>
                <a-radio
                  v-model="formData.req_header_passthrough_mode"
                  value="2"
                >
                  {{ $t('dict.passthrough_mode.2') }}
                </a-radio>
              </a-space>
            </a-form-item>
            <a-form-item
              v-if="
                formData.is_enable_data_passthrough &&
                formData.req_passthrough_params.includes('req_header') &&
                formData.req_header_passthrough_mode === '2'
              "
              field="req_header_passthrough_list"
              :label="$t('model.agent.label.req_header_passthrough_list')"
            >
              <a-input-tag
                v-model="formData.req_header_passthrough_list"
                :placeholder="
                  $t('model.agent.placeholder.req_header_passthrough_list')
                "
                class="input"
                allow-clear
              />
            </a-form-item>
            <a-form-item
              v-if="formData.is_enable_data_passthrough"
              field="res_passthrough_params"
              :label="$t('model.agent.label.res_passthrough')"
            >
              <a-checkbox-group v-model="formData.res_passthrough_params">
                <a-checkbox value="res_header">{{
                  $t('dict.res_passthrough.res_header')
                }}</a-checkbox>
                <a-checkbox value="res_data">{{
                  $t('dict.res_passthrough.res_data')
                }}</a-checkbox>
              </a-checkbox-group>
            </a-form-item>
            <a-form-item
              v-if="
                formData.is_enable_data_passthrough &&
                formData.res_passthrough_params.includes('res_header')
              "
              field="res_header_passthrough_mode"
              :label="$t('model.agent.label.res_header_passthrough_mode')"
            >
              <a-space size="large">
                <a-radio
                  v-model="formData.res_header_passthrough_mode"
                  value="1"
                  :default-checked="true"
                >
                  {{ $t('dict.passthrough_mode.1') }}
                </a-radio>
                <a-radio
                  v-model="formData.res_header_passthrough_mode"
                  value="2"
                >
                  {{ $t('dict.passthrough_mode.2') }}
                </a-radio>
              </a-space>
            </a-form-item>
            <a-form-item
              v-if="
                formData.is_enable_data_passthrough &&
                formData.res_passthrough_params.includes('res_header') &&
                formData.res_header_passthrough_mode === '2'
              "
              field="res_header_passthrough_list"
              :label="$t('model.agent.label.res_header_passthrough_list')"
            >
              <a-input-tag
                v-model="formData.res_header_passthrough_list"
                :placeholder="
                  $t('model.agent.placeholder.res_header_passthrough_list')
                "
                class="input"
                allow-clear
              />
            </a-form-item>
            <a-form-item
              field="is_disable_reasoning"
              :label="$t('model.agent.label.disable_reasoning')"
            >
              <a-switch v-model="formData.is_disable_reasoning" />
            </a-form-item>
            <a-space>
              <div class="submit-btn">
                <a-button
                  type="secondary"
                  @click="
                    $router.push({
                      name: 'ModelAgentList',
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
  import { ref } from 'vue';
  import useLoading from '@/hooks/loading';
  import { FormInstance, Message } from '@arco-design/web-vue';
  import { useRoute, useRouter } from 'vue-router';
  import { useI18n } from 'vue-i18n';
  import {
    submitModelAgentCreate,
    submitModelAgentUpdate,
    ModelAgentUpdate,
    ModelAgentDetailParams,
    SessionKeepRule,
    queryModelAgentDetail,
    quickFillModel,
    queryModelAgentTagList,
  } from '@/api/model_agent';
  import { ENDPOINTS } from '@/api/common';
  import { queryProviderList, ProviderList } from '@/api/provider';
  import { queryGroupList, GroupList } from '@/api/group';
  import ModelSelect from '@/components/model-select/index.vue';

  const { loading, setLoading } = useLoading(false);
  const cardBodyStyle = {
    padding: '0 20px 20px 20px',
  };

  const route = useRoute();
  const router = useRouter();
  const { t } = useI18n();
  const isCopy = route.query.mode === 'copy';

  const parseRegexStr = (value?: string) =>
    value
      ? value
          .split(',')
          .map((s) => s.trim())
          .filter((s) => s)
      : [];
  const onModelRegexChange = (rule: SessionKeepRule) => {
    rule.model_regex = parseRegexStr(rule.model_regex_str);
  };
  const onPathRegexChange = (rule: SessionKeepRule) => {
    rule.path_regex = parseRegexStr(rule.path_regex_str);
  };

  const providers = ref<ProviderList[]>([]);
  const providerMap = new Map();
  const getProviderList = async () => {
    try {
      const { data } = await queryProviderList();
      providers.value = data.items;
      for (let i = 0; i < providers.value.length; i += 1) {
        providerMap.set(providers.value[i].id, providers.value[i]);
      }
    } catch (err) {
      // you can report use errorHandler or other
    }
  };

  const keyPlaceholder = ref(t('key.placeholder.key'));
  const getKeyPlaceholder = async () => {
    switch (providerMap.get(formData.value.provider_id).code) {
      case 'Baidu':
        keyPlaceholder.value = t('key.placeholder.key.baidu');
        break;
      case 'Xfyun':
        keyPlaceholder.value = t('key.placeholder.key.xfyun');
        break;
      case 'DeepSeek-Baidu':
        keyPlaceholder.value = t('key.placeholder.key.deepseek.baidu');
        break;
      case 'VolcEngine':
        keyPlaceholder.value = t('key.placeholder.key.volcengine');
        break;
      default:
        keyPlaceholder.value = t('key.placeholder.key');
    }
  };

  const groups = ref<GroupList[]>([]);
  const getGroupList = async () => {
    try {
      const { data } = await queryGroupList();
      groups.value = data.items;
    } catch (err) {
      // you can report use errorHandler or other
    }
  };
  getGroupList();

  const tagOptions = ref<string[]>([]);
  const getTagList = async () => {
    try {
      const { data } = await queryModelAgentTagList();
      tagOptions.value = data.tags || [];
    } catch (err) {
      // you can report use errorHandler or other
    }
  };
  getTagList();

  const formRef = ref<FormInstance>();
  const formData = ref<ModelAgentUpdate>({
    id: '',
    provider_id: '',
    name: '',
    base_url: '',
    path: '',
    tags: [],
    endpoints: [],
    weight: ref(20),
    remark: '',
    status: 1,
    billing_methods: [1, 2],
    groups: [],
    models: [],
    is_enable_model_replace: false,
    replace_models: [],
    target_models: [],
    is_enable_health_check: false,
    is_enable_session_keep: false,
    session_keep_config: {
      mode: ref('rule'),
      ttl: ref(),
      fail_ttl: ref(),
      fail_switch_threshold: ref(),
      user_limit: ref(),
      agent_limit: ref(),
      global_limit: ref(),
      rules: [],
      enable_system_prompt_hash: ref(true),
    },
    is_remove_abnormal_model: true,
    is_never_disable: false,
    lb_strategy: '2',
    key: '',
    is_never_disable_key: false,
    is_enable_data_passthrough: false,
    req_passthrough_params: ['req_header', 'req_path', 'req_data'],
    req_header_passthrough_mode: '1',
    req_header_passthrough_list: [],
    res_passthrough_params: ['res_header', 'res_data'],
    res_header_passthrough_mode: '1',
    res_header_passthrough_list: [],
    is_disable_reasoning: false,
  });

  const submitForm = async () => {
    const res = await formRef.value?.validate();
    if (!res) {
      setLoading(true);
      try {
        if (isCopy) {
          await submitModelAgentCreate(formData.value).then(() => {
            Message.success(t('success.create'));
            router.push({
              name: 'ModelAgentList',
            });
          });
        } else {
          await submitModelAgentUpdate(formData.value).then(() => {
            Message.success(t('success.update'));
            router.push({
              name: 'ModelAgentList',
            });
          });
        }
      } catch (err) {
        // you can report use errorHandler or other
      } finally {
        setLoading(false);
      }
    }
  };

  const getModelAgentDetail = async (
    params: ModelAgentDetailParams = { id: route.query.id }
  ) => {
    setLoading(true);
    try {
      getProviderList();
      const { data } = await queryModelAgentDetail(params);
      if (!isCopy) {
        formData.value.id = data.id;
      }
      formData.value.provider_id = data.provider_id;
      formData.value.name = data.name;
      formData.value.base_url = data.base_url;
      formData.value.path = data.path;
      formData.value.tags = data.tags || [];
      formData.value.endpoints = data.endpoints || [];
      formData.value.weight = data.weight;
      formData.value.remark = data.remark;
      formData.value.status = data.status;
      formData.value.billing_methods = data.billing_methods;
      formData.value.groups = data.groups;
      formData.value.models = data.models;
      formData.value.is_enable_model_replace = data.is_enable_model_replace;
      if (data.replace_models) {
        formData.value.replace_models = data.replace_models;
        formData.value.target_models = data.target_models;
      }
      formData.value.is_enable_health_check = data.is_enable_health_check;
      formData.value.is_enable_session_keep = data.is_enable_session_keep;
      formData.value.session_keep_config = data.session_keep_config || {
        mode: ref('rule'),
        ttl: ref(),
        fail_ttl: ref(),
        fail_switch_threshold: ref(),
        user_limit: ref(),
        agent_limit: ref(),
        global_limit: ref(),
        rules: [],
        enable_system_prompt_hash: ref(true),
      };
      formData.value.is_remove_abnormal_model = data.is_remove_abnormal_model;
      formData.value.is_never_disable = data.is_never_disable;
      formData.value.lb_strategy = String(data.lb_strategy);
      formData.value.key = data.key;
      formData.value.is_never_disable_key = data.is_never_disable_key || false;
      formData.value.is_enable_data_passthrough =
        data.is_enable_data_passthrough || false;
      formData.value.req_passthrough_params =
        data.req_passthrough_params || formData.value.req_passthrough_params;
      formData.value.req_header_passthrough_mode = String(
        data.req_header_passthrough_mode || 1
      );
      formData.value.req_header_passthrough_list =
        data.req_header_passthrough_list || [];
      formData.value.res_passthrough_params =
        data.res_passthrough_params || formData.value.res_passthrough_params;
      formData.value.res_header_passthrough_mode = String(
        data.res_header_passthrough_mode || 1
      );
      formData.value.res_header_passthrough_list =
        data.res_header_passthrough_list || [];
      formData.value.is_disable_reasoning = data.is_disable_reasoning || false;
      getKeyPlaceholder();
    } catch (err) {
      // you can report use errorHandler or other
    } finally {
      setLoading(false);
    }
  };
  getModelAgentDetail();

  const handleIsEnableModelReplaceChange = () => {
    if (!formData.value.is_enable_model_replace) {
      formData.value.replace_models = [];
      formData.value.target_models = [];
    } else {
      handleModelReplaceAdd();
    }
  };

  const handleModelReplaceAdd = () => {
    formData.value.replace_models.push('');
    formData.value.target_models.push('');
  };

  const handleModelReplaceDel = (index: number) => {
    if (formData.value.replace_models.length > 1) {
      formData.value.replace_models.splice(index, 1);
      formData.value.target_models.splice(index, 1);
    }
  };

  const handleQuickFill = async () => {
    const { data } = await quickFillModel({
      provider_id: formData.value.provider_id,
      base_url: formData.value.base_url,
      key: formData.value.key,
    });
    if (data.models) {
      formData.value.models = [
        ...new Set([...formData.value.models, ...data.models]),
      ];
    }
  };
</script>

<script lang="ts">
  export default {
    name: 'ModelAgentUpdate',
  };
</script>

<style scoped lang="less">
  @import '../style/model-agent-form-shared.less';

  // 公共骨架已由 page-form.less 全局提供
  // 表单共享样式已由 model-agent-form-shared.less 提供
</style>
