<template>
  <div class="container">
    <a-breadcrumb class="container-breadcrumb">
      <a-breadcrumb-item>
        <lucide-box />
      </a-breadcrumb-item>
      <a-breadcrumb-item>{{ $t('model.menu') }}</a-breadcrumb-item>
      <a-breadcrumb-item>{{ $t('model.menu.update') }}</a-breadcrumb-item>
    </a-breadcrumb>
    <a-spin :loading="loading" class="model-form-full-width">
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
                class="model-form-wide-input"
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
              :label="$t('common.model_name')"
              :rules="[
                {
                  required: true,
                  message: $t('model.error.required.name'),
                },
              ]"
            >
              <a-input
                v-model="formData.name"
                :placeholder="$t('model.placeholder.name')"
                class="input"
              />
            </a-form-item>
            <a-form-item
              field="model"
              :label="$t('common.model')"
              :rules="[
                {
                  required: true,
                  message: $t('model.error.required.model'),
                },
              ]"
            >
              <a-input
                v-model="formData.model"
                :placeholder="$t('model.placeholder.model')"
                class="input"
              />
            </a-form-item>
            <a-form-item
              field="type"
              :label="$t('common.model_type')"
              :rules="[
                {
                  required: true,
                  message: $t('model.placeholder.type'),
                },
              ]"
            >
              <a-select
                v-model="formData.type"
                :placeholder="$t('model.placeholder.type')"
                :scrollbar="false"
                allow-search
                class="model-form-wide-input"
              >
                <a-option value="1">{{ $t('dict.model_type.1') }}</a-option>
                <a-option value="2">{{ $t('dict.model_type.2') }}</a-option>
                <a-option value="3">{{ $t('dict.model_type.3') }}</a-option>
                <a-option value="4">{{ $t('dict.model_type.4') }}</a-option>
                <a-option value="5">{{ $t('dict.model_type.5') }}</a-option>
                <a-option value="6">{{ $t('dict.model_type.6') }}</a-option>
                <a-option value="7">{{ $t('dict.model_type.7') }}</a-option>
                <a-option value="8">{{ $t('dict.model_type.8') }}</a-option>
                <a-option value="100">{{ $t('dict.model_type.100') }}</a-option>
                <a-option value="101">{{ $t('dict.model_type.101') }}</a-option>
                <a-option value="102">{{ $t('dict.model_type.102') }}</a-option>
                <a-option value="103">{{ $t('dict.model_type.103') }}</a-option>
                <a-option value="10000">
                  {{ $t('dict.model_type.10000') }}
                </a-option>
              </a-select>
            </a-form-item>
            <a-form-item
              field="currency_symbol"
              :label="$t('model.label.currency_symbol')"
            >
              <a-select
                v-model="formData.pricing.currency_symbol"
                :placeholder="$t('model.placeholder.currency_symbol')"
                :scrollbar="false"
                allow-search
                allow-clear
                allow-create
                class="model-form-wide-input"
              >
                <a-option value="¥"> ¥ </a-option>
                <a-option value="$"> $ </a-option>
              </a-select>
            </a-form-item>
            <a-form-item field="tags" :label="$t('model.label.tags')">
              <a-select
                v-model="formData.tags"
                :placeholder="$t('model.placeholder.tags')"
                :max-tag-count="10"
                :scrollbar="false"
                multiple
                allow-create
                allow-search
                allow-clear
                class="model-form-wide-input"
              >
                <a-option
                  v-for="item in tagOptions"
                  :key="item"
                  :value="item"
                  :label="item"
                />
              </a-select>
            </a-form-item>
            <a-form-item field="remark" :label="$t('model.label.remark')">
              <a-textarea
                v-model="formData.remark"
                :placeholder="$t('model.placeholder.remark')"
                class="input"
              />
            </a-form-item>

            <a-divider orientation="left">
              {{ $t('common.title.advanced') }}
            </a-divider>

            <!-- 时段规则 -->
            <TimeRules ref="timeRulesRef" v-model="formData.time_rules" />

            <!-- 定价 -->
            <Pricing
              ref="pricingRef"
              v-model="formData.pricing"
              :model-type="formData.type"
              :provider-id="formData.provider_id"
            />

            <a-form-item
              field="groups"
              :label="$t('model.label.groups')"
              :rules="[
                {
                  required: true,
                  message: $t('model.placeholder.groups'),
                },
              ]"
            >
              <a-select
                v-model="formData.groups"
                :placeholder="$t('model.placeholder.groups')"
                :max-tag-count="5"
                :scrollbar="false"
                multiple
                allow-search
                allow-clear
                class="model-form-wide-input"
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
              field="is_enable_preset_config"
              :label="$t('model.label.is_enable_preset_config')"
            >
              <a-switch v-model="formData.is_enable_preset_config" />
            </a-form-item>
            <a-form-item
              v-if="formData.is_enable_preset_config"
              field="preset_config.is_support_system_role"
              :label="$t('model.label.preset_config.is_support_system_role')"
            >
              <a-switch
                v-model="formData.preset_config.is_support_system_role"
              />
            </a-form-item>
            <a-form-item
              v-if="
                formData.is_enable_preset_config &&
                formData.preset_config.is_support_system_role
              "
              field="preset_config.system_role_prompt"
              :label="$t('model.label.preset_config.system_role_prompt')"
            >
              <a-textarea
                v-model="formData.preset_config.system_role_prompt"
                :placeholder="
                  $t('model.placeholder.preset_config.system_role_prompt')
                "
                :auto-size="{ minRows: 5, maxRows: 10 }"
                class="input"
              />
            </a-form-item>
            <a-form-item
              v-if="formData.is_enable_preset_config"
              :field="`preset_config.min_tokens` && `preset_config.max_tokens`"
              :label="$t('model.label.preset_config.max_tokens.range')"
            >
              <a-input-number
                v-model="formData.preset_config.min_tokens"
                :placeholder="$t('model.placeholder.preset_config.min_tokens')"
                class="model-form-preset-range-input"
                :precision="0"
                :min="0"
                :max="2097152"
              />
              <a-input-number
                v-model="formData.preset_config.max_tokens"
                :placeholder="$t('model.placeholder.preset_config.max_tokens')"
                class="model-form-preset-range-select"
                :precision="0"
                :min="0"
                :max="2097152"
              />
            </a-form-item>
            <a-form-item
              v-if="formData.is_enable_preset_config"
              field="preset_config.is_support_stream"
              :label="$t('model.label.preset_config.is_support_stream')"
            >
              <a-switch v-model="formData.preset_config.is_support_stream" />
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
            <a-form-item
              field="lb_strategy"
              :label="$t('common.lb_strategy')"
              :rules="[
                {
                  required: true,
                  message: $t('model.error.required.lb_strategy'),
                },
              ]"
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
            <a-form-item
              field="model_agents"
              :label="$t('common.model_agents')"
              :rules="[
                {
                  required: true,
                  message: $t('placeholder.model_agents'),
                },
              ]"
            >
              <a-select
                v-model="formData.model_agents"
                :placeholder="$t('model.placeholder.model_agents')"
                :max-tag-count="5"
                :scrollbar="false"
                multiple
                allow-search
                allow-clear
                class="model-form-wide-input"
              >
                <a-option
                  v-for="item in modelAgents"
                  :key="item.id"
                  :value="item.id"
                  :label="item.name"
                >
                  <div class="agent-form-option">
                    <div class="agent-form-option--content">
                      <span class="agent-form-option--name">{{
                        item.name
                      }}</span>
                      <span
                        v-if="item.remark"
                        class="agent-form-option--remark"
                        >{{ item.remark }}</span
                      >
                    </div>
                    <span
                      v-if="item.tags && item.tags.length"
                      class="agent-form-option--tags"
                    >
                      <a-tag
                        v-for="tag in item.tags"
                        :key="tag"
                        size="small"
                        color="arcoblue"
                        >{{ tag }}</a-tag
                      >
                    </span>
                  </div>
                </a-option>
              </a-select>
            </a-form-item>
            <a-form-item
              field="is_enable_data_passthrough"
              :label="$t('model.label.data_passthrough')"
            >
              <a-switch v-model="formData.is_enable_data_passthrough" />
            </a-form-item>
            <a-form-item
              v-if="formData.is_enable_data_passthrough"
              field="req_passthrough_params"
              :label="$t('model.label.req_passthrough')"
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
              :label="$t('model.label.req_header_passthrough_mode')"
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
              :label="$t('model.label.req_header_passthrough_list')"
            >
              <a-input-tag
                v-model="formData.req_header_passthrough_list"
                :placeholder="
                  $t('model.placeholder.req_header_passthrough_list')
                "
                class="input"
                allow-clear
              />
            </a-form-item>
            <a-form-item
              v-if="formData.is_enable_data_passthrough"
              field="res_passthrough_params"
              :label="$t('model.label.res_passthrough')"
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
              :label="$t('model.label.res_header_passthrough_mode')"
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
              :label="$t('model.label.res_header_passthrough_list')"
            >
              <a-input-tag
                v-model="formData.res_header_passthrough_list"
                :placeholder="
                  $t('model.placeholder.res_header_passthrough_list')
                "
                class="input"
                allow-clear
              />
            </a-form-item>
            <a-form-item
              field="is_disable_reasoning"
              :label="$t('model.label.disable_reasoning')"
            >
              <a-switch v-model="formData.is_disable_reasoning" />
            </a-form-item>
            <a-form-item
              field="model_forward"
              :label="$t('model.label.model_forward')"
            >
              <a-switch
                v-model="formData.is_enable_forward"
                @change="handleForwardRuleChange"
              />
            </a-form-item>
            <a-form-item
              v-if="formData.is_enable_forward"
              field="forward_config.forward_rule"
              :label="$t('model.label.forward_rule')"
              :rules="[
                {
                  required: true,
                  message: $t('model.placeholder.forward_rule'),
                },
              ]"
            >
              <a-select
                v-model="formData.forward_config.forward_rule"
                :placeholder="$t('model.placeholder.forward_rule')"
                :scrollbar="false"
                class="model-form-wide-input"
                @change="handleForwardRuleChange"
              >
                <a-option value="1">{{ $t('dict.forward_rule.1') }}</a-option>
                <a-option value="2">{{ $t('dict.forward_rule.2') }}</a-option>
                <a-option value="3">{{ $t('dict.forward_rule.3') }}</a-option>
              </a-select>
            </a-form-item>
            <a-form-item
              v-if="
                formData.is_enable_forward &&
                formData.forward_config.forward_rule === '1'
              "
              field="forward_config.forward_mode"
              :label="$t('model.label.forward_mode')"
              :rules="[
                {
                  required: true,
                },
              ]"
            >
              <a-space size="large">
                <a-radio
                  v-model="formData.forward_config.forward_mode"
                  :value="1"
                  default-checked="true"
                >
                  {{ $t('dict.forward_mode.1') }}
                </a-radio>
                <a-radio
                  v-model="formData.forward_config.forward_mode"
                  :value="2"
                >
                  {{ $t('dict.forward_mode.2') }}
                </a-radio>
              </a-space>
            </a-form-item>
            <a-form-item
              v-if="
                formData.is_enable_forward &&
                formData.forward_config.forward_rule === '3'
              "
              field="forward_config.content_length"
              :label="$t('model.label.content_length')"
              :rules="[
                {
                  required: true,
                  message: $t('model.error.required.content_length'),
                },
              ]"
            >
              <a-input-number
                v-model="formData.forward_config.content_length"
                :placeholder="$t('model.placeholder.content_length')"
                :precision="0"
                :min="1"
                :max="9999999999999"
                class="input"
              />
            </a-form-item>
            <a-form-item
              v-if="
                formData.is_enable_forward &&
                ((formData.forward_config.forward_rule === '1' &&
                  formData.forward_config.forward_mode === 1) ||
                  formData.forward_config.forward_rule === '3')
              "
              field="forward_config.target_model"
              :label="$t('model.label.target_model')"
              :rules="[
                {
                  required: true,
                  message: $t('model.placeholder.target_model'),
                },
              ]"
            >
              <a-select
                v-model="formData.forward_config.target_model"
                :placeholder="$t('model.placeholder.target_model')"
                :scrollbar="false"
                allow-search
                class="model-form-wide-input"
              >
                <a-option
                  v-for="item in models"
                  :key="item.id"
                  :value="item.id"
                  :label="item.name"
                />
              </a-select>
            </a-form-item>
            <a-form-item
              v-if="
                formData.is_enable_forward &&
                formData.forward_config.forward_rule === '1' &&
                formData.forward_config.forward_mode === 2
              "
              field="forward_config.target_models"
              :label="$t('model.label.target_model')"
              :rules="[
                {
                  required: true,
                  message: $t('model.placeholder.target_model'),
                },
              ]"
            >
              <a-select
                v-model="formData.forward_config.target_models"
                :placeholder="$t('model.placeholder.target_model')"
                :max-tag-count="5"
                :scrollbar="false"
                multiple
                allow-search
                allow-clear
                class="model-form-wide-input"
              >
                <a-option
                  v-for="item in models"
                  :key="item.id"
                  :value="item.id"
                  :label="item.name"
                />
              </a-select>
            </a-form-item>
            <a-form-item
              v-if="
                formData.is_enable_forward &&
                formData.forward_config.forward_rule === '2'
              "
              field="forward_config.match_rule"
              :label="$t('model.label.match_rule')"
              :rules="[
                {
                  required: true,
                  message: $t('model.error.required.match_rule'),
                },
              ]"
            >
              <a-space size="large">
                <a-checkbox
                  v-model="formData.forward_config.match_rule"
                  value="1"
                  :default-checked="true"
                >
                  {{ $t('dict.match_rule.1') }}
                </a-checkbox>
                <a-checkbox
                  v-model="formData.forward_config.match_rule"
                  value="2"
                >
                  {{ $t('dict.match_rule.2') }}
                </a-checkbox>
              </a-space>
            </a-form-item>
            <a-form-item
              v-if="
                formData.is_enable_forward &&
                formData.forward_config.forward_rule === '2' &&
                formData.forward_config.match_rule.includes('1')
              "
              field="forward_config.decision_model"
              :label="$t('model.label.decision_model')"
              :rules="[
                {
                  required: true,
                  message: $t('model.placeholder.decision_model'),
                },
              ]"
            >
              <a-select
                v-model="formData.forward_config.decision_model"
                :placeholder="$t('model.placeholder.decision_model')"
                :scrollbar="false"
                allow-search
                class="model-form-wide-input"
              >
                <a-option
                  v-for="item in models"
                  :key="item.id"
                  :value="item.id"
                  :label="item.name"
                />
              </a-select>
            </a-form-item>
            <a-form-item
              v-for="(_, index) of formData.forward_config?.keywords"
              v-show="
                formData.is_enable_forward &&
                formData.forward_config.forward_rule === '2'
              "
              :key="index"
              :field="
                `forward_config.keywords[${index}]` &&
                `forward_config.target_models[${index}]`
              "
              :label="`${index + 1}. ` + $t('model.label.keywords')"
              :rules="[
                {
                  required: true,
                  message: $t('model.error.required.keywords_and_target_model'),
                },
              ]"
            >
              <a-input
                v-model="formData.forward_config.keywords[index]"
                :placeholder="$t('model.placeholder.keywords')"
                class="model-form-keyword-input"
              />
              <a-select
                v-model="formData.forward_config.target_models[index]"
                :placeholder="$t('model.placeholder.target_model')"
                :scrollbar="false"
                class="model-form-keyword-select"
                allow-search
              >
                <a-option
                  v-for="item in models"
                  :key="item.id"
                  :value="item.id"
                  :label="item.name"
                />
              </a-select>
              <a-button
                type="primary"
                shape="circle"
                class="model-form-keyword-add-btn"
                @click="handleKeywordsAdd"
              >
                <icon-plus />
              </a-button>
              <a-button
                type="secondary"
                shape="circle"
                @click="handleKeywordsDel(index)"
              >
                <icon-minus />
              </a-button>
            </a-form-item>
            <a-form-item
              field="is_enable_fallback"
              :label="$t('model.label.is_enable_fallback')"
            >
              <a-switch v-model="formData.is_enable_fallback" />
            </a-form-item>
            <a-form-item
              v-if="formData.is_enable_fallback"
              field="fallback_config.model_agent"
              :label="$t('model.label.fallback_model_agent')"
              :rules="[
                {
                  required:
                    (!formData.fallback_config.model_agent &&
                      !formData.fallback_config.model) ||
                    !formData.fallback_config.model,
                  message: $t('model.error.required.fallback'),
                },
              ]"
            >
              <a-select
                v-model="formData.fallback_config.model_agent"
                :placeholder="$t('model.placeholder.fallback_model_agent')"
                :scrollbar="false"
                allow-search
                allow-clear
                class="model-form-wide-input"
              >
                <a-option
                  v-for="item in modelAgents"
                  :key="item.id"
                  :value="item.id"
                  :label="item.name"
                >
                  <div class="agent-form-option">
                    <div class="agent-form-option--content">
                      <span class="agent-form-option--name">{{
                        item.name
                      }}</span>
                      <span
                        v-if="item.remark"
                        class="agent-form-option--remark"
                        >{{ item.remark }}</span
                      >
                    </div>
                    <span
                      v-if="item.tags && item.tags.length"
                      class="agent-form-option--tags"
                    >
                      <a-tag
                        v-for="tag in item.tags"
                        :key="tag"
                        size="small"
                        color="arcoblue"
                        >{{ tag }}</a-tag
                      >
                    </span>
                  </div>
                </a-option>
              </a-select>
            </a-form-item>
            <a-form-item
              v-if="formData.is_enable_fallback"
              field="fallback_config.model"
              :label="$t('model.label.fallback_model')"
              :rules="[
                {
                  required:
                    (!formData.fallback_config.model_agent &&
                      !formData.fallback_config.model) ||
                    !formData.fallback_config.model_agent,
                  message: $t('model.error.required.fallback'),
                },
              ]"
            >
              <a-select
                v-model="formData.fallback_config.model"
                :placeholder="$t('model.placeholder.fallback_model')"
                :scrollbar="false"
                allow-search
                allow-clear
                class="model-form-wide-input"
              >
                <a-option
                  v-for="item in models"
                  :key="item.id"
                  :value="item.id"
                  :label="item.name"
                />
              </a-select>
            </a-form-item>
            <a-space>
              <div class="submit-btn">
                <a-button
                  type="secondary"
                  @click="
                    $router.push({
                      name: 'ModelList',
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
  import { useI18n } from 'vue-i18n';
  import useLoading from '@/hooks/loading';
  import { useRoute, useRouter } from 'vue-router';
  import { FormInstance, Message } from '@arco-design/web-vue';
  import {
    Model,
    submitModelCreate,
    submitModelUpdate,
    queryModelDetail,
    ModelDetailParams,
    queryModelList,
    ModelList,
    queryModelTagList,
  } from '@/api/model';
  import { ENDPOINTS } from '@/api/common';
  import { queryProviderList, ProviderList } from '@/api/provider';
  import { queryModelAgentList, ModelAgentList } from '@/api/model_agent';
  import { queryGroupList, GroupList } from '@/api/group';
  import TimeRules from '@/views/common/time_rules.vue';
  import Pricing from '../components/pricing.vue';

  const { loading, setLoading } = useLoading(true);
  const cardBodyStyle = { padding: '0 20px 20px 20px' };
  const { t } = useI18n();
  const route = useRoute();
  const router = useRouter();
  const isCopy = route.query.mode === 'copy';

  const providers = ref<ProviderList[]>([]);
  const getProviderList = async () => {
    try {
      const { data } = await queryProviderList();
      providers.value = data.items;
    } catch (err) {
      // you can report use errorHandler or other
    }
  };
  getProviderList();

  const models = ref<ModelList[]>([]);
  const getModelList = async () => {
    try {
      const { data } = await queryModelList();
      models.value = data.items.filter((item) => item.id !== route.query.id);
    } catch (err) {
      // you can report use errorHandler or other
    }
  };
  getModelList();

  const modelAgents = ref<ModelAgentList[]>([]);
  const getModelAgentList = async () => {
    try {
      const { data } = await queryModelAgentList();
      modelAgents.value = data.items;
    } catch (err) {
      // you can report use errorHandler or other
    }
  };
  getModelAgentList();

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
      const { data } = await queryModelTagList();
      tagOptions.value = data.tags || [];
    } catch (err) {
      // you can report use errorHandler or other
    }
  };
  getTagList();

  const formRef = ref<FormInstance>();
  const formData = ref<Model>({
    id: '',
    provider_id: '',
    name: '',
    model: '',
    type: '1',
    tags: [],
    remark: '',
    is_enable_preset_config: false,
    preset_config: {
      is_support_system_role: true,
      system_role_prompt: '',
      min_tokens: ref(),
      max_tokens: ref(),
      is_support_stream: true,
    },
    time_rules: [],
    pricing: {
      billing_rule: 1,
      billing_methods: [1],
      billing_items: [],
      text: [],
      text_cache: [],
      tiered_text: [],
      tiered_text_cache: [],
      image: {
        input_ratio: ref(),
        output_ratio: ref(),
      },
      image_generation: [],
      layer_decomp: [],
      image_cache: {
        read_ratio: ref(),
      },
      vision: [],
      audio: {
        input_ratio: ref(),
        output_ratio: ref(),
      },
      audio_cache: {
        read_ratio: ref(),
      },
      video: {
        input_ratio: ref(),
        output_ratio: ref(),
      },
      video_generation: [],
      video_cache: {
        read_ratio: ref(),
      },
      search: [],
      once: {
        once_ratio: ref(),
      },
    },
    is_enable_data_passthrough: false,
    req_passthrough_params: ['req_header', 'req_path', 'req_data'],
    req_header_passthrough_mode: '1',
    req_header_passthrough_list: [],
    res_passthrough_params: ['res_header', 'res_data'],
    res_header_passthrough_mode: '1',
    res_header_passthrough_list: [],
    is_disable_reasoning: false,
    is_public: true,
    groups: [],
    endpoints: [],
    lb_strategy: '2',
    model_agents: [],
    is_enable_forward: false,
    forward_config: {
      forward_rule: '1',
      forward_mode: 1,
      match_rule: ['2'],
      target_model: '',
      decision_model: '',
      keywords: [],
      target_models: [],
      content_length: ref(),
    },
    is_enable_fallback: false,
    fallback_config: {
      model_agent: '',
      model: '',
    },
  });

  // 时段规则
  const timeRulesRef = ref();
  // 定价
  const pricingRef = ref();

  const submitForm = async () => {
    const res = await formRef.value?.validate();
    if (!res) {
      // 时段规则
      const timeRulesRes = await timeRulesRef.value?.validate();
      if (timeRulesRes) {
        return;
      }
      // 定价
      const pricingRes = await pricingRef.value?.validate();
      if (pricingRes) {
        Message.warning(t('model.error.required.pricing'));
        return;
      }
      setLoading(true);
      try {
        if (isCopy) {
          await submitModelCreate(formData.value).then(() => {
            Message.success(t('success.create'));
            router.push({
              name: 'ModelList',
            });
          });
        } else {
          await submitModelUpdate(formData.value).then(() => {
            Message.success(t('success.update'));
            router.push({
              name: 'ModelList',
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

  const getModelDetail = async (
    params: ModelDetailParams = { id: route.query.id }
  ) => {
    setLoading(true);
    try {
      const { data } = await queryModelDetail(params);
      if (!isCopy) {
        formData.value.id = data.id;
      }
      formData.value.provider_id = data.provider_id;
      formData.value.name = data.name;
      formData.value.model = data.model;
      formData.value.type = String(data.type);
      formData.value.tags = data.tags || [];
      formData.value.remark = data.remark;
      formData.value.status = data.status;
      formData.value.time_rules = data.time_rules;
      formData.value.pricing = data.pricing;

      if (formData.value.pricing.image_generation) {
        for (
          let i = 0;
          i < formData.value.pricing.image_generation.length;
          i += 1
        ) {
          if (formData.value.pricing.image_generation[i].is_default) {
            formData.value.pricing.image_generation[i].is_default = '1';
            break;
          }
        }
      }

      if (formData.value.pricing.layer_decomp) {
        for (
          let i = 0;
          i < formData.value.pricing.layer_decomp.length;
          i += 1
        ) {
          if (formData.value.pricing.layer_decomp[i].is_default) {
            formData.value.pricing.layer_decomp[i].is_default = '1';
            break;
          }
        }
      }

      if (formData.value.pricing.vision) {
        for (let i = 0; i < formData.value.pricing.vision.length; i += 1) {
          if (formData.value.pricing.vision[i].is_default) {
            formData.value.pricing.vision[i].is_default = '1';
            break;
          }
        }
      }

      if (formData.value.pricing.video_generation) {
        for (
          let i = 0;
          i < formData.value.pricing.video_generation.length;
          i += 1
        ) {
          if (formData.value.pricing.video_generation[i].is_default) {
            formData.value.pricing.video_generation[i].is_default = '1';
            break;
          }
        }
      }

      if (formData.value.pricing.search) {
        for (let i = 0; i < formData.value.pricing.search.length; i += 1) {
          if (formData.value.pricing.search[i].is_default) {
            formData.value.pricing.search[i].is_default = '1';
            break;
          }
        }
      }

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
      formData.value.is_public = data.is_public || false;
      formData.value.groups = data.groups;
      formData.value.endpoints = data.endpoints || [];
      formData.value.is_enable_preset_config = data.is_enable_preset_config;
      formData.value.preset_config = data.preset_config;
      formData.value.lb_strategy = data.lb_strategy
        ? String(data.lb_strategy)
        : '';
      formData.value.model_agents = data.model_agents;
      formData.value.is_enable_forward = data.is_enable_forward;

      if (data.forward_config) {
        if (data.forward_config.forward_rule) {
          formData.value.forward_config.forward_rule = String(
            data.forward_config.forward_rule
          );
        }
        if (data.forward_config.match_rule) {
          formData.value.forward_config.match_rule =
            data.forward_config.match_rule.map(String);
        }
        formData.value.forward_config.forward_mode =
          data.forward_config?.forward_mode;
        formData.value.forward_config.content_length =
          data.forward_config?.content_length;
        formData.value.forward_config.target_model =
          data.forward_config?.target_model;
        formData.value.forward_config.decision_model =
          data.forward_config?.decision_model;
        formData.value.forward_config.keywords = data.forward_config?.keywords;
        formData.value.forward_config.target_models =
          data.forward_config?.target_models;
      }
      formData.value.is_enable_fallback = data.is_enable_fallback;
      if (data.fallback_config) {
        formData.value.fallback_config.model_agent =
          data.fallback_config?.model_agent;
        formData.value.fallback_config.model = data.fallback_config?.model;
      }
    } catch (err) {
      // you can report use errorHandler or other
    } finally {
      setLoading(false);
    }
  };
  getModelDetail();

  const handleForwardRuleChange = () => {
    if (
      !formData.value.is_enable_forward &&
      formData.value.forward_config.keywords &&
      (formData.value.forward_config.keywords[0] === '' ||
        formData.value.forward_config.target_models[0] === '')
    ) {
      formData.value.forward_config.keywords = [];
      formData.value.forward_config.target_models = [];
    } else if (
      formData.value.forward_config.forward_rule === '2' &&
      (!formData.value.forward_config.keywords ||
        formData.value.forward_config.keywords.length === 0)
    ) {
      formData.value.forward_config.keywords = [''];
      formData.value.forward_config.target_models = [''];
    } else if (
      formData.value.forward_config.forward_rule === '1' ||
      formData.value.forward_config.forward_rule === '3'
    ) {
      if (
        formData.value.forward_config.keywords &&
        (formData.value.forward_config.keywords[0] === '' ||
          formData.value.forward_config.target_models[0] === '')
      ) {
        formData.value.forward_config.keywords = [];
        formData.value.forward_config.target_models = [];
      }
    }
  };

  const handleKeywordsAdd = () => {
    formData.value.forward_config.keywords.push('');
    formData.value.forward_config.target_models.push('');
  };

  const handleKeywordsDel = (index: number) => {
    if (formData.value.forward_config.keywords.length > 1) {
      formData.value.forward_config.keywords.splice(index, 1);
      formData.value.forward_config.target_models.splice(index, 1);
    }
  };
</script>

<script lang="ts">
  export default {
    name: 'ModelUpdate',
  };
</script>

<style scoped lang="less">
  @import (reference) '../../../assets/style/tokens.less';
  @import '../style/model-form-shared.less';

  // 公共骨架已由 page-form.less 全局提供
  // 表单共享样式已由 model-form-shared.less 提供
</style>
