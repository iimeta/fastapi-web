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
      :width="
        configFormData.action === 'test'
          ? 888
          : configFormData.action === 'user_shield_error' ||
            configFormData.action === 'reseller_shield_error'
          ? 728
          : 528
      "
      :body-style="configModalBodyStyle"
      @cancel="handleCancel"
      @before-ok="handleBeforeOk"
    >
      <a-form ref="configForm" :model="configFormData" auto-label-width>
        <a-form-item
          v-if="configFormData.action === 'user_login_register'"
          field="user_login_register.account_login"
          :label="$t('sys.config.label.account_login')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-switch
            v-model="configFormData.user_login_register.account_login"
          />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'user_login_register'"
          field="user_login_register.email_login"
          :label="$t('sys.config.label.email_login')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-switch v-model="configFormData.user_login_register.email_login" />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'user_login_register'"
          field="user_login_register.email_register"
          :label="$t('sys.config.label.email_register')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-switch
            v-model="configFormData.user_login_register.email_register"
          />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'user_login_register'"
          field="user_login_register.verify_email"
          :label="$t('sys.config.label.verify_email')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-switch v-model="configFormData.user_login_register.verify_email" />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'user_login_register'"
          field="user_login_register.email_retrieve"
          :label="$t('sys.config.label.email_retrieve')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-switch
            v-model="configFormData.user_login_register.email_retrieve"
          />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'user_login_register'"
          field="user_login_register.session_expire"
          :label="$t('sys.config.label.session_expire')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.session_expire'),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.user_login_register.session_expire"
            :placeholder="$t('sys.config.placeholder.session_expire')"
            :min="10"
            allow-clear
          >
            <template #append> {{ $t('unit.second') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'user_login_register'"
          field="user_login_register.first_login_change_password"
          :label="$t('sys.config.label.first_login_change_password')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-switch
            v-model="
              configFormData.user_login_register.first_login_change_password
            "
          />
          <template #extra>
            {{ $t('sys.config.tip.first_login_change_password') }}
          </template>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'user_login_register'"
          field="user_login_register.password_expire_days"
          :label="$t('sys.config.label.password_expire_days')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.password_expire_days'),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.user_login_register.password_expire_days"
            :placeholder="$t('sys.config.placeholder.password_expire_days')"
            :precision="0"
            :min="0"
            allow-clear
          >
            <template #append> {{ $t('unit.day') }} </template>
          </a-input-number>
          <template #extra>
            {{ $t('sys.config.tip.password_expire_days') }}
          </template>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'user_login_register'"
          field="user_login_register.two_factor"
          :label="$t('sys.config.label.two_factor')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-switch v-model="configFormData.user_login_register.two_factor" />
          <template #extra>
            {{ $t('sys.config.tip.two_factor') }}
          </template>
        </a-form-item>
        <a-form-item
          v-for="(item, index) of configFormData.user_shield_error.errors"
          v-show="configFormData.action === 'user_shield_error'"
          :key="index"
          :field="`user_shield_error.errors[${index}]`"
          :label="`${index + 1}. `"
          :rules="[
            {
              required: true,
              message: $t('sys.config.error.required.errors'),
            },
          ]"
          :label-col-style="fieldLabelColStyle"
        >
          <a-input
            v-model="configFormData.user_shield_error.errors[index]"
            :placeholder="$t('sys.config.placeholder.errors')"
            allow-clear
            class="field-input field-input-wide"
          />
          <a-button
            type="primary"
            shape="circle"
            class="field-action-button"
            @click="handleUserShieldErrorAdd()"
          >
            <icon-plus />
          </a-button>
          <a-button
            type="secondary"
            shape="circle"
            @click="handleUserShieldErrorDel(index)"
          >
            <icon-minus />
          </a-button>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'reseller_login_register'"
          field="reseller_login_register.account_login"
          :label="$t('sys.config.label.account_login')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-switch
            v-model="configFormData.reseller_login_register.account_login"
          />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'reseller_login_register'"
          field="reseller_login_register.email_login"
          :label="$t('sys.config.label.email_login')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-switch
            v-model="configFormData.reseller_login_register.email_login"
          />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'reseller_login_register'"
          field="reseller_login_register.email_register"
          :label="$t('sys.config.label.email_register')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-switch
            v-model="configFormData.reseller_login_register.email_register"
          />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'reseller_login_register'"
          field="reseller_login_register.verify_email"
          :label="$t('sys.config.label.verify_email')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-switch
            v-model="configFormData.reseller_login_register.verify_email"
          />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'reseller_login_register'"
          field="reseller_login_register.email_retrieve"
          :label="$t('sys.config.label.email_retrieve')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-switch
            v-model="configFormData.reseller_login_register.email_retrieve"
          />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'reseller_login_register'"
          field="reseller_login_register.session_expire"
          :label="$t('sys.config.label.session_expire')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.session_expire'),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.reseller_login_register.session_expire"
            :placeholder="$t('sys.config.placeholder.session_expire')"
            :min="10"
            allow-clear
          >
            <template #append> {{ $t('unit.second') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'reseller_login_register'"
          field="reseller_login_register.first_login_change_password"
          :label="$t('sys.config.label.first_login_change_password')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-switch
            v-model="
              configFormData.reseller_login_register.first_login_change_password
            "
          />
          <template #extra>
            {{ $t('sys.config.tip.first_login_change_password') }}
          </template>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'reseller_login_register'"
          field="reseller_login_register.password_expire_days"
          :label="$t('sys.config.label.password_expire_days')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.password_expire_days'),
            },
          ]"
        >
          <a-input-number
            v-model="
              configFormData.reseller_login_register.password_expire_days
            "
            :placeholder="$t('sys.config.placeholder.password_expire_days')"
            :precision="0"
            :min="0"
            allow-clear
          >
            <template #append> {{ $t('unit.day') }} </template>
          </a-input-number>
          <template #extra>
            {{ $t('sys.config.tip.password_expire_days') }}
          </template>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'reseller_login_register'"
          field="reseller_login_register.two_factor"
          :label="$t('sys.config.label.two_factor')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-switch
            v-model="configFormData.reseller_login_register.two_factor"
          />
          <template #extra>
            {{ $t('sys.config.tip.two_factor') }}
          </template>
        </a-form-item>
        <a-form-item
          v-for="(item, index) of configFormData.reseller_shield_error.errors"
          v-show="configFormData.action === 'reseller_shield_error'"
          :key="index"
          :field="`reseller_shield_error.errors[${index}]`"
          :label="`${index + 1}. `"
          :rules="[
            {
              required: true,
              message: $t('sys.config.error.required.errors'),
            },
          ]"
          :label-col-style="fieldLabelColStyle"
        >
          <a-input
            v-model="configFormData.reseller_shield_error.errors[index]"
            :placeholder="$t('sys.config.placeholder.errors')"
            allow-clear
            class="field-input field-input-wide"
          />
          <a-button
            type="primary"
            shape="circle"
            class="field-action-button"
            @click="handleResellerShieldErrorAdd()"
          >
            <icon-plus />
          </a-button>
          <a-button
            type="secondary"
            shape="circle"
            @click="handleResellerShieldErrorDel(index)"
          >
            <icon-minus />
          </a-button>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'admin_login'"
          field="admin_login.account_login"
          :label="$t('sys.config.label.account_login')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-switch v-model="configFormData.admin_login.account_login" />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'admin_login'"
          field="admin_login.email_login"
          :label="$t('sys.config.label.email_login')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-switch v-model="configFormData.admin_login.email_login" />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'admin_login'"
          field="admin_login.email_retrieve"
          :label="$t('sys.config.label.email_retrieve')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-switch v-model="configFormData.admin_login.email_retrieve" />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'admin_login'"
          field="admin_login.session_expire"
          :label="$t('sys.config.label.session_expire')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.session_expire'),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.admin_login.session_expire"
            :placeholder="$t('sys.config.placeholder.session_expire')"
            :min="10"
            allow-clear
          >
            <template #append> {{ $t('unit.second') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'admin_login'"
          field="admin_login.path"
          :label="$t('sys.config.label.path')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.path'),
            },
            {
              match: /^[a-zA-Z0-9\-_]+$/,
              message: $t('sys.config.error.pattern.path'),
            },
          ]"
        >
          <PasswordInput
            v-model="configFormData.admin_login.path"
            :placeholder="$t('sys.config.placeholder.path')"
            :generator="generateAlphanumeric"
          >
            <template #prepend> / </template>
          </PasswordInput>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'admin_login'"
          field="admin_login.first_login_change_password"
          :label="$t('sys.config.label.first_login_change_password')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-switch
            v-model="configFormData.admin_login.first_login_change_password"
          />
          <template #extra>
            {{ $t('sys.config.tip.first_login_change_password') }}
          </template>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'admin_login'"
          field="admin_login.password_expire_days"
          :label="$t('sys.config.label.password_expire_days')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.password_expire_days'),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.admin_login.password_expire_days"
            :placeholder="$t('sys.config.placeholder.password_expire_days')"
            :precision="0"
            :min="0"
            allow-clear
          >
            <template #append> {{ $t('unit.day') }} </template>
          </a-input-number>
          <template #extra>
            {{ $t('sys.config.tip.password_expire_days') }}
          </template>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'admin_login'"
          field="admin_login.two_factor"
          :label="$t('sys.config.label.two_factor')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-switch v-model="configFormData.admin_login.two_factor" />
          <template #extra>
            {{ $t('sys.config.tip.two_factor') }}
          </template>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'quota'"
          field="quota.warning"
          :label="$t('sys.config.label.quota.warning')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-switch v-model="configFormData.quota.warning" />
        </a-form-item>
        <a-form-item
          v-if="
            configFormData.action === 'quota' && configFormData.quota.warning
          "
          field="quota.thresholds"
          :label="$t('sys.config.label.quota.thresholds')"
          :rules="[
            {
              required: true,
              type: 'array',
              minLength: 1,
              message: $t('sys.config.placeholder.quota.thresholds'),
            },
          ]"
        >
          <span
            class="arco-input-outer arco-input-outer-size-medium quota-tag-input"
          >
            <span class="arco-input-prepend">
              {{ appStore.getCurrencySymbol }}
            </span>
            <a-input-tag
              v-model="configFormData.quota.thresholds"
              :placeholder="$t('sys.config.placeholder.quota.thresholds')"
              allow-clear
            />
          </span>
          <template #extra>
            {{ $t('sys.config.tip.quota.thresholds') }}
          </template>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'quota'"
          field="quota.expired_warning"
          :label="$t('sys.config.label.quota.expired_warning')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-switch v-model="configFormData.quota.expired_warning" />
        </a-form-item>
        <a-form-item
          v-if="
            configFormData.action === 'quota' &&
            configFormData.quota.expired_warning
          "
          field="quota.expired_thresholds"
          :label="$t('sys.config.label.quota.expired_thresholds')"
          :rules="[
            {
              required: true,
              type: 'array',
              minLength: 1,
              message: $t('sys.config.placeholder.quota.expired_thresholds'),
            },
          ]"
        >
          <span
            class="arco-input-outer arco-input-outer-size-medium quota-tag-input"
          >
            <a-input-tag
              v-model="configFormData.quota.expired_thresholds"
              :placeholder="
                $t('sys.config.placeholder.quota.expired_thresholds')
              "
              allow-clear
            />
            <span class="arco-input-append">
              {{ $t('unit.day') }}
            </span>
          </span>
          <template #extra>
            {{ $t('sys.config.tip.quota.expired_thresholds') }}
          </template>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'quota'"
          field="quota.exhausted_notice"
          :label="$t('sys.config.label.quota.exhausted_notice')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-switch v-model="configFormData.quota.exhausted_notice" />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'quota'"
          field="quota.expired_notice"
          :label="$t('sys.config.label.quota.expired_notice')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-switch v-model="configFormData.quota.expired_notice" />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'quota'"
          field="quota.expired_clear"
          :label="$t('sys.config.label.quota.expired_clear')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-switch v-model="configFormData.quota.expired_clear" />
        </a-form-item>
        <a-form-item
          v-if="
            configFormData.action === 'quota' &&
            configFormData.quota.expired_clear
          "
          field="quota.expired_clear_defer"
          :label="$t('sys.config.label.quota.expired_clear_defer')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.quota.expired_clear_defer'),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.quota.expired_clear_defer"
            :placeholder="
              $t('sys.config.placeholder.quota.expired_clear_defer')
            "
            :precision="0"
            :min="1"
            allow-clear
          >
            <template #append> {{ $t('unit.minute') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'ticket'"
          field="ticket.notice"
          :label="$t('sys.config.label.ticket.notice')"
        >
          <a-switch v-model="configFormData.ticket.notice" />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'ticket'"
          field="ticket.cron"
          :label="$t('sys.config.label.cron')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.cron'),
            },
          ]"
        >
          <a-input
            v-model="configFormData.ticket.cron"
            :placeholder="$t('sys.config.placeholder.cron')"
            allow-clear
          />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'ticket'"
          field="ticket.lock_minutes"
          :label="$t('sys.config.label.lock_minutes')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.ticket.lock_minutes'),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.ticket.lock_minutes"
            :placeholder="$t('sys.config.placeholder.ticket.lock_minutes')"
            :precision="0"
            :min="1"
            allow-clear
          >
            <template #append> {{ $t('unit.minute') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'ticket'"
          field="ticket.auto_close_days"
          :label="$t('sys.config.label.ticket.auto_close_days')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.ticket.auto_close_days'),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.ticket.auto_close_days"
            :placeholder="$t('sys.config.placeholder.ticket.auto_close_days')"
            :precision="0"
            :min="0"
            allow-clear
          >
            <template #append> {{ $t('unit.day') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-for="(item, index) of configFormData.test.tests"
          v-show="configFormData.action === 'test'"
          :key="index"
          :field="
            `test.tests[${index}].provider` &&
            `test.tests[${index}].model` &&
            `test.tests[${index}].model_type` &&
            `test.tests[${index}].request_data`
          "
          :label="`${index + 1}. `"
          :rules="[
            {
              required: true,
              message: $t('sys.config.error.required.tests'),
            },
          ]"
          :label-col-style="fieldLabelColStyle"
        >
          <a-select
            v-model="configFormData.test.tests[index].provider"
            :placeholder="$t('common.provider')"
            :scrollbar="false"
            allow-search
            class="field-input field-select-provider"
          >
            <a-option
              v-for="provider in providers"
              :key="provider.id"
              :value="provider.code"
              :label="provider.name"
            />
          </a-select>
          <a-input
            v-model="configFormData.test.tests[index].model"
            :placeholder="$t('sys.config.placeholder.test.model')"
            allow-clear
            class="field-input field-input-model"
          />
          <a-select
            v-model="configFormData.test.tests[index].model_type"
            :placeholder="$t('common.model_type')"
            :scrollbar="false"
            allow-search
            class="field-input field-select-model-type"
          >
            <a-option :value="1">{{ $t('dict.model_type.1') }}</a-option>
            <a-option :value="2">{{ $t('dict.model_type.2') }}</a-option>
            <a-option :value="3">{{ $t('dict.model_type.3') }}</a-option>
            <a-option :value="4">{{ $t('dict.model_type.4') }}</a-option>
            <a-option :value="5">{{ $t('dict.model_type.5') }}</a-option>
            <a-option :value="6">{{ $t('dict.model_type.6') }}</a-option>
            <a-option :value="7">{{ $t('dict.model_type.7') }}</a-option>
            <a-option :value="8">{{ $t('dict.model_type.8') }}</a-option>
            <a-option :value="100">{{ $t('dict.model_type.100') }}</a-option>
            <a-option :value="101">{{ $t('dict.model_type.101') }}</a-option>
            <a-option :value="102">{{ $t('dict.model_type.102') }}</a-option>
            <a-option :value="103">{{ $t('dict.model_type.103') }}</a-option>
            <a-option :value="10000">
              {{ $t('dict.model_type.10000') }}
            </a-option>
          </a-select>
          <a-input
            v-model="configFormData.test.tests[index].request_data"
            :placeholder="$t('sys.config.placeholder.test.request_data')"
            allow-clear
            class="field-input field-input-request-data"
          />
          <a-button
            type="primary"
            shape="circle"
            class="field-action-button"
            @click="handleTestAdd()"
          >
            <icon-plus />
          </a-button>
          <a-button
            type="secondary"
            shape="circle"
            @click="handleTestDel(index)"
          >
            <icon-minus />
          </a-button>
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
  import { useAppStore } from '@/store';
  import { queryProviderList, ProviderList } from '@/api/provider';
  import {
    SysConfigItem,
    SysConfigUpdate,
    submitSysConfigUpdate,
    submitSysConfigReset,
    submitSysConfigChangeStatus,
  } from '@/api/sys_config';
  import { generateAlphanumeric } from '@/utils/common';
  import PasswordInput from '@/views/common/password-input.vue';
  import { useSysConfig } from '../composables/use-sys-config';

  const { setLoading } = useLoading(true);
  const { t } = useI18n();
  const appStore = useAppStore();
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
  const fieldLabelColStyle = {
    padding: '0 16px 2px 0',
  };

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

  const configVisible = ref(false);
  const configTitle = ref('');
  const configForm = ref<FormInstance>();
  const configFormData = ref<SysConfigUpdate>({
    user_login_register: {},
    user_shield_error: {},
    reseller_login_register: {},
    reseller_shield_error: {},
    admin_login: {},
    quota: {},
    ticket: {},
    test: {},
  } as SysConfigUpdate);

  const toNumbers = (values?: Array<string | number>) =>
    Array.from(
      new Set(
        (values || [])
          .map((v) => parseInt(`${v}`.trim(), 10))
          .filter((v) => !Number.isNaN(v) && v > 0)
      )
    ).sort((a, b) => b - a);

  const configHandle = async (sysConfigItem: SysConfigItem) => {
    if (
      sysConfigItem.action === 'user_shield_error' &&
      configFormData.value.user_shield_error.errors.length === 0
    ) {
      handleUserShieldErrorAdd();
    }

    if (
      sysConfigItem.action === 'reseller_shield_error' &&
      configFormData.value.reseller_shield_error.errors.length === 0
    ) {
      handleResellerShieldErrorAdd();
    }

    if (
      sysConfigItem.action === 'test' &&
      configFormData.value.test.tests.length === 0
    ) {
      handleTestAdd();
    }

    configTitle.value = t(`sys.config.item.title.${sysConfigItem.action}`);
    configFormData.value.action = sysConfigItem.action;
    configVisible.value = true;
  };

  const resetHandle = async (sysConfigItem: SysConfigItem) => {
    Modal.warning({
      title: t('modal.warning.title'),
      titleAlign: 'center',
      content: `${t('sys.config.placeholder.are_you_sure_reset')}${t(
        `sys.config.item.title.${sysConfigItem.action}`
      )}?`,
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

    if (configFormData.value.action === 'quota') {
      configFormData.value.quota.thresholds = toNumbers(
        configFormData.value.quota.thresholds
      );
      configFormData.value.quota.expired_thresholds = toNumbers(
        configFormData.value.quota.expired_thresholds
      );
    }

    setLoading(true);
    try {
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
    if (
      configFormData.value.user_shield_error.errors.length > 0 &&
      !configFormData.value.user_shield_error.errors[
        configFormData.value.user_shield_error.errors.length - 1
      ]
    ) {
      handleUserShieldErrorDel(
        configFormData.value.user_shield_error.errors.length - 1
      );
    }

    if (
      configFormData.value.reseller_shield_error.errors.length > 0 &&
      !configFormData.value.reseller_shield_error.errors[
        configFormData.value.reseller_shield_error.errors.length - 1
      ]
    ) {
      handleUserShieldErrorDel(
        configFormData.value.reseller_shield_error.errors.length - 1
      );
    }

    if (
      configFormData.value.test.tests.length > 0 &&
      (!configFormData.value.test.tests[
        configFormData.value.test.tests.length - 1
      ].provider ||
        !configFormData.value.test.tests[
          configFormData.value.test.tests.length - 1
        ].model ||
        !configFormData.value.test.tests[
          configFormData.value.test.tests.length - 1
        ].model_type ||
        !configFormData.value.test.tests[
          configFormData.value.test.tests.length - 1
        ].request_data)
    ) {
      handleTestDel(configFormData.value.test.tests.length - 1);
    }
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
      configFormData.value.user_login_register = data.user_login_register;
      configFormData.value.user_shield_error = data.user_shield_error;
      configFormData.value.reseller_login_register =
        data.reseller_login_register;
      configFormData.value.reseller_shield_error = data.reseller_shield_error;
      configFormData.value.admin_login = data.admin_login;
      configFormData.value.quota = {
        ...data.quota,
        thresholds: data.quota?.thresholds || [],
        expired_thresholds: data.quota?.expired_thresholds || [],
      };
      configFormData.value.ticket = data.ticket;
      configFormData.value.test = data.test;
      sysConfigItems.value = [
        {
          action: 'user_login_register',
          title: t('sys.config.item.title.user_login_register'),
          desc: t('sys.config.item.desc.user_login_register'),
          config: true,
          reset: true,
        },
        {
          action: 'user_shield_error',
          title: t('sys.config.item.title.user_shield_error'),
          desc: t('sys.config.item.desc.user_shield_error'),
          open: configFormData.value.user_shield_error.open,
          config: true,
          reset: true,
        },
        {
          action: 'reseller_login_register',
          title: t('sys.config.item.title.reseller_login_register'),
          desc: t('sys.config.item.desc.reseller_login_register'),
          config: true,
          reset: true,
        },
        {
          action: 'reseller_shield_error',
          title: t('sys.config.item.title.reseller_shield_error'),
          desc: t('sys.config.item.desc.reseller_shield_error'),
          open: configFormData.value.reseller_shield_error.open,
          config: true,
          reset: true,
        },
        {
          action: 'admin_login',
          title: t('sys.config.item.title.admin_login'),
          desc: t('sys.config.item.desc.admin_login'),
          config: true,
          reset: true,
        },
        {
          action: 'quota',
          title: t('sys.config.item.title.quota'),
          desc: t('sys.config.item.desc.quota'),
          config: true,
          reset: true,
        },
        {
          action: 'ticket',
          title: t('sys.config.item.title.ticket'),
          desc: t('sys.config.item.desc.ticket'),
          open: configFormData.value.ticket.open,
          config: true,
          reset: true,
        },
        {
          action: 'test',
          title: t('sys.config.item.title.test'),
          desc: t('sys.config.item.desc.test'),
          config: true,
          reset: true,
        },
      ];
    },
    { immediate: true }
  );

  const handleUserShieldErrorAdd = () => {
    configFormData.value.user_shield_error.errors.push('');
  };

  const handleUserShieldErrorDel = (index: number) => {
    configFormData.value.user_shield_error.errors.splice(index, 1);
  };

  const handleResellerShieldErrorAdd = () => {
    configFormData.value.reseller_shield_error.errors.push('');
  };

  const handleResellerShieldErrorDel = (index: number) => {
    configFormData.value.reseller_shield_error.errors.splice(index, 1);
  };

  const handleTestAdd = () => {
    configFormData.value.test.tests.push({
      provider: '',
      model: '',
      model_type: ref(),
      request_data: '',
    });
  };

  const handleTestDel = (index: number) => {
    configFormData.value.test.tests.splice(index, 1);
  };
</script>

<script lang="ts">
  export default {
    name: 'General',
  };
</script>

<style scoped lang="less">
  @import '../style/config-card-shared.less';

  .config-list-wrap {
    margin-top: 10px;
  }

  :deep(.field-input) {
    margin-right: 5px;
  }

  :deep(.field-input-wide) {
    width: 86%;
  }

  :deep(.field-select-provider) {
    width: 15%;
  }

  :deep(.field-input-model) {
    width: 25%;
  }

  :deep(.field-select-model-type) {
    max-width: 15%;
  }

  :deep(.field-input-request-data) {
    max-width: 32%;
  }

  .quota-tag-input {
    display: inline-flex;
    width: 100%;
    :deep(.arco-input-prepend) {
      border-right: none;
      padding: 0 8px 0 12px;
    }
    :deep(.arco-input-tag) {
      flex: 1;
      min-width: 0;
      border-radius: 0;
    }
  }
</style>
