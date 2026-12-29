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
      :width="588"
      :body-style="configModalBodyStyle"
      @cancel="handleCancel"
      @before-ok="handleBeforeOk"
    >
      <a-form ref="configForm" :model="configFormData" auto-label-width>
        <a-form-item
          v-if="configFormData.action === 'quota_task'"
          field="quota_task.cron"
          :label="$t('sys.config.label.cron')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.cron'),
            },
          ]"
        >
          <a-input
            v-model="configFormData.quota_task.cron"
            :placeholder="$t('sys.config.placeholder.cron')"
            allow-clear
          />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'quota_task'"
          field="quota_task.lock_minutes"
          :label="$t('sys.config.label.lock_minutes')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.quota_task.lock_minutes'),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.quota_task.lock_minutes"
            :placeholder="$t('sys.config.placeholder.quota_task.lock_minutes')"
            :precision="0"
            :min="1"
            allow-clear
          >
            <template #append> {{ $t('unit.minute') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'statistics'"
          field="statistics.cron"
          :label="$t('sys.config.label.cron')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.cron'),
            },
          ]"
        >
          <a-input
            v-model="configFormData.statistics.cron"
            :placeholder="$t('sys.config.placeholder.cron')"
            allow-clear
          />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'statistics'"
          field="statistics.limit"
          :label="$t('sys.config.label.statistics.limit')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.error.required.statistics.limit'),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.statistics.limit"
            :placeholder="$t('sys.config.placeholder.statistics.limit')"
            :min="10"
            allow-clear
          >
            <template #append> {{ $t('unit.item') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'statistics'"
          field="statistics.lock_minutes"
          :label="$t('sys.config.label.lock_minutes')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.statistics.lock_minutes'),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.statistics.lock_minutes"
            :placeholder="$t('sys.config.placeholder.statistics.lock_minutes')"
            :precision="0"
            :min="1"
            allow-clear
          >
            <template #append> {{ $t('unit.minute') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'image_task'"
          field="image_task.cron"
          :label="$t('sys.config.label.cron')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.cron'),
            },
          ]"
        >
          <a-input
            v-model="configFormData.image_task.cron"
            :placeholder="$t('sys.config.placeholder.cron')"
            allow-clear
          />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'image_task'"
          field="image_task.lock_minutes"
          :label="$t('sys.config.label.lock_minutes')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.image_task.lock_minutes'),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.image_task.lock_minutes"
            :placeholder="$t('sys.config.placeholder.image_task.lock_minutes')"
            :precision="0"
            :min="1"
            allow-clear
          >
            <template #append> {{ $t('unit.minute') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'image_task'"
          field="image_task.timeout"
          :label="$t('sys.config.label.image_task.timeout')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.image_task.timeout'),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.image_task.timeout"
            :placeholder="$t('sys.config.placeholder.image_task.timeout')"
            :precision="0"
            :min="1"
            allow-clear
          >
            <template #append> {{ $t('unit.second') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'image_task'"
          field="image_task.retry_count"
          :label="$t('sys.config.label.image_task.retry_count')"
        >
          <a-input-number
            v-model="configFormData.image_task.retry_count"
            :placeholder="$t('sys.config.placeholder.image_task.retry_count')"
            :precision="0"
            :min="0"
            allow-clear
          >
            <template #append> {{ $t('unit.once') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'image_task'"
          field="image_task.concurrency_limit"
          :label="$t('sys.config.label.image_task.concurrency_limit')"
        >
          <a-input-number
            v-model="configFormData.image_task.concurrency_limit"
            :placeholder="
              $t('sys.config.placeholder.image_task.concurrency_limit')
            "
            :precision="0"
            :min="0"
            allow-clear
          >
            <template #append> {{ $t('unit.item') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'image_task'"
          field="image_task.reclaim"
          :label="$t('sys.config.label.image_task.reclaim')"
        >
          <a-input-number
            v-model="configFormData.image_task.reclaim"
            :placeholder="$t('sys.config.placeholder.image_task.reclaim')"
            :precision="0"
            :min="0"
            allow-clear
          >
            <template #append> {{ $t('unit.second') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'image_task'"
          field="image_task.submit_mode"
          :label="$t('sys.config.label.image_task.submit_mode')"
        >
          <a-radio-group v-model="configFormData.image_task.submit_mode">
            <a-radio :value="1">
              {{ $t('sys.config.dict.image_task.submit_mode.1') }}
            </a-radio>
            <a-radio :value="2">
              {{ $t('sys.config.dict.image_task.submit_mode.2') }}
            </a-radio>
          </a-radio-group>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'image_task'"
          field="image_task.data_format"
          :label="$t('sys.config.label.image_task.data_format')"
        >
          <a-radio-group v-model="configFormData.image_task.data_format">
            <a-radio :value="1">
              {{ $t('sys.config.dict.image_task.data_format.1') }}
            </a-radio>
            <a-radio :value="2">
              {{ $t('sys.config.dict.image_task.data_format.2') }}
            </a-radio>
          </a-radio-group>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'image_task'"
          field="image_task.is_enable_storage"
          :label="$t('sys.config.label.image_task.is_enable_storage')"
        >
          <a-switch v-model="configFormData.image_task.is_enable_storage" />
        </a-form-item>
        <a-form-item
          v-if="
            configFormData.action === 'image_task' &&
            configFormData.image_task.is_enable_storage
          "
          field="image_task.storage_dir"
          :label="$t('sys.config.label.image_task.storage_dir')"
        >
          <a-input
            v-model="configFormData.image_task.storage_dir"
            :placeholder="$t('sys.config.placeholder.image_task.storage_dir')"
            allow-clear
          />
        </a-form-item>
        <a-form-item
          v-if="
            configFormData.action === 'image_task' &&
            configFormData.image_task.is_enable_storage
          "
          field="image_task.storage_base_url"
          :label="$t('sys.config.label.image_task.storage_base_url')"
        >
          <a-input
            v-model="configFormData.image_task.storage_base_url"
            :placeholder="
              $t('sys.config.placeholder.image_task.storage_base_url')
            "
            allow-clear
          />
        </a-form-item>
        <a-form-item
          v-if="
            configFormData.action === 'image_task' &&
            configFormData.image_task.is_enable_storage
          "
          field="image_task.storage_expires_at"
          :label="$t('sys.config.label.image_task.storage_expires_at')"
        >
          <a-input-number
            v-model="configFormData.image_task.storage_expires_at"
            :placeholder="
              $t('sys.config.placeholder.image_task.storage_expires_at')
            "
            :precision="0"
            :min="1"
            allow-clear
          >
            <template #append> {{ $t('unit.minute') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="
            configFormData.action === 'image_task' &&
            configFormData.image_task.is_enable_storage
          "
          field="image_task.storage_expired_delete"
          :label="$t('sys.config.label.image_task.storage_expired_delete')"
        >
          <a-switch
            v-model="configFormData.image_task.storage_expired_delete"
          />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'video_task'"
          field="video_task.cron"
          :label="$t('sys.config.label.cron')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.cron'),
            },
          ]"
        >
          <a-input
            v-model="configFormData.video_task.cron"
            :placeholder="$t('sys.config.placeholder.cron')"
            allow-clear
          />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'video_task'"
          field="video_task.lock_minutes"
          :label="$t('sys.config.label.lock_minutes')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.video_task.lock_minutes'),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.video_task.lock_minutes"
            :placeholder="$t('sys.config.placeholder.video_task.lock_minutes')"
            :precision="0"
            :min="1"
            allow-clear
          >
            <template #append> {{ $t('unit.minute') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'video_task'"
          field="video_task.timeout"
          :label="$t('sys.config.label.video_task.timeout')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.video_task.timeout'),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.video_task.timeout"
            :placeholder="$t('sys.config.placeholder.video_task.timeout')"
            :precision="0"
            :min="1"
            allow-clear
          >
            <template #append> {{ $t('unit.second') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'video_task'"
          field="video_task.retry_count"
          :label="$t('sys.config.label.video_task.retry_count')"
        >
          <a-input-number
            v-model="configFormData.video_task.retry_count"
            :placeholder="$t('sys.config.placeholder.video_task.retry_count')"
            :precision="0"
            :min="0"
            allow-clear
          >
            <template #append> {{ $t('unit.once') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'video_task'"
          field="video_task.concurrency_limit"
          :label="$t('sys.config.label.video_task.concurrency_limit')"
        >
          <a-input-number
            v-model="configFormData.video_task.concurrency_limit"
            :placeholder="
              $t('sys.config.placeholder.video_task.concurrency_limit')
            "
            :precision="0"
            :min="0"
            allow-clear
          >
            <template #append> {{ $t('unit.item') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'video_task'"
          field="video_task.reclaim"
          :label="$t('sys.config.label.video_task.reclaim')"
        >
          <a-input-number
            v-model="configFormData.video_task.reclaim"
            :placeholder="$t('sys.config.placeholder.video_task.reclaim')"
            :precision="0"
            :min="0"
            allow-clear
          >
            <template #append> {{ $t('unit.second') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'video_task'"
          field="video_task.is_enable_storage"
          :label="$t('sys.config.label.video_task.is_enable_storage')"
        >
          <a-switch v-model="configFormData.video_task.is_enable_storage" />
        </a-form-item>
        <a-form-item
          v-if="
            configFormData.action === 'video_task' &&
            configFormData.video_task.is_enable_storage
          "
          field="video_task.storage_dir"
          :label="$t('sys.config.label.video_task.storage_dir')"
        >
          <a-input
            v-model="configFormData.video_task.storage_dir"
            :placeholder="$t('sys.config.placeholder.video_task.storage_dir')"
            allow-clear
          />
        </a-form-item>
        <a-form-item
          v-if="
            configFormData.action === 'video_task' &&
            configFormData.video_task.is_enable_storage
          "
          field="video_task.storage_base_url"
          :label="$t('sys.config.label.video_task.storage_base_url')"
        >
          <a-input
            v-model="configFormData.video_task.storage_base_url"
            :placeholder="
              $t('sys.config.placeholder.video_task.storage_base_url')
            "
            allow-clear
          />
        </a-form-item>
        <a-form-item
          v-if="
            configFormData.action === 'video_task' &&
            configFormData.video_task.is_enable_storage
          "
          field="video_task.storage_expires_at"
          :label="$t('sys.config.label.video_task.storage_expires_at')"
        >
          <a-input-number
            v-model="configFormData.video_task.storage_expires_at"
            :placeholder="
              $t('sys.config.placeholder.video_task.storage_expires_at')
            "
            :precision="0"
            :min="1"
            allow-clear
          >
            <template #append> {{ $t('unit.minute') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="
            configFormData.action === 'video_task' &&
            configFormData.video_task.is_enable_storage
          "
          field="video_task.storage_expired_delete"
          :label="$t('sys.config.label.video_task.storage_expired_delete')"
        >
          <a-switch
            v-model="configFormData.video_task.storage_expired_delete"
          />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'video_task'"
          field="video_task.is_show_upstream_cost"
          :label="$t('sys.config.label.video_task.is_show_upstream_cost')"
        >
          <a-switch v-model="configFormData.video_task.is_show_upstream_cost" />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'video_task'"
          field="video_task.sand_rate_limit"
          :label="$t('sys.config.label.video_task.sand_rate_limit')"
        >
          <a-input-number
            v-model="configFormData.video_task.sand_rate_limit"
            :placeholder="
              $t('sys.config.placeholder.video_task.sand_rate_limit')
            "
            :precision="0"
            :min="0"
            allow-clear
          >
            <template #append> {{ $t('unit.once') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'file_task'"
          field="file_task.cron"
          :label="$t('sys.config.label.cron')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.cron'),
            },
          ]"
        >
          <a-input
            v-model="configFormData.file_task.cron"
            :placeholder="$t('sys.config.placeholder.cron')"
            allow-clear
          />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'file_task'"
          field="file_task.lock_minutes"
          :label="$t('sys.config.label.lock_minutes')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.file_task.lock_minutes'),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.file_task.lock_minutes"
            :placeholder="$t('sys.config.placeholder.file_task.lock_minutes')"
            :precision="0"
            :min="1"
            allow-clear
          >
            <template #append> {{ $t('unit.minute') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'file_task'"
          field="file_task.is_enable_storage"
          :label="$t('sys.config.label.file_task.is_enable_storage')"
        >
          <a-switch v-model="configFormData.file_task.is_enable_storage" />
        </a-form-item>
        <a-form-item
          v-if="
            configFormData.action === 'file_task' &&
            configFormData.file_task.is_enable_storage
          "
          field="file_task.storage_dir"
          :label="$t('sys.config.label.file_task.storage_dir')"
        >
          <a-input
            v-model="configFormData.file_task.storage_dir"
            :placeholder="$t('sys.config.placeholder.file_task.storage_dir')"
            allow-clear
          />
        </a-form-item>
        <a-form-item
          v-if="
            configFormData.action === 'file_task' &&
            configFormData.file_task.is_enable_storage
          "
          field="file_task.storage_base_url"
          :label="$t('sys.config.label.file_task.storage_base_url')"
        >
          <a-input
            v-model="configFormData.file_task.storage_base_url"
            :placeholder="
              $t('sys.config.placeholder.file_task.storage_base_url')
            "
            allow-clear
          />
        </a-form-item>
        <a-form-item
          v-if="
            configFormData.action === 'file_task' &&
            configFormData.file_task.is_enable_storage
          "
          field="file_task.storage_expires_at"
          :label="$t('sys.config.label.file_task.storage_expires_at')"
        >
          <a-input-number
            v-model="configFormData.file_task.storage_expires_at"
            :placeholder="
              $t('sys.config.placeholder.file_task.storage_expires_at')
            "
            :precision="0"
            :min="1"
            allow-clear
          >
            <template #append> {{ $t('unit.minute') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="
            configFormData.action === 'file_task' &&
            configFormData.file_task.is_enable_storage
          "
          field="file_task.storage_expired_delete"
          :label="$t('sys.config.label.file_task.storage_expired_delete')"
        >
          <a-switch v-model="configFormData.file_task.storage_expired_delete" />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'batch_task'"
          field="batch_task.cron"
          :label="$t('sys.config.label.cron')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.cron'),
            },
          ]"
        >
          <a-input
            v-model="configFormData.batch_task.cron"
            :placeholder="$t('sys.config.placeholder.cron')"
            allow-clear
          />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'batch_task'"
          field="batch_task.lock_minutes"
          :label="$t('sys.config.label.lock_minutes')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.batch_task.lock_minutes'),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.batch_task.lock_minutes"
            :placeholder="$t('sys.config.placeholder.batch_task.lock_minutes')"
            :precision="0"
            :min="1"
            allow-clear
          >
            <template #append> {{ $t('unit.minute') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'reset_task'"
          field="reset_task.cron"
          :label="$t('sys.config.label.cron')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.cron'),
            },
          ]"
        >
          <a-input
            v-model="configFormData.reset_task.cron"
            :placeholder="$t('sys.config.placeholder.cron')"
            allow-clear
          />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'reset_task'"
          field="reset_task.lock_minutes"
          :label="$t('sys.config.label.lock_minutes')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.reset_task.lock_minutes'),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.reset_task.lock_minutes"
            :placeholder="$t('sys.config.placeholder.reset_task.lock_minutes')"
            :precision="0"
            :min="1"
            allow-clear
          >
            <template #append> {{ $t('unit.minute') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'model_agent_health_check_task'"
          field="model_agent_health_check_task.cron"
          :label="$t('sys.config.label.cron')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.cron'),
            },
          ]"
        >
          <a-input
            v-model="configFormData.model_agent_health_check_task.cron"
            :placeholder="$t('sys.config.placeholder.cron')"
            allow-clear
          />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'model_agent_session_keep_task'"
          field="model_agent_session_keep_task.cron"
          :label="$t('sys.config.label.cron')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.cron'),
            },
          ]"
        >
          <a-input
            v-model="configFormData.model_agent_session_keep_task.cron"
            :placeholder="$t('sys.config.placeholder.cron')"
            allow-clear
          />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'model_agent_session_keep_task'"
          field="model_agent_session_keep_task.lock_minutes"
          :label="$t('sys.config.label.lock_minutes')"
          :rules="[
            {
              required: true,
              message: $t(
                'sys.config.placeholder.model_agent_session_keep_task.lock_minutes'
              ),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.model_agent_session_keep_task.lock_minutes"
            :placeholder="
              $t(
                'sys.config.placeholder.model_agent_session_keep_task.lock_minutes'
              )
            "
            :precision="0"
            :min="1"
            allow-clear
          >
            <template #append> {{ $t('unit.minute') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'model_agent_health_check_task'"
          field="model_agent_health_check_task.lock_minutes"
          :label="$t('sys.config.label.lock_minutes')"
          :rules="[
            {
              required: true,
              message: $t(
                'sys.config.placeholder.model_agent_health_check_task.lock_minutes'
              ),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.model_agent_health_check_task.lock_minutes"
            :placeholder="
              $t(
                'sys.config.placeholder.model_agent_health_check_task.lock_minutes'
              )
            "
            :precision="0"
            :min="1"
            allow-clear
          >
            <template #append> {{ $t('unit.minute') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'model_agent_health_check_task'"
          field="model_agent_health_check_task.model_agents"
          :label="$t('common.model_agents')"
          :rules="[
            {
              required: true,
              message: $t('placeholder.model_agents'),
            },
          ]"
        >
          <a-select
            v-model="configFormData.model_agent_health_check_task.model_agents"
            :placeholder="$t('placeholder.model_agents')"
            :max-tag-count="3"
            :scrollbar="false"
            multiple
            allow-search
            allow-clear
          >
            <a-option
              v-for="item in modelAgents"
              :key="item.id"
              :value="item.id"
              :label="item.name"
            />
          </a-select>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'model_agent_health_check_task'"
          field="model_agent_health_check_task.models"
          :label="$t('sys.config.label.model_agent_health_check_task.models')"
          :rules="[
            {
              required: true,
              message: $t(
                'sys.config.placeholder.model_agent_health_check_task.models'
              ),
            },
          ]"
        >
          <model-select
            v-model="configFormData.model_agent_health_check_task.models"
            :placeholder="
              $t('sys.config.placeholder.model_agent_health_check_task.models')
            "
          />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'model_agent_health_check_task'"
          field="model_agent_health_check_task.disable_count"
          :label="
            $t('sys.config.label.model_agent_health_check_task.disable_count')
          "
          :rules="[
            {
              required: true,
              message: $t(
                'sys.config.placeholder.model_agent_health_check_task.disable_count'
              ),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.model_agent_health_check_task.disable_count"
            :placeholder="
              $t(
                'sys.config.placeholder.model_agent_health_check_task.disable_count'
              )
            "
            :min="1"
            allow-clear
          >
            <template #append> {{ $t('unit.once') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'model_agent_health_check_task'"
          field="model_agent_health_check_task.remove_model_count"
          :label="
            $t(
              'sys.config.label.model_agent_health_check_task.remove_model_count'
            )
          "
          :rules="[
            {
              required: true,
              message: $t(
                'sys.config.placeholder.model_agent_health_check_task.remove_model_count'
              ),
            },
          ]"
        >
          <a-input-number
            v-model="
              configFormData.model_agent_health_check_task.remove_model_count
            "
            :placeholder="
              $t(
                'sys.config.placeholder.model_agent_health_check_task.remove_model_count'
              )
            "
            :min="1"
            allow-clear
          >
            <template #append> {{ $t('unit.once') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'model_agent_health_check_task'"
          field="model_agent_health_check_task.auto_recover"
          :label="
            $t('sys.config.label.model_agent_health_check_task.auto_recover')
          "
        >
          <a-switch
            v-model="configFormData.model_agent_health_check_task.auto_recover"
          />
        </a-form-item>
        <a-form-item
          v-if="
            configFormData.action === 'model_agent_health_check_task' &&
            configFormData.model_agent_health_check_task.auto_recover
          "
          field="model_agent_health_check_task.recover_count"
          :label="
            $t('sys.config.label.model_agent_health_check_task.recover_count')
          "
          :rules="[
            {
              required:
                configFormData.model_agent_health_check_task.auto_recover,
              message: $t(
                'sys.config.placeholder.model_agent_health_check_task.recover_count'
              ),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.model_agent_health_check_task.recover_count"
            :placeholder="
              $t(
                'sys.config.placeholder.model_agent_health_check_task.recover_count'
              )
            "
            :min="1"
            allow-clear
          >
            <template #append> {{ $t('unit.once') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="
            configFormData.action === 'model_agent_health_check_task' &&
            configFormData.model_agent_health_check_task.auto_recover
          "
          field="model_agent_health_check_task.recover_model_count"
          :label="
            $t(
              'sys.config.label.model_agent_health_check_task.recover_model_count'
            )
          "
          :rules="[
            {
              required: true,
              message: $t(
                'sys.config.placeholder.model_agent_health_check_task.recover_model_count'
              ),
            },
          ]"
        >
          <a-input-number
            v-model="
              configFormData.model_agent_health_check_task.recover_model_count
            "
            :placeholder="
              $t(
                'sys.config.placeholder.model_agent_health_check_task.recover_model_count'
              )
            "
            :min="1"
            allow-clear
          >
            <template #append> {{ $t('unit.once') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'model_agent_health_check_task'"
          field="model_agent_health_check_task.stat_period"
          :label="
            $t('sys.config.label.model_agent_health_check_task.stat_period')
          "
          :rules="[
            {
              required: true,
              message: $t(
                'sys.config.placeholder.model_agent_health_check_task.stat_period'
              ),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.model_agent_health_check_task.stat_period"
            :placeholder="
              $t(
                'sys.config.placeholder.model_agent_health_check_task.stat_period'
              )
            "
            :precision="0"
            :min="1"
            allow-clear
          >
            <template #append> {{ $t('unit.minute') }} </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'model_agent_health_check_task'"
          field="model_agent_health_check_task.smart_check"
          :label="
            $t('sys.config.label.model_agent_health_check_task.smart_check')
          "
        >
          <a-switch
            v-model="configFormData.model_agent_health_check_task.smart_check"
          />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'model_agent_health_check_task'"
          field="model_agent_health_check_task.test_method"
          :label="$t('model.agent.label.test_models.test_method')"
          :rules="[
            {
              required: true,
            },
          ]"
        >
          <a-radio-group
            v-model="configFormData.model_agent_health_check_task.test_method"
          >
            <a-radio :value="1">
              {{ $t('model.agent.dict.test_method.1') }}
            </a-radio>
            <a-radio :value="2">
              {{ $t('model.agent.dict.test_method.2') }}
            </a-radio>
            <a-radio :value="3">
              {{ $t('model.agent.dict.test_method.3') }}
            </a-radio>
          </a-radio-group>
        </a-form-item>
        <a-form-item
          v-if="
            configFormData.action === 'model_agent_health_check_task' &&
            configFormData.model_agent_health_check_task.test_method === 3
          "
          field="model_agent_health_check_task.base_url"
          :label="$t('model.agent.label.test_models.base_url')"
          :rules="[
            {
              required: true,
              message: $t('model.agent.error.required.test_models.base_url'),
            },
          ]"
        >
          <a-input
            v-model="configFormData.model_agent_health_check_task.base_url"
            :placeholder="$t('model.agent.placeholder.test_models.base_url')"
            allow-clear
          />
        </a-form-item>
        <a-form-item
          v-if="
            configFormData.action === 'model_agent_health_check_task' &&
            configFormData.model_agent_health_check_task.test_method !== 2
          "
          field="model_agent_health_check_task.key"
          :label="$t('model.agent.label.test_models.key')"
          :rules="[
            {
              required: true,
              message: $t('model.agent.placeholder.test_models.key'),
            },
          ]"
        >
          <a-input
            v-model="configFormData.model_agent_health_check_task.key"
            :placeholder="$t('model.agent.placeholder.test_models.key')"
            allow-clear
          />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'notice'"
          field="notice.cron"
          :label="$t('sys.config.label.cron')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.cron'),
            },
          ]"
        >
          <a-input
            v-model="configFormData.notice.cron"
            :placeholder="$t('sys.config.placeholder.cron')"
            allow-clear
          />
        </a-form-item>
        <a-form-item
          v-if="configFormData.action === 'notice'"
          field="notice.lock_minutes"
          :label="$t('sys.config.label.lock_minutes')"
          :rules="[
            {
              required: true,
              message: $t('sys.config.placeholder.notice.lock_minutes'),
            },
          ]"
        >
          <a-input-number
            v-model="configFormData.notice.lock_minutes"
            :placeholder="$t('sys.config.placeholder.notice.lock_minutes')"
            :precision="0"
            :min="1"
            allow-clear
          >
            <template #append> {{ $t('unit.minute') }} </template>
          </a-input-number>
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
  import ModelSelect from '@/components/model-select/index.vue';
  import { queryModelAgentList, ModelAgentList } from '@/api/model_agent';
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

  const configVisible = ref(false);
  const configTitle = ref('');
  const configForm = ref<FormInstance>();
  const configFormData = ref<SysConfigUpdate>({
    statistics: {},
    notice: {},
    quota_task: {},
    model_agent_session_keep_task: {},
  } as SysConfigUpdate);

  const configHandle = async (sysConfigItem: SysConfigItem) => {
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
      configFormData.value.quota_task = data.quota_task;
      configFormData.value.statistics = data.statistics;
      configFormData.value.image_task = data.image_task;
      configFormData.value.video_task = data.video_task;
      configFormData.value.file_task = data.file_task;
      configFormData.value.batch_task = data.batch_task;
      configFormData.value.reset_task = data.reset_task;
      configFormData.value.model_agent_health_check_task =
        data.model_agent_health_check_task;
      configFormData.value.model_agent_session_keep_task =
        data.model_agent_session_keep_task;
      configFormData.value.notice = data.notice;
      sysConfigItems.value = [
        {
          action: 'quota_task',
          title: t('sys.config.item.title.quota_task'),
          desc: t('sys.config.item.desc.quota_task'),
          open: configFormData.value.quota_task.open,
          config: true,
          reset: true,
        },
        {
          action: 'statistics',
          title: t('sys.config.item.title.statistics'),
          desc: t('sys.config.item.desc.statistics'),
          open: configFormData.value.statistics.open,
          config: true,
          reset: true,
        },
        {
          action: 'image_task',
          title: t('sys.config.item.title.image_task'),
          desc: t('sys.config.item.desc.image_task'),
          open: configFormData.value.image_task.open,
          config: true,
          reset: true,
        },
        {
          action: 'video_task',
          title: t('sys.config.item.title.video_task'),
          desc: t('sys.config.item.desc.video_task'),
          open: configFormData.value.video_task.open,
          config: true,
          reset: true,
        },
        {
          action: 'file_task',
          title: t('sys.config.item.title.file_task'),
          desc: t('sys.config.item.desc.file_task'),
          open: configFormData.value.file_task.open,
          config: true,
          reset: true,
        },
        {
          action: 'batch_task',
          title: t('sys.config.item.title.batch_task'),
          desc: t('sys.config.item.desc.batch_task'),
          open: configFormData.value.batch_task.open,
          config: true,
          reset: true,
        },
        {
          action: 'reset_task',
          title: t('sys.config.item.title.reset_task'),
          desc: t('sys.config.item.desc.reset_task'),
          open: configFormData.value.reset_task.open,
          config: true,
          reset: true,
        },
        {
          action: 'model_agent_health_check_task',
          title: t('sys.config.item.title.model_agent_health_check_task'),
          desc: t('sys.config.item.desc.model_agent_health_check_task'),
          open: configFormData.value.model_agent_health_check_task.open,
          config: true,
          reset: true,
        },
        {
          action: 'model_agent_session_keep_task',
          title: t('sys.config.item.title.model_agent_session_keep_task'),
          desc: t('sys.config.item.desc.model_agent_session_keep_task'),
          open: configFormData.value.model_agent_session_keep_task.open,
          config: true,
          reset: true,
        },
        {
          action: 'notice',
          title: t('sys.config.item.title.notice'),
          desc: t('sys.config.item.desc.notice'),
          open: configFormData.value.notice.open,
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
    name: 'Task',
  };
</script>

<style scoped lang="less">
  @import '../style/config-card-shared.less';

  .config-list-wrap {
    margin-top: 10px;
  }
</style>
