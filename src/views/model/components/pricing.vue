<template>
  <a-form
    ref="formRef"
    :model="formData"
    class="form"
    :label-col-props="{ span: 4 }"
    :wrapper-col-props="{ span: 18 }"
  >
    <a-form-item
      field="billing_rule"
      :label="$t('model.label.billing_rule')"
      :rules="[
        {
          required: true,
          message: $t('model.error.required.billing_rule'),
        },
      ]"
      class="pricing-form-item--compact"
    >
      <a-space size="large">
        <a-radio
          v-model="formData.billing_rule"
          :value="1"
          class="pricing-radio--spaced"
        >
          {{ $t('model.dict.billing_rule.1') }}
        </a-radio>
        <a-radio v-model="formData.billing_rule" :value="2">
          {{ $t('model.dict.billing_rule.2') }}
        </a-radio>
      </a-space>
    </a-form-item>
    <a-form-item
      field="billing_methods"
      :label="$t('common.billing_methods')"
      :rules="[
        {
          required: true,
          message: $t('placeholder.billing_methods'),
        },
      ]"
      class="pricing-form-item--medium"
    >
      <a-space size="large">
        <a-checkbox
          v-model="formData.billing_methods"
          :value="1"
          class="pricing-checkbox--spaced"
          @change="handleBillingMethodsChange"
        >
          {{ $t('dict.billing_methods.1') }}
        </a-checkbox>
        <a-checkbox
          v-model="formData.billing_methods"
          :value="2"
          @change="handleBillingMethodsChange"
        >
          {{ $t('dict.billing_methods.2') }}
        </a-checkbox>
      </a-space>
    </a-form-item>
    <a-form-item
      field="billing_items"
      :label="$t('model.label.billing_items')"
      :rules="[
        {
          required: true,
          message: $t('model.error.required.billing_items'),
        },
      ]"
      class="pricing-form-item--wide"
    >
      <a-space size="small" wrap>
        <a-checkbox
          v-if="formData.billing_methods.includes(1)"
          v-model="formData.billing_items"
          value="text"
          class="billing-items"
          :disabled="formData.billing_items.includes('tiered_text')"
          @change="handleBillingItemsChange"
        >
          {{ $t('dict.billing_items.text') }}
        </a-checkbox>
        <a-checkbox
          v-if="formData.billing_methods.includes(1)"
          v-model="formData.billing_items"
          value="text_cache"
          class="billing-items"
          :disabled="formData.billing_items.includes('tiered_text_cache')"
          @change="handleBillingItemsChange"
        >
          {{ $t('dict.billing_items.text_cache') }}
        </a-checkbox>
        <a-checkbox
          v-if="formData.billing_methods.includes(1)"
          v-model="formData.billing_items"
          value="audio"
          class="billing-items"
          @change="handleBillingItemsChange"
        >
          {{ $t('dict.billing_items.audio') }}
        </a-checkbox>
        <a-checkbox
          v-if="formData.billing_methods.includes(1)"
          v-model="formData.billing_items"
          value="audio_cache"
          class="billing-items"
          @change="handleBillingItemsChange"
        >
          {{ $t('dict.billing_items.audio_cache') }}
        </a-checkbox>
        <a-checkbox
          v-if="formData.billing_methods.includes(1)"
          v-model="formData.billing_items"
          value="tiered_text"
          class="billing-items"
          :disabled="formData.billing_items.includes('text')"
          @change="handleBillingItemsChange"
        >
          {{ $t('dict.billing_items.tiered_text') }}
        </a-checkbox>
        <a-checkbox
          v-if="formData.billing_methods.includes(1)"
          v-model="formData.billing_items"
          value="tiered_text_cache"
          class="billing-items"
          :disabled="formData.billing_items.includes('text_cache')"
          @change="handleBillingItemsChange"
        >
          {{ $t('dict.billing_items.tiered_text_cache') }}
        </a-checkbox>
        <a-checkbox
          v-if="formData.billing_methods.includes(1)"
          v-model="formData.billing_items"
          value="image"
          class="billing-items"
          @change="handleBillingItemsChange"
        >
          {{ $t('dict.billing_items.image') }}
        </a-checkbox>
        <a-checkbox
          v-if="formData.billing_methods.includes(1)"
          v-model="formData.billing_items"
          value="image_generation"
          class="billing-items"
          @change="handleBillingItemsChange"
        >
          {{ $t('dict.billing_items.image_generation') }}
        </a-checkbox>
        <a-checkbox
          v-if="formData.billing_methods.includes(1)"
          v-model="formData.billing_items"
          value="layer_decomp"
          class="billing-items"
          @change="handleBillingItemsChange"
        >
          {{ $t('dict.billing_items.layer_decomp') }}
        </a-checkbox>
        <a-checkbox
          v-if="formData.billing_methods.includes(1)"
          v-model="formData.billing_items"
          value="image_cache"
          class="billing-items"
          @change="handleBillingItemsChange"
        >
          {{ $t('dict.billing_items.image_cache') }}
        </a-checkbox>
        <a-checkbox
          v-if="formData.billing_methods.includes(1)"
          v-model="formData.billing_items"
          value="vision"
          class="billing-items"
          @change="handleBillingItemsChange"
        >
          {{ $t('dict.billing_items.vision') }}
        </a-checkbox>
        <a-checkbox
          v-if="formData.billing_methods.includes(1)"
          v-model="formData.billing_items"
          value="video"
          class="billing-items"
          @change="handleBillingItemsChange"
        >
          {{ $t('dict.billing_items.video') }}
        </a-checkbox>
        <a-checkbox
          v-if="formData.billing_methods.includes(1)"
          v-model="formData.billing_items"
          value="video_generation"
          class="billing-items"
          @change="handleBillingItemsChange"
        >
          {{ $t('dict.billing_items.video_generation') }}
        </a-checkbox>
        <a-checkbox
          v-if="formData.billing_methods.includes(1)"
          v-model="formData.billing_items"
          value="video_cache"
          class="billing-items"
          @change="handleBillingItemsChange"
        >
          {{ $t('dict.billing_items.video_cache') }}
        </a-checkbox>
        <a-checkbox
          v-if="formData.billing_methods.includes(1)"
          v-model="formData.billing_items"
          value="search"
          class="billing-items"
          @change="handleBillingItemsChange"
        >
          {{ $t('dict.billing_items.search') }}
        </a-checkbox>
        <a-checkbox
          v-if="formData.billing_methods.includes(2)"
          v-model="formData.billing_items"
          value="once"
          class="billing-items"
          :style="{
            marginTop: formData.billing_methods.includes(1) ? '0' : '8px',
          }"
          @change="handleBillingItemsChange"
        >
          {{ $t('dict.billing_items.once') }}
        </a-checkbox>
      </a-space>
    </a-form-item>

    <a-tabs
      v-model:activeKey="activeKey"
      position="right"
      type="line"
      class="pricing-tabs"
    >
      <!-- 文本 -->
      <a-tab-pane
        v-if="formData.billing_items.includes('text')"
        key="text"
        :title="$t('dict.billing_items.text')"
      >
        <a-form-item
          v-for="(_, index) of formData.text"
          :key="index"
          :field="
            `text[${index}].service_tier` &&
            `text[${index}].mode` &&
            `text[${index}].input_ratio` &&
            `text[${index}].output_ratio` &&
            `text[${index}].reasoning_ratio`
          "
          :label="`${index + 1}. ` + $t('model.label.text')"
          :rules="[
            {
              required: true,
              message: $t('model.error.required.text'),
            },
          ]"
        >
          <a-select
            v-model="formData.text[index].service_tier"
            :placeholder="$t('model.label.service_tier')"
            :options="serviceTierOptions"
            allow-clear
            class="pricing-select--compact pricing-field--spaced"
          />
          <a-select
            v-model="formData.text[index].mode"
            :placeholder="$t('model.placeholder.tiered_mode')"
            :options="modeOptions"
            class="pricing-select--mode pricing-field--spaced"
          />
          <a-input-number
            v-model="formData.text[index].input_ratio"
            :placeholder="$t('model.placeholder.input_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            allow-clear
            class="pricing-input--compact pricing-field--spaced"
          >
            <template #prefix> {{ cs }} </template>
            <template #append> / M </template>
          </a-input-number>
          <a-input-number
            v-model="formData.text[index].output_ratio"
            :placeholder="$t('model.placeholder.output_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            allow-clear
            class="pricing-input--compact pricing-field--spaced"
          >
            <template #prefix> {{ cs }} </template>
            <template #append> / M </template>
          </a-input-number>
          <a-input-number
            v-model="formData.text[index].reasoning_ratio"
            :placeholder="$t('model.placeholder.reasoning_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            allow-clear
            class="pricing-input--compact"
          >
            <template #prefix> {{ cs }} </template>
            <template #append> / M </template>
          </a-input-number>
          <a-button
            type="primary"
            shape="circle"
            class="pricing-action-btn"
            @click="handleTextPricingAdd()"
          >
            <icon-plus />
          </a-button>
          <a-button
            type="secondary"
            shape="circle"
            @click="handleTextPricingDel(index)"
          >
            <icon-minus />
          </a-button>
        </a-form-item>
      </a-tab-pane>

      <!-- 文本缓存 -->
      <a-tab-pane
        v-if="formData.billing_items.includes('text_cache')"
        key="text_cache"
        :title="$t('dict.billing_items.text_cache')"
      >
        <a-form-item
          v-for="(_, index) of formData.text_cache"
          :key="index"
          :field="
            `text_cache[${index}].service_tier` &&
            `text_cache[${index}].mode` &&
            `text_cache[${index}].read_ratio`
          "
          :label="`${index + 1}. ` + $t('model.label.text_cache')"
          :rules="[
            {
              required: true,
              message: $t('model.error.required.text_cache'),
            },
          ]"
        >
          <a-select
            v-model="formData.text_cache[index].service_tier"
            :placeholder="$t('model.label.service_tier')"
            :options="serviceTierOptions"
            allow-clear
            class="pricing-select--compact pricing-field--spaced"
          />
          <a-select
            v-model="formData.text_cache[index].mode"
            :placeholder="$t('model.placeholder.tiered_mode')"
            :options="modeOptions"
            class="pricing-select--mode pricing-field--spaced"
          />
          <a-input-number
            v-model="formData.text_cache[index].read_ratio"
            :placeholder="$t('model.placeholder.tiered_cache_read_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            allow-clear
            class="pricing-field--spaced"
            :class="{
              'pricing-text-cache-read-ratio': !isClaudeProvider && !isCacheTTL,
              'pricing-input--compact': isClaudeProvider,
              'pricing-input--cache-ttl': isCacheTTL,
            }"
          >
            <template #prefix> {{ cs }} </template>
            <template v-if="!isCacheTTL" #append> / M </template>
          </a-input-number>
          <a-input-number
            v-if="!isClaudeProvider"
            v-model="formData.text_cache[index].write_ratio"
            :placeholder="$t('model.placeholder.tiered_cache_write_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            allow-clear
            :class="
              isCacheTTL
                ? 'pricing-input--cache-ttl pricing-field--spaced'
                : 'pricing-text-cache-write-ratio'
            "
          >
            <template #prefix> {{ cs }} </template>
            <template v-if="!isCacheTTL" #append> / M </template>
          </a-input-number>
          <a-input-number
            v-if="isClaudeProvider"
            v-model="formData.text_cache[index].write_5m_ratio"
            :placeholder="$t('model.placeholder.write_5m_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            allow-clear
            class="pricing-input--compact pricing-field--spaced"
          >
            <template #prefix> {{ cs }} </template>
            <template #append> / M </template>
          </a-input-number>
          <a-input-number
            v-if="isClaudeProvider"
            v-model="formData.text_cache[index].write_1h_ratio"
            :placeholder="$t('model.placeholder.write_1h_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            allow-clear
            class="pricing-input--compact"
          >
            <template #prefix> {{ cs }} </template>
            <template #append> / M </template>
          </a-input-number>
          <a-input-number
            v-if="isCacheTTL"
            v-model="formData.text_cache[index].write_30m_ratio"
            :placeholder="$t('model.placeholder.write_30m_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            hide-button
            class="pricing-input--cache-ttl pricing-field--spaced"
          >
            <template #prefix> {{ cs }} </template>
          </a-input-number>
          <a-input-number
            v-if="isCacheTTL"
            v-model="formData.text_cache[index].write_12h_ratio"
            :placeholder="$t('model.placeholder.write_12h_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            hide-button
            class="pricing-input--cache-ttl"
          >
            <template #prefix> {{ cs }} </template>
          </a-input-number>
          <a-button
            type="primary"
            shape="circle"
            class="pricing-action-btn"
            @click="handleTextCachePricingAdd()"
          >
            <icon-plus />
          </a-button>
          <a-button
            type="secondary"
            shape="circle"
            @click="handleTextCachePricingDel(index)"
          >
            <icon-minus />
          </a-button>
        </a-form-item>
      </a-tab-pane>

      <!-- 音频 -->
      <a-tab-pane
        v-if="formData.billing_items.includes('audio')"
        key="audio"
        :title="$t('dict.billing_items.audio')"
      >
        <a-form-item
          field="audio.input_ratio"
          :label="$t('model.label.input_ratio')"
          :rules="[
            {
              required: true,
              message: $t('model.error.required.input_ratio'),
            },
          ]"
        >
          <a-input-number
            v-model="formData.audio.input_ratio"
            :placeholder="$t('model.placeholder.input_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            allow-clear
            class="input"
          >
            <template #prefix> {{ cs }} </template>
            <template #append> / M </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          field="audio.output_ratio"
          :label="$t('model.label.output_ratio')"
          :rules="[
            {
              required: true,
              message: $t('model.error.required.output_ratio'),
            },
          ]"
        >
          <a-input-number
            v-model="formData.audio.output_ratio"
            :placeholder="$t('model.placeholder.output_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            allow-clear
            class="input"
          >
            <template #prefix> {{ cs }} </template>
            <template #append>
              {{ modelType === '5' || modelType === '6' ? '/ min' : '/ M' }}
            </template>
          </a-input-number>
        </a-form-item>
        <template v-if="modelType === '5' || modelType === '6'">
          <a-form-item
            v-if="modelType === '5'"
            field="audio.is_request_characters"
            :label="$t('model.label.audio.is_request_characters')"
            :tooltip="$t('model.tooltip.audio.is_request_characters')"
          >
            <a-switch v-model="formData.audio.is_request_characters" />
          </a-form-item>
          <a-form-item
            v-if="modelType === '5'"
            field="audio.character_rate"
            :label="$t('model.label.audio.character_rate')"
            :tooltip="$t('model.tooltip.audio.character_rate')"
          >
            <a-input-number
              v-model="formData.audio.character_rate"
              placeholder="1"
              :min="0"
              allow-clear
              class="input"
            />
          </a-form-item>
          <a-form-item
            v-if="modelType === '5'"
            field="audio.min_characters"
            :label="$t('model.label.audio.min_characters')"
          >
            <a-input-number
              v-model="formData.audio.min_characters"
              placeholder="0"
              :min="0"
              :precision="0"
              allow-clear
              class="input"
            />
          </a-form-item>
          <a-form-item
            field="audio.min_seconds"
            :label="$t('model.label.audio.min_seconds')"
          >
            <a-input-number
              v-model="formData.audio.min_seconds"
              placeholder="0"
              :min="0"
              allow-clear
              class="input"
            />
          </a-form-item>
          <a-form-item
            field="audio.addons"
            :label="$t('model.label.audio.addons')"
            :tooltip="$t('model.tooltip.audio.addons')"
          >
            <a-space direction="vertical" fill>
              <a-space
                v-for="(addon, index) in formData.audio.addons"
                :key="index"
              >
                <a-input
                  v-model="addon.name"
                  :placeholder="$t('model.placeholder.audio.addon.name')"
                  allow-clear
                />
                <a-input-number
                  v-model="addon.ratio"
                  :placeholder="$t('model.placeholder.audio.addon.ratio')"
                  :min="0"
                  :max="9999999999999"
                  :parser="parsePrice"
                  allow-clear
                >
                  <template #prefix> {{ cs }} </template>
                  <template #append> / min </template>
                </a-input-number>
                <a-input-number
                  v-model="addon.min_seconds"
                  :placeholder="$t('model.placeholder.audio.addon.min_seconds')"
                  :min="0"
                  allow-clear
                />
                <a-button
                  type="secondary"
                  shape="circle"
                  @click="handleAudioAddonDel(index)"
                >
                  <icon-minus />
                </a-button>
              </a-space>
              <a-button
                type="primary"
                shape="circle"
                @click="handleAudioAddonAdd"
              >
                <icon-plus />
              </a-button>
            </a-space>
          </a-form-item>
        </template>
      </a-tab-pane>

      <!-- 音频缓存 -->
      <a-tab-pane
        v-if="formData.billing_items.includes('audio_cache')"
        key="audio_cache"
        :title="$t('dict.billing_items.audio_cache')"
      >
        <a-form-item
          field="audio_cache.read_ratio"
          :label="$t('model.label.read_ratio')"
          :rules="[
            {
              required: true,
              message: $t('model.placeholder.read_ratio'),
            },
          ]"
        >
          <a-input-number
            v-model="formData.audio_cache.read_ratio"
            :placeholder="$t('model.placeholder.read_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            allow-clear
            class="input"
          >
            <template #prefix> {{ cs }} </template>
            <template #append> / M </template>
          </a-input-number>
        </a-form-item>
      </a-tab-pane>

      <!-- 阶梯文本 -->
      <a-tab-pane
        v-if="formData.billing_items.includes('tiered_text')"
        key="tiered_text"
        :title="$t('dict.billing_items.tiered_text')"
      >
        <a-form-item
          v-for="(_, index) of formData.tiered_text"
          :key="index"
          :field="
            `tiered_text[${index}].service_tier` &&
            `tiered_text[${index}].mode` &&
            `tiered_text[${index}].gt` &&
            `tiered_text[${index}].lte` &&
            `tiered_text[${index}].input_ratio` &&
            `tiered_text[${index}].output_ratio` &&
            `tiered_text[${index}].reasoning_ratio`
          "
          :label="`${index + 1}. ` + $t('model.label.text')"
          :rules="[
            {
              required: true,
              message: $t('model.error.required.tiered_text'),
            },
          ]"
        >
          <a-select
            v-model="formData.tiered_text[index].service_tier"
            :placeholder="$t('model.label.service_tier')"
            :options="serviceTierOptions"
            allow-clear
            class="pricing-select--compact pricing-field--spaced"
          />
          <a-select
            v-model="formData.tiered_text[index].mode"
            :placeholder="$t('model.placeholder.tiered_mode')"
            :options="modeOptions"
            class="pricing-select--mode pricing-field--spaced"
          />
          <a-input-number
            v-model="formData.tiered_text[index].gt"
            :placeholder="$t('model.placeholder.tiered_gt')"
            :precision="0"
            :min="0"
            :max="999999"
            :step="1"
            hide-button
            class="pricing-input-number--tiny pricing-field--spaced-sm"
          >
          </a-input-number>
          -
          <a-input-number
            v-model="formData.tiered_text[index].lte"
            :placeholder="$t('model.placeholder.tiered_lte')"
            :precision="0"
            :min="0"
            :max="999999"
            :step="1"
            hide-button
            class="pricing-input-number--small pricing-field--offset-both"
          >
            <template #append> / k </template>
          </a-input-number>
          <a-input-number
            v-model="formData.tiered_text[index].input_ratio"
            :placeholder="$t('model.placeholder.tiered_input_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            hide-button
            class="pricing-select--compact pricing-field--spaced"
          >
            <template #prefix> {{ cs }} </template>
          </a-input-number>
          <a-input-number
            v-model="formData.tiered_text[index].output_ratio"
            :placeholder="$t('model.placeholder.tiered_output_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            hide-button
            class="pricing-select--compact pricing-field--spaced"
          >
            <template #prefix> {{ cs }} </template>
          </a-input-number>
          <a-input-number
            v-model="formData.tiered_text[index].reasoning_ratio"
            :placeholder="$t('model.placeholder.tiered_reasoning_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            hide-button
            class="pricing-input-number--medium"
          >
            <template #prefix> {{ cs }} </template>
            <template #append> / M </template>
          </a-input-number>
          <a-button
            type="primary"
            shape="circle"
            class="pricing-action-btn"
            @click="handleTieredTextPricingAdd('all')"
          >
            <icon-plus />
          </a-button>
          <a-button
            type="secondary"
            shape="circle"
            @click="handleTieredTextPricingDel(index)"
          >
            <icon-minus />
          </a-button>
        </a-form-item>
      </a-tab-pane>

      <!-- 阶梯文本缓存 -->
      <a-tab-pane
        v-if="formData.billing_items.includes('tiered_text_cache')"
        key="tiered_text_cache"
        :title="$t('dict.billing_items.tiered_text_cache')"
      >
        <a-form-item
          v-for="(_, index) of formData.tiered_text_cache"
          :key="index"
          :field="
            `tiered_text_cache[${index}].service_tier` &&
            `tiered_text_cache[${index}].mode` &&
            `tiered_text_cache[${index}].gt` &&
            `tiered_text_cache[${index}].lte` &&
            `tiered_text_cache[${index}].read_ratio`
          "
          :label="`${index + 1}. ` + $t('model.label.text_cache')"
          :rules="[
            {
              required: true,
              message: $t('model.error.required.tiered_text_cache'),
            },
          ]"
        >
          <a-select
            v-model="formData.tiered_text_cache[index].service_tier"
            :placeholder="$t('model.label.service_tier')"
            :options="serviceTierOptions"
            allow-clear
            class="pricing-select--compact pricing-field--spaced"
          />
          <a-select
            v-model="formData.tiered_text_cache[index].mode"
            :placeholder="$t('model.placeholder.tiered_mode')"
            :options="modeOptions"
            class="pricing-select--mode pricing-field--spaced"
          />
          <a-input-number
            v-model="formData.tiered_text_cache[index].gt"
            :placeholder="$t('model.placeholder.tiered_gt')"
            :precision="0"
            :min="0"
            :max="999999"
            :step="1"
            hide-button
            :class="{
              'pricing-input-number--smallish pricing-field--spaced':
                !isClaudeProvider && !isCacheTTL,
              'pricing-input-number--tiny pricing-field--spaced-sm':
                isClaudeProvider || isCacheTTL,
              'pricing-input--cache-ttl-gt': isCacheTTL,
            }"
          >
          </a-input-number>
          -
          <a-input-number
            v-model="formData.tiered_text_cache[index].lte"
            :placeholder="$t('model.placeholder.tiered_lte')"
            :precision="0"
            :min="0"
            :max="999999"
            :step="1"
            hide-button
            :class="{
              'pricing-input-number--medium-lg pricing-field--offset':
                !isClaudeProvider && !isCacheTTL,
              'pricing-input-number--small pricing-field--offset-both':
                isClaudeProvider || isCacheTTL,
              'pricing-input--cache-ttl-lte': isCacheTTL,
            }"
          >
            <template #append> / k </template>
          </a-input-number>
          <a-input-number
            v-if="isClaudeProvider"
            :key="'ttc-read-claude-' + index"
            v-model="formData.tiered_text_cache[index].read_ratio"
            :placeholder="$t('model.placeholder.tiered_cache_read_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            hide-button
            class="pricing-field--spaced pricing-select--compact"
          >
            <template #prefix> {{ cs }} </template>
          </a-input-number>
          <a-input-number
            v-else
            :key="'ttc-read-' + index"
            v-model="formData.tiered_text_cache[index].read_ratio"
            :placeholder="$t('model.placeholder.tiered_cache_read_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            hide-button
            class="pricing-field--spaced"
            :class="
              isCacheTTL
                ? 'pricing-input--cache-ttl-tiered'
                : 'pricing-input-number--cache'
            "
          >
            <template #prefix> {{ cs }} </template>
            <template v-if="!isCacheTTL" #append> / M </template>
          </a-input-number>
          <a-input-number
            v-if="!isClaudeProvider"
            :key="'ttc-write-' + index"
            v-model="formData.tiered_text_cache[index].write_ratio"
            :placeholder="$t('model.placeholder.tiered_cache_write_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            hide-button
            :class="
              isCacheTTL
                ? 'pricing-input--cache-ttl-tiered pricing-field--spaced'
                : 'pricing-input-number--cache'
            "
          >
            <template #prefix> {{ cs }} </template>
            <template v-if="!isCacheTTL" #append> / M </template>
          </a-input-number>
          <a-input-number
            v-if="isClaudeProvider"
            :key="'ttc-write-5m-' + index"
            v-model="formData.tiered_text_cache[index].write_5m_ratio"
            :placeholder="$t('model.placeholder.write_5m_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            hide-button
            class="pricing-select--compact pricing-field--spaced"
          >
            <template #prefix> {{ cs }} </template>
          </a-input-number>
          <a-input-number
            v-if="isClaudeProvider"
            :key="'ttc-write-1h-' + index"
            v-model="formData.tiered_text_cache[index].write_1h_ratio"
            :placeholder="$t('model.placeholder.write_1h_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            hide-button
            class="pricing-input-number--medium"
          >
            <template #prefix> {{ cs }} </template>
            <template #append> / M </template>
          </a-input-number>
          <a-input-number
            v-if="isCacheTTL"
            :key="'ttc-write-30m-' + index"
            v-model="formData.tiered_text_cache[index].write_30m_ratio"
            :placeholder="$t('model.placeholder.write_30m_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            hide-button
            class="pricing-input--cache-ttl-tiered pricing-field--spaced"
          >
            <template #prefix> {{ cs }} </template>
          </a-input-number>
          <a-input-number
            v-if="isCacheTTL"
            :key="'ttc-write-12h-' + index"
            v-model="formData.tiered_text_cache[index].write_12h_ratio"
            :placeholder="$t('model.placeholder.write_12h_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            hide-button
            class="pricing-input--cache-ttl-tiered"
          >
            <template #prefix> {{ cs }} </template>
          </a-input-number>
          <a-button
            type="primary"
            shape="circle"
            class="pricing-action-btn"
            @click="handleTieredTextCachePricingAdd('all')"
          >
            <icon-plus />
          </a-button>
          <a-button
            type="secondary"
            shape="circle"
            @click="handleTieredTextCachePricingDel(index)"
          >
            <icon-minus />
          </a-button>
        </a-form-item>
      </a-tab-pane>

      <!-- 图像 -->
      <a-tab-pane
        v-if="formData.billing_items.includes('image')"
        key="image"
        :title="$t('dict.billing_items.image')"
      >
        <a-form-item
          field="image.input_ratio"
          :label="$t('model.label.input_ratio')"
          :rules="[
            {
              required: true,
              message: $t('model.error.required.input_ratio'),
            },
          ]"
        >
          <a-input-number
            v-model="formData.image.input_ratio"
            :placeholder="$t('model.placeholder.input_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            allow-clear
            class="input"
          >
            <template #prefix> {{ cs }} </template>
            <template #append> / M </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          field="image.output_ratio"
          :label="$t('model.label.output_ratio')"
          :rules="[
            {
              required: true,
              message: $t('model.error.required.output_ratio'),
            },
          ]"
        >
          <a-input-number
            v-model="formData.image.output_ratio"
            :placeholder="$t('model.placeholder.output_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            allow-clear
            class="input"
          >
            <template #prefix> {{ cs }} </template>
            <template #append> / M </template>
          </a-input-number>
        </a-form-item>
      </a-tab-pane>

      <!-- 图像生成 -->
      <a-tab-pane
        v-if="formData.billing_items.includes('image_generation')"
        key="image_generation"
        :title="$t('dict.billing_items.image_generation')"
      >
        <a-form-item
          v-for="(_, index) of formData.image_generation.length"
          :key="index"
          :field="
            `image_generation[${index}].quality` &&
            `image_generation[${index}].once_ratio`
          "
          :label="`${index + 1}. ` + $t('model.label.image_generation')"
          :rules="[
            {
              required: true,
              message: $t('model.error.required.image_generation'),
            },
          ]"
        >
          <a-select
            v-model="formData.image_generation[index].mode"
            :options="imageGenerationModeOptions"
            class="pricing-select--image-mode pricing-field--spaced"
          />
          <a-input
            v-model="formData.image_generation[index].quality"
            :placeholder="$t('model.placeholder.image_generation.quality')"
            class="pricing-input--image-quality pricing-field--spaced"
          />
          <template v-if="isImageGenerationPixelMode(index)">
            <a-input
              v-model="formData.image_generation[index].pixel_gte"
              :placeholder="$t('model.placeholder.image_generation.pixel_gte')"
              class="pricing-input--image-quality pricing-field--spaced"
            />
            ~
            <a-input
              v-model="formData.image_generation[index].pixel_lte"
              :placeholder="$t('model.placeholder.image_generation.pixel_lte')"
              class="pricing-input--image-size pricing-field--offset"
            />
          </template>
          <template v-else>
            <a-input-number
              v-model="formData.image_generation[index].width"
              :placeholder="$t('model.placeholder.image_generation.width')"
              :precision="0"
              :min="1"
              :max="999999"
              :step="1"
              class="pricing-input--image-quality pricing-field--spaced"
            />
            ×
            <a-input-number
              v-model="formData.image_generation[index].height"
              :placeholder="$t('model.placeholder.image_generation.height')"
              :precision="0"
              :min="1"
              :max="999999"
              :step="1"
              class="pricing-input--image-size pricing-field--offset"
            />
          </template>
          <a-input-number
            v-model="formData.image_generation[index].once_ratio"
            :placeholder="$t('model.placeholder.image_generation.once_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            allow-clear
            class="pricing-input--compact pricing-field--spaced"
          >
            <template #prefix> {{ cs }} </template>
            <template #append> / {{ $t('unit.piece') }} </template>
          </a-input-number>
          <a-radio
            v-model="formData.image_generation[index].is_default"
            value="1"
            class="pricing-radio--default"
            @change="handleImageGenerationPricingIsDefaultChange(index)"
          >
            {{ $t('common.default') }}
          </a-radio>
          <a-button
            type="primary"
            shape="circle"
            class="pricing-action-btn--compact"
            @click="handleImageGenerationPricingAdd()"
          >
            <icon-plus />
          </a-button>
          <a-button
            type="secondary"
            shape="circle"
            @click="handleImageGenerationPricingDel(index)"
          >
            <icon-minus />
          </a-button>
        </a-form-item>
      </a-tab-pane>

      <!-- 图层拆分 -->
      <a-tab-pane
        v-if="formData.billing_items.includes('layer_decomp')"
        key="layer_decomp"
        :title="$t('dict.billing_items.layer_decomp')"
      >
        <a-form-item
          v-for="(_, index) of formData.layer_decomp.length"
          :key="index"
          :field="
            `layer_decomp[${index}].quality` &&
            `layer_decomp[${index}].once_ratio`
          "
          :label="`${index + 1}. ` + $t('model.label.layer_decomp')"
          :rules="[
            {
              required: true,
              message: $t('model.error.required.layer_decomp'),
            },
          ]"
        >
          <a-select
            v-model="formData.layer_decomp[index].mode"
            :options="imageGenerationModeOptions"
            class="pricing-select--image-mode pricing-field--spaced"
          />
          <a-input
            v-model="formData.layer_decomp[index].quality"
            :placeholder="$t('model.placeholder.image_generation.quality')"
            class="pricing-input--image-quality pricing-field--spaced"
          />
          <template v-if="isLayerDecompPixelMode(index)">
            <a-input
              v-model="formData.layer_decomp[index].pixel_gte"
              :placeholder="$t('model.placeholder.image_generation.pixel_gte')"
              class="pricing-input--image-quality pricing-field--spaced"
            />
            ~
            <a-input
              v-model="formData.layer_decomp[index].pixel_lte"
              :placeholder="$t('model.placeholder.image_generation.pixel_lte')"
              class="pricing-input--image-size pricing-field--offset"
            />
          </template>
          <template v-else>
            <a-input-number
              v-model="formData.layer_decomp[index].width"
              :placeholder="$t('model.placeholder.image_generation.width')"
              :precision="0"
              :min="1"
              :max="999999"
              :step="1"
              class="pricing-input--image-quality pricing-field--spaced"
            />
            ×
            <a-input-number
              v-model="formData.layer_decomp[index].height"
              :placeholder="$t('model.placeholder.image_generation.height')"
              :precision="0"
              :min="1"
              :max="999999"
              :step="1"
              class="pricing-input--image-size pricing-field--offset"
            />
          </template>
          <a-input-number
            v-model="formData.layer_decomp[index].once_ratio"
            :placeholder="$t('model.placeholder.image_generation.once_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            allow-clear
            class="pricing-input--compact pricing-field--spaced"
          >
            <template #prefix> {{ cs }} </template>
            <template #append> / {{ $t('unit.piece') }} </template>
          </a-input-number>
          <a-radio
            v-model="formData.layer_decomp[index].is_default"
            value="1"
            class="pricing-radio--default"
            @change="handleLayerDecompPricingIsDefaultChange(index)"
          >
            {{ $t('common.default') }}
          </a-radio>
          <a-button
            type="primary"
            shape="circle"
            class="pricing-action-btn--compact"
            @click="handleLayerDecompPricingAdd()"
          >
            <icon-plus />
          </a-button>
          <a-button
            type="secondary"
            shape="circle"
            @click="handleLayerDecompPricingDel(index)"
          >
            <icon-minus />
          </a-button>
        </a-form-item>
      </a-tab-pane>

      <!-- 图像缓存 -->
      <a-tab-pane
        v-if="formData.billing_items.includes('image_cache')"
        key="image_cache"
        :title="$t('dict.billing_items.image_cache')"
      >
        <a-form-item
          field="image_cache.read_ratio"
          :label="$t('model.label.read_ratio')"
          :rules="[
            {
              required: true,
              message: $t('model.placeholder.read_ratio'),
            },
          ]"
        >
          <a-input-number
            v-model="formData.image_cache.read_ratio"
            :placeholder="$t('model.placeholder.read_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            allow-clear
            class="input"
          >
            <template #prefix> {{ cs }} </template>
            <template #append> / M </template>
          </a-input-number>
        </a-form-item>
      </a-tab-pane>

      <!-- 识图 -->
      <a-tab-pane
        v-if="formData.billing_items.includes('vision')"
        key="vision"
        :title="$t('dict.billing_items.vision')"
      >
        <a-form-item
          v-for="(_, index) of formData.vision"
          :key="index"
          :field="`vision[${index}].mode` && `vision[${index}].once_ratio`"
          :label="`${index + 1}. ` + $t('model.label.vision')"
          :rules="[
            {
              required: true,
              message: $t('model.error.required.vision'),
            },
          ]"
        >
          <a-input
            v-model="formData.vision[index].mode"
            :placeholder="$t('model.placeholder.vision.mode')"
            class="pricing-input--vision-mode pricing-field--spaced"
          />
          <a-input-number
            v-model="formData.vision[index].once_ratio"
            :placeholder="$t('model.placeholder.vision.once_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            allow-clear
            class="pricing-input--vision-price pricing-field--spaced"
          >
            <template #prefix> {{ cs }} </template>
            <template #append> / {{ $t('unit.piece') }} </template>
          </a-input-number>
          <a-radio
            v-model="formData.vision[index].is_default"
            value="1"
            class="pricing-radio--default"
            @change="handleVisionPricingIsDefaultChange(index)"
          >
            {{ $t('common.default') }}
          </a-radio>
          <a-button
            type="primary"
            shape="circle"
            class="pricing-action-btn--compact"
            @click="handleVisionPricingAdd('')"
          >
            <icon-plus />
          </a-button>
          <a-button
            type="secondary"
            shape="circle"
            @click="handleVisionPricingDel(index)"
          >
            <icon-minus />
          </a-button>
        </a-form-item>
      </a-tab-pane>

      <!-- 视频 -->
      <a-tab-pane
        v-if="formData.billing_items.includes('video')"
        key="video"
        :title="$t('dict.billing_items.video')"
      >
        <a-form-item
          field="video.input_ratio"
          :label="$t('model.label.input_ratio')"
          :rules="[
            {
              required: true,
              message: $t('model.error.required.input_ratio'),
            },
          ]"
        >
          <a-input-number
            v-model="formData.video.input_ratio"
            :placeholder="$t('model.placeholder.input_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            allow-clear
            class="input"
          >
            <template #prefix> {{ cs }} </template>
            <template #append> / M </template>
          </a-input-number>
        </a-form-item>
        <a-form-item
          field="video.output_ratio"
          :label="$t('model.label.output_ratio')"
          :rules="[
            {
              required: true,
              message: $t('model.error.required.output_ratio'),
            },
          ]"
        >
          <a-input-number
            v-model="formData.video.output_ratio"
            :placeholder="$t('model.placeholder.output_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            allow-clear
            class="input"
          >
            <template #prefix> {{ cs }} </template>
            <template #append> / M </template>
          </a-input-number>
        </a-form-item>
      </a-tab-pane>

      <!-- 视频生成 -->
      <a-tab-pane
        v-if="formData.billing_items.includes('video_generation')"
        key="video_generation"
        :title="$t('dict.billing_items.video_generation')"
      >
        <a-form-item
          v-for="(_, index) of formData.video_generation.length"
          :key="index"
          :field="
            `video_generation[${index}].mode` &&
            `video_generation[${index}].width` &&
            `video_generation[${index}].height` &&
            `video_generation[${index}].once_ratio`
          "
          :label="`${index + 1}. ` + $t('model.label.video_generation')"
          class="pricing-form-item--video"
          :rules="[
            {
              required: true,
              message: $t('model.error.required.video_generation'),
            },
          ]"
        >
          <a-select
            v-model="formData.video_generation[index].mode"
            :placeholder="$t('model.label.video_generation.mode')"
            :options="videoModeOptions"
            class="pricing-select--video-mode pricing-field--spaced"
          />
          <template v-if="isVideoResolutionMode(index)">
            <a-input
              v-model="formData.video_generation[index].resolution"
              :placeholder="$t('model.placeholder.video_generation.resolution')"
              class="pricing-input--video-resolution pricing-field--spaced"
            />
          </template>
          <template v-else>
            <a-input-number
              v-model="formData.video_generation[index].width"
              :placeholder="$t('model.placeholder.video_generation.width')"
              :precision="0"
              :min="1"
              :max="999999"
              :step="1"
              class="pricing-input--video-size pricing-field--spaced"
            />
            ×
            <a-input-number
              v-model="formData.video_generation[index].height"
              :placeholder="$t('model.placeholder.video_generation.height')"
              :precision="0"
              :min="1"
              :max="999999"
              :step="1"
              class="pricing-input--video-size pricing-field--offset"
            />
          </template>
          <a-input-number
            v-model="formData.video_generation[index].once_ratio"
            :placeholder="$t('model.placeholder.video_generation.once_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            allow-clear
            class="pricing-input--video-price pricing-field--spaced"
          >
            <template #prefix> {{ cs }} </template>
            <template
              v-if="
                provider &&
                (provider.code === 'VolcEngine' || provider.name === '火山引擎')
              "
              #append
            >
              / M
            </template>
            <template v-else #append> {{ $t('unit.second') }} </template>
          </a-input-number>
          <a-radio
            v-model="formData.video_generation[index].is_default"
            value="1"
            class="pricing-radio--default"
            @change="handleVideoPricingIsDefaultChange(index)"
          >
            {{ $t('common.default') }}
          </a-radio>
          <a-button
            type="primary"
            shape="circle"
            class="pricing-action-btn--compact"
            @click="handleVideoPricingAdd()"
          >
            <icon-plus />
          </a-button>
          <a-button
            type="secondary"
            shape="circle"
            @click="handleVideoPricingDel(index)"
          >
            <icon-minus />
          </a-button>
          <a-button type="text" @click="toggleVideoConditions(index)">
            {{ $t('model.label.video_generation.conditions') }}
          </a-button>
          <div
            v-if="isVideoConditionsVisible(index)"
            class="pricing-video-conditions"
          >
            <a-select
              v-if="isVideoResolutionMode(index)"
              v-model="formData.video_generation[index].video_input"
              :placeholder="$t('model.label.video_generation.video_input')"
              :options="videoInputOptions"
              allow-clear
              class="pricing-select--video-condition"
            />
            <a-select
              v-model="formData.video_generation[index].dynamic_range"
              :placeholder="$t('model.label.video_generation.dynamic_range')"
              :options="videoDynamicRangeOptions"
              allow-clear
              class="pricing-select--video-condition"
            />
            <a-select
              v-model="formData.video_generation[index].audio"
              :placeholder="$t('model.label.video_generation.audio')"
              :options="videoAudioOptions"
              allow-clear
              class="pricing-select--video-condition"
            />
            <a-input
              v-model="formData.video_generation[index].served_model"
              :placeholder="$t('model.label.video_generation.served_model')"
              allow-clear
              class="pricing-input--video-served-model"
            />
            <template v-if="!isVolcEngineProvider">
              <a-input-number
                v-model="formData.video_generation[index].input_ratio"
                :placeholder="$t('model.label.video_generation.input_ratio')"
                :min="0"
                :max="9999999999999"
                :parser="parsePrice"
                allow-clear
                class="pricing-input--video-input-price"
              >
                <template #prefix> {{ cs }} </template>
                <template #append> {{ $t('unit.second') }} </template>
              </a-input-number>
              <a-checkbox
                v-model="formData.video_generation[index].is_exact_seconds"
              >
                {{ $t('model.label.video_generation.is_exact_seconds') }}
              </a-checkbox>
              <a-checkbox
                v-model="formData.video_generation[index].is_input_min_output"
              >
                {{ $t('model.label.video_generation.is_input_min_output') }}
              </a-checkbox>
            </template>
          </div>
        </a-form-item>
      </a-tab-pane>

      <!-- 视频缓存 -->
      <a-tab-pane
        v-if="formData.billing_items.includes('video_cache')"
        key="video_cache"
        :title="$t('dict.billing_items.video_cache')"
      >
        <a-form-item
          field="video_cache.read_ratio"
          :label="$t('model.label.read_ratio')"
          :rules="[
            {
              required: true,
              message: $t('model.placeholder.read_ratio'),
            },
          ]"
        >
          <a-input-number
            v-model="formData.video_cache.read_ratio"
            :placeholder="$t('model.placeholder.read_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            allow-clear
            class="input"
          >
            <template #prefix> {{ cs }} </template>
            <template #append> / M </template>
          </a-input-number>
        </a-form-item>
      </a-tab-pane>

      <!-- 搜索 -->
      <a-tab-pane
        v-if="formData.billing_items.includes('search')"
        key="search"
        :title="$t('dict.billing_items.search')"
      >
        <a-form-item
          v-for="(_, index) of formData.search"
          :key="index"
          :field="
            `search[${index}].context_size` && `search[${index}].once_ratio`
          "
          :label="`${index + 1}. ` + $t('model.label.search')"
          :rules="[
            {
              required: true,
              message: $t('model.error.required.search'),
            },
          ]"
        >
          <a-input
            v-model="formData.search[index].context_size"
            :placeholder="$t('model.placeholder.search.context_size')"
            class="pricing-input--vision-mode pricing-field--spaced"
          />
          <a-input-number
            v-model="formData.search[index].once_ratio"
            :placeholder="$t('model.placeholder.search.once_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            allow-clear
            class="pricing-input--vision-price pricing-field--spaced"
          >
            <template #prefix> {{ cs }} </template>
            <template #append> / {{ $t('unit.once') }} </template>
          </a-input-number>
          <a-radio
            v-model="formData.search[index].is_default"
            value="1"
            class="pricing-radio--default"
            @change="handleSearchPricingIsDefaultChange(index)"
          >
            {{ $t('common.default') }}
          </a-radio>
          <a-button
            type="primary"
            shape="circle"
            class="pricing-action-btn--compact"
            @click="handleSearchPricingAdd()"
          >
            <icon-plus />
          </a-button>
          <a-button
            type="secondary"
            shape="circle"
            @click="handleSearchPricingDel(index)"
          >
            <icon-minus />
          </a-button>
        </a-form-item>
      </a-tab-pane>

      <!-- 一次 -->
      <a-tab-pane
        v-if="formData.billing_items.includes('once')"
        key="once"
        :title="$t('dict.billing_items.once')"
      >
        <a-form-item
          field="once.once_ratio"
          :label="$t('model.label.once_ratio')"
          :rules="[
            {
              required: true,
              message: $t('model.placeholder.once_ratio'),
            },
          ]"
        >
          <a-input-number
            v-model="formData.once.once_ratio"
            :placeholder="$t('model.placeholder.once_ratio')"
            :min="0"
            :max="9999999999999"
            :parser="parsePrice"
            allow-clear
            class="input"
          >
            <template #prefix> {{ cs }} </template>
            <template #append> / {{ $t('unit.once') }} </template>
          </a-input-number>
        </a-form-item>
      </a-tab-pane>
    </a-tabs>
  </a-form>
</template>

<script lang="ts" setup>
  import { computed, ref, watch } from 'vue';
  import { useI18n } from 'vue-i18n';
  import { FormInstance } from '@arco-design/web-vue';
  import { useAppStore } from '@/store';
  import { parsePrice } from '@/utils/common';
  import { ProviderList, queryProviderList } from '@/api/provider';
  import { hasCacheTTLPrice, isCacheTTLProvider } from '@/utils/cache-ttl';
  import {
    Pricing,
    TextPricing,
    CachePricing,
    ImageGenerationPricing,
    LayerDecompPricing,
    VisionPricing,
    VideoGenerationPricing,
    SearchPricing,
  } from '@/api/common';

  const { t } = useI18n();
  const appStore = useAppStore();

  const props = defineProps<{
    modelValue: Pricing;
    modelType: string;
    providerId: string;
  }>();

  const formRef = ref<FormInstance>();
  const formData = ref(props.modelValue);

  const cs = computed(
    () => props.modelValue?.currency_symbol || appStore.getCurrencySymbol
  );

  const isClaudeProvider = computed(() => {
    if (!provider.value) return false;
    const code = (provider.value.code || '').toLowerCase();
    const name = (provider.value.name || '').toLowerCase();
    return (
      code.includes('claude') ||
      code.includes('anthropic') ||
      name.includes('claude') ||
      name.includes('anthropic')
    );
  });

  // 切换提供商后仍显示已配置的分档价格, 避免看不到却在计费
  const isCacheTTL = computed(
    () =>
      !isClaudeProvider.value &&
      (isCacheTTLProvider(provider.value?.code, provider.value?.name) ||
        hasCacheTTLPrice(formData.value.text_cache) ||
        hasCacheTTLPrice(formData.value.tiered_text_cache))
  );

  const migrateCacheWriteRatio = () => {
    if (!isClaudeProvider.value) return;
    formData.value.text_cache?.forEach((item) => {
      if (!item.write_5m_ratio && !item.write_1h_ratio && item.write_ratio) {
        item.write_5m_ratio = item.write_ratio;
        item.write_ratio = null;
      }
    });
    formData.value.tiered_text_cache?.forEach((item) => {
      if (!item.write_5m_ratio && !item.write_1h_ratio && item.write_ratio) {
        item.write_5m_ratio = item.write_ratio;
        item.write_ratio = null;
      }
    });
  };

  const providerMap = new Map();
  const provider = ref<ProviderList>();

  const getProviderList = async () => {
    try {
      const { data } = await queryProviderList();
      for (let i = 0; i < data.items.length; i += 1) {
        providerMap.set(data.items[i].id, data.items[i]);
      }
      // provider list may resolve after the model detail has populated the
      // watch; sync provider.value here so isClaudeProvider isn't left false.
      if (props.providerId) {
        provider.value = providerMap.get(props.providerId);
        migrateCacheWriteRatio();
      }
    } catch (err) {
      // you can report use errorHandler or other
    }
  };
  getProviderList();

  const billingItems = [
    {
      label: t('dict.billing_items.text'),
      value: 'text',
    },
    {
      label: t('dict.billing_items.text_cache'),
      value: 'text_cache',
    },
    {
      label: t('dict.billing_items.audio'),
      value: 'audio',
    },
    {
      label: t('dict.billing_items.audio_cache'),
      value: 'audio_cache',
    },
    {
      label: t('dict.billing_items.tiered_text'),
      value: 'tiered_text',
    },
    {
      label: t('dict.billing_items.tiered_text_cache'),
      value: 'tiered_text_cache',
    },
    {
      label: t('dict.billing_items.image'),
      value: 'image',
    },
    {
      label: t('dict.billing_items.image_generation'),
      value: 'image_generation',
    },
    {
      label: t('dict.billing_items.layer_decomp'),
      value: 'layer_decomp',
    },
    {
      label: t('dict.billing_items.image_cache'),
      value: 'image_cache',
    },
    {
      label: t('dict.billing_items.vision'),
      value: 'vision',
    },
    {
      label: t('dict.billing_items.video'),
      value: 'video',
    },
    {
      label: t('dict.billing_items.video_generation'),
      value: 'video_generation',
    },
    {
      label: t('dict.billing_items.video_cache'),
      value: 'video_cache',
    },
    {
      label: t('dict.billing_items.search'),
      value: 'search',
    },
    {
      label: t('dict.billing_items.once'),
      value: 'once',
    },
  ];

  const serviceTierOptions = [
    {
      label: t('model.dict.service_tier.all'),
      value: 'all',
    },
    {
      label: t('model.dict.service_tier.default'),
      value: 'default',
    },
    {
      label: t('model.dict.service_tier.priority'),
      value: 'priority',
    },
    {
      label: t('model.dict.service_tier.flex'),
      value: 'flex',
    },
    {
      label: t('model.dict.service_tier.fast'),
      value: 'fast',
    },
  ];

  const modeOptions = [
    {
      label: t('model.dict.mode.all'),
      value: 'all',
    },
    {
      label: t('model.dict.mode.thinking'),
      value: 'thinking',
    },
    {
      label: t('model.dict.mode.non_thinking'),
      value: 'non_thinking',
    },
  ];

  const imageGenerationModeOptions = [
    {
      label: t('model.dict.image_generation_mode.size'),
      value: 'size',
    },
    {
      label: t('model.dict.image_generation_mode.pixel'),
      value: 'pixel',
    },
  ];

  const isImageGenerationPixelMode = (index: number) =>
    formData.value.image_generation[index]?.mode === 'pixel';

  const isLayerDecompPixelMode = (index: number) =>
    formData.value.layer_decomp[index]?.mode === 'pixel';

  const videoModeOptions = [
    {
      label: t('model.dict.mode.all'),
      value: 'all',
    },
    {
      label: t('model.dict.mode.no_video_input'),
      value: 'no_video_input',
    },
    {
      label: t('model.dict.mode.has_video_input'),
      value: 'has_video_input',
    },
    {
      label: t('model.dict.mode.resolution'),
      value: 'resolution',
    },
  ];

  const isVideoResolutionMode = (index: number) =>
    formData.value.video_generation[index]?.mode === 'resolution';

  // 细分条件: 为空表示不限
  const videoInputOptions = [
    {
      label: t('model.dict.mode.no_video_input'),
      value: 'no_video_input',
    },
    {
      label: t('model.dict.mode.has_video_input'),
      value: 'has_video_input',
    },
  ];

  const videoDynamicRangeOptions = [
    { label: 'SDR', value: 'sdr' },
    { label: 'HDR', value: 'hdr' },
  ];

  const videoAudioOptions = [
    { label: t('model.dict.video_audio.on'), value: 'on' },
    { label: t('model.dict.video_audio.off'), value: 'off' },
  ];

  const isVolcEngineProvider = computed(
    () =>
      provider.value?.code === 'VolcEngine' ||
      provider.value?.name === '火山引擎'
  );

  const videoConditionsVisible = ref(
    new WeakMap<VideoGenerationPricing, boolean>()
  );

  const isVideoConditionsVisible = (index: number) => {
    const p = formData.value.video_generation[index];
    if (!p) {
      return false;
    }
    return (
      videoConditionsVisible.value.get(p) ??
      !!(
        p.video_input ||
        p.dynamic_range ||
        p.audio ||
        p.served_model ||
        p.input_ratio ||
        p.is_exact_seconds ||
        p.is_input_min_output
      )
    );
  };

  const toggleVideoConditions = (index: number) => {
    videoConditionsVisible.value.set(
      formData.value.video_generation[index],
      !isVideoConditionsVisible(index)
    );
  };

  const activeKey = ref();
  const lastLength = ref(0);

  watch(
    () => props.modelValue,
    (val) => {
      formData.value = val;
      if (formData.value?.image_generation) {
        formData.value.image_generation.forEach((item) => {
          if (!item.mode) {
            item.mode = 'size';
          }
        });
      }
      if (formData.value?.layer_decomp) {
        formData.value.layer_decomp.forEach((item) => {
          if (!item.mode) {
            item.mode = 'size';
          }
        });
      }
      if (props.providerId && providerMap.size > 0) {
        provider.value = providerMap.get(props.providerId);
      }
      if (!activeKey.value) {
        lastLength.value = formData.value.billing_items.length;
        for (let i = 0; i < billingItems.length; i += 1) {
          if (formData.value.billing_items.includes(billingItems[i].value)) {
            activeKey.value = billingItems[i].value;
            break;
          }
        }
      }
      migrateCacheWriteRatio();
    },
    { deep: true, immediate: true }
  );

  const validate = async () => {
    return formRef.value?.validate();
  };

  defineExpose({ validate });

  const handleAudioAddonAdd = () => {
    if (!formData.value.audio.addons) {
      formData.value.audio.addons = [];
    }
    formData.value.audio.addons.push({ name: '', ratio: undefined });
  };

  const handleAudioAddonDel = (index: number) => {
    formData.value.audio.addons?.splice(index, 1);
  };

  const handleTextPricingAdd = (s?: string) => {
    const textPricing: TextPricing = {
      service_tier: s,
      mode: 'all',
      input_ratio: ref(),
      output_ratio: ref(),
      reasoning_ratio: ref(),
    };
    formData.value.text.push(textPricing);
  };

  const handleTextPricingDel = (index: number) => {
    if (formData.value.text.length > 1) {
      formData.value.text.splice(index, 1);
    }
  };

  const initTextPricing = () => {
    handleTextPricingAdd();
  };

  const handleTextCachePricingAdd = (s?: string) => {
    const cachePricing: CachePricing = {
      service_tier: s,
      mode: 'all',
      read_ratio: ref(),
    };
    formData.value.text_cache.push(cachePricing);
  };

  const handleTextCachePricingDel = (index: number) => {
    if (formData.value.text_cache.length > 1) {
      formData.value.text_cache.splice(index, 1);
    }
  };

  const initTextCachePricing = () => {
    handleTextCachePricingAdd();
  };

  const handleTieredTextPricingAdd = (m?: string, g?: number, l?: number) => {
    const textPricing: TextPricing = {
      mode: m,
      gt: g,
      lte: l,
      input_ratio: ref(),
      output_ratio: ref(),
      reasoning_ratio: ref(),
    };
    formData.value.tiered_text.push(textPricing);
  };

  const handleTieredTextPricingDel = (index: number) => {
    if (formData.value.tiered_text.length > 1) {
      formData.value.tiered_text.splice(index, 1);
    }
  };

  const initTieredTextPricing = () => {
    const gt = [0, 0, 128, 200, 256];
    const lte = [128, 200, 256, 1024, 1024];
    for (let i = 0; i < gt.length; i += 1) {
      handleTieredTextPricingAdd('all', gt[i], lte[i]);
    }
  };

  const handleTieredTextCachePricingAdd = (
    m?: string,
    g?: number,
    l?: number
  ) => {
    const cachePricing: CachePricing = {
      mode: m,
      gt: g,
      lte: l,
      read_ratio: ref(),
      write_ratio: ref(),
    };
    formData.value.tiered_text_cache.push(cachePricing);
  };

  const handleTieredTextCachePricingDel = (index: number) => {
    if (formData.value.tiered_text_cache.length > 1) {
      formData.value.tiered_text_cache.splice(index, 1);
    }
  };

  const initTieredTextCachePricing = () => {
    const gt = [0, 0, 128, 200, 256];
    const lte = [128, 200, 256, 1024, 1024];
    for (let i = 0; i < gt.length; i += 1) {
      handleTieredTextCachePricingAdd('all', gt[i], lte[i]);
    }
  };

  const handleImageGenerationPricingAdd = (
    q?: string,
    w?: number,
    h?: number
  ) => {
    const imageGenerationPricing: ImageGenerationPricing = {
      mode: 'size',
      quality: q,
      width: w,
      height: h,
      pixel_gte: '',
      pixel_lte: '',
      once_ratio: ref(),
      is_default: formData.value.image_generation.length === 0 ? '1' : '',
    };
    formData.value.image_generation.push(imageGenerationPricing);
  };

  const handleImageGenerationPricingDel = (index: number) => {
    if (formData.value.image_generation.length > 1) {
      if (formData.value.image_generation[index].is_default === '1') {
        formData.value.image_generation[index === 0 ? 1 : 0].is_default = '1';
      }
      formData.value.image_generation.splice(index, 1);
    }
  };

  const handleImageGenerationPricingIsDefaultChange = (index: number) => {
    for (let i = 0; i < formData.value.image_generation.length; i += 1) {
      if (i === index) {
        formData.value.image_generation[i].is_default = '1';
      } else {
        formData.value.image_generation[i].is_default = '';
      }
    }
  };

  const initImageGenerationPricing = () => {
    const qualities = [
      'high',
      'high',
      'high',
      'medium',
      'medium',
      'medium',
      'low',
      'low',
      'low',
    ];
    const widths = [1024, 1024, 1536, 1024, 1024, 1536, 1024, 1024, 1536];
    const heights = [1024, 1536, 1024, 1024, 1536, 1024, 1024, 1536, 1024];

    const googleQualities = [
      '1K',
      '1K',
      '1K',
      '1K',
      '1K',
      '1K',
      '1K',
      '1K',
      '1K',
      '1K',
      '1K',
      '1K',
      '1K',
      '1K',
      '2K',
      '2K',
      '2K',
      '2K',
      '2K',
      '2K',
      '2K',
      '2K',
      '2K',
      '2K',
      '2K',
      '2K',
      '2K',
      '2K',
      '4K',
      '4K',
      '4K',
      '4K',
      '4K',
      '4K',
      '4K',
      '4K',
      '4K',
      '4K',
      '4K',
      '4K',
      '4K',
      '4K',
      '8K',
      '8K',
      '8K',
      '8K',
      '8K',
      '8K',
      '8K',
      '8K',
      '8K',
      '8K',
      '8K',
      '8K',
      '8K',
      '8K',
    ];
    const googleWidths = [
      1024, 512, 352, 832, 1248, 864, 2048, 1152, 895, 1120, 2816, 756, 1344,
      1493, 2048, 1024, 704, 1664, 2496, 1752, 4096, 2336, 1817, 2272, 5632,
      1530, 2720, 3061, 4096, 2048, 1408, 3328, 4992, 3504, 8192, 4672, 3634,
      4544, 11264, 3060, 5440, 6122, 8192, 4096, 2816, 6656, 9984, 7008, 16384,
      9344, 7268, 9088, 22528, 6120, 10880, 12244,
    ];
    const googleHeights = [
      1024, 2048, 2816, 1248, 832, 1152, 512, 864, 1120, 895, 352, 1344, 756,
      640, 2048, 4096, 5632, 2496, 1664, 2336, 1024, 1752, 2272, 1817, 704,
      2720, 1530, 1312, 4096, 8192, 11264, 4992, 3328, 4672, 2048, 3504, 4544,
      3634, 1408, 5440, 3060, 2624, 8192, 16384, 22528, 9984, 6656, 9344, 4096,
      7008, 9088, 7268, 2816, 10880, 6120, 5248,
    ];

    if (
      provider.value &&
      (provider.value.code === 'Google' ||
        provider.value.name === 'Google' ||
        provider.value.code === 'GCPGemini')
    ) {
      for (let i = 0; i < googleQualities.length; i += 1) {
        handleImageGenerationPricingAdd(
          googleQualities[i],
          googleWidths[i],
          googleHeights[i]
        );
      }
    } else {
      for (let i = 0; i < qualities.length; i += 1) {
        handleImageGenerationPricingAdd(qualities[i], widths[i], heights[i]);
      }
    }
  };

  const handleLayerDecompPricingAdd = (q?: string, w?: number, h?: number) => {
    const layerDecompPricing: LayerDecompPricing = {
      mode: 'size',
      quality: q,
      width: w,
      height: h,
      pixel_gte: '',
      pixel_lte: '',
      once_ratio: ref(),
      is_default: formData.value.layer_decomp.length === 0 ? '1' : '',
    };
    formData.value.layer_decomp.push(layerDecompPricing);
  };

  const handleLayerDecompPricingDel = (index: number) => {
    if (formData.value.layer_decomp.length > 1) {
      if (formData.value.layer_decomp[index].is_default === '1') {
        formData.value.layer_decomp[index === 0 ? 1 : 0].is_default = '1';
      }
      formData.value.layer_decomp.splice(index, 1);
    }
  };

  const handleLayerDecompPricingIsDefaultChange = (index: number) => {
    for (let i = 0; i < formData.value.layer_decomp.length; i += 1) {
      if (i === index) {
        formData.value.layer_decomp[i].is_default = '1';
      } else {
        formData.value.layer_decomp[i].is_default = '';
      }
    }
  };

  const initLayerDecompPricing = () => {
    const qualities = [
      'high',
      'high',
      'high',
      'medium',
      'medium',
      'medium',
      'low',
      'low',
      'low',
    ];
    const widths = [1024, 1024, 1536, 1024, 1024, 1536, 1024, 1024, 1536];
    const heights = [1024, 1536, 1024, 1024, 1536, 1024, 1024, 1536, 1024];

    const googleQualities = [
      '1K',
      '1K',
      '1K',
      '1K',
      '1K',
      '1K',
      '1K',
      '1K',
      '1K',
      '1K',
      '1K',
      '1K',
      '1K',
      '1K',
      '2K',
      '2K',
      '2K',
      '2K',
      '2K',
      '2K',
      '2K',
      '2K',
      '2K',
      '2K',
      '2K',
      '2K',
      '2K',
      '2K',
      '4K',
      '4K',
      '4K',
      '4K',
      '4K',
      '4K',
      '4K',
      '4K',
      '4K',
      '4K',
      '4K',
      '4K',
      '4K',
      '4K',
      '8K',
      '8K',
      '8K',
      '8K',
      '8K',
      '8K',
      '8K',
      '8K',
      '8K',
      '8K',
      '8K',
      '8K',
      '8K',
      '8K',
    ];
    const googleWidths = [
      1024, 512, 352, 832, 1248, 864, 2048, 1152, 895, 1120, 2816, 756, 1344,
      1493, 2048, 1024, 704, 1664, 2496, 1752, 4096, 2336, 1817, 2272, 5632,
      1530, 2720, 3061, 4096, 2048, 1408, 3328, 4992, 3504, 8192, 4672, 3634,
      4544, 11264, 3060, 5440, 6122, 8192, 4096, 2816, 6656, 9984, 7008, 16384,
      9344, 7268, 9088, 22528, 6120, 10880, 12244,
    ];
    const googleHeights = [
      1024, 2048, 2816, 1248, 832, 1152, 512, 864, 1120, 895, 352, 1344, 756,
      640, 2048, 4096, 5632, 2496, 1664, 2336, 1024, 1752, 2272, 1817, 704,
      2720, 1530, 1312, 4096, 8192, 11264, 4992, 3328, 4672, 2048, 3504, 4544,
      3634, 1408, 5440, 3060, 2624, 8192, 16384, 22528, 9984, 6656, 9344, 4096,
      7008, 9088, 7268, 2816, 10880, 6120, 5248,
    ];

    if (
      provider.value &&
      (provider.value.code === 'Google' ||
        provider.value.name === 'Google' ||
        provider.value.code === 'GCPGemini')
    ) {
      for (let i = 0; i < googleQualities.length; i += 1) {
        handleLayerDecompPricingAdd(
          googleQualities[i],
          googleWidths[i],
          googleHeights[i]
        );
      }
    } else {
      for (let i = 0; i < qualities.length; i += 1) {
        handleLayerDecompPricingAdd(qualities[i], widths[i], heights[i]);
      }
    }
  };

  const handleVisionPricingAdd = (m: string) => {
    const visionPricing: VisionPricing = {
      mode: m,
      once_ratio: ref(),
      is_default: formData.value.vision.length === 0 ? '1' : '',
    };
    formData.value.vision.push(visionPricing);
  };

  const handleVisionPricingDel = (index: number) => {
    if (formData.value.vision.length > 1) {
      if (formData.value.vision[index].is_default === '1') {
        formData.value.vision[index === 0 ? 1 : 0].is_default = '1';
      }
      formData.value.vision.splice(index, 1);
    }
  };

  const handleVisionPricingIsDefaultChange = (index: number) => {
    for (let i = 0; i < formData.value.vision.length; i += 1) {
      if (i === index) {
        formData.value.vision[i].is_default = '1';
      } else {
        formData.value.vision[i].is_default = '';
      }
    }
  };

  const initVisionPricing = () => {
    const modes = ['auto', 'high', 'low'];
    for (let i = 0; i < modes.length; i += 1) {
      handleVisionPricingAdd(modes[i]);
    }
  };

  const handleVideoPricingAdd = (m?: string, w?: number, h?: number) => {
    const videoGenerationPricing: VideoGenerationPricing = {
      mode: m,
      width: w,
      height: h,
      resolution: '',
      once_ratio: ref(),
      is_default: formData.value.video_generation.length === 0 ? '1' : '',
    };
    formData.value.video_generation.push(videoGenerationPricing);
  };

  const handleVideoPricingDel = (index: number) => {
    if (formData.value.video_generation.length > 1) {
      if (formData.value.video_generation[index].is_default === '1') {
        formData.value.video_generation[index === 0 ? 1 : 0].is_default = '1';
      }
      formData.value.video_generation.splice(index, 1);
    }
  };

  const handleVideoPricingIsDefaultChange = (index: number) => {
    for (let i = 0; i < formData.value.video_generation.length; i += 1) {
      if (i === index) {
        formData.value.video_generation[i].is_default = '1';
      } else {
        formData.value.video_generation[i].is_default = '';
      }
    }
  };

  const initVideoPricing = () => {
    let modes = ['all', 'all', 'all', 'all'];
    let widths = [720, 1280, 1024, 1792];
    let heights = [1280, 720, 1792, 1024];

    if (
      provider.value &&
      (provider.value.code === 'VolcEngine' ||
        provider.value.name === '火山引擎')
    ) {
      modes = [
        'no_video_input',
        'no_video_input',
        'no_video_input',
        'no_video_input',
        'no_video_input',
        'no_video_input',
        'no_video_input',
        'no_video_input',
        'no_video_input',
        'no_video_input',
        'no_video_input',
        'no_video_input',
        'no_video_input',
        'no_video_input',
        'no_video_input',
        'no_video_input',
        'no_video_input',
        'no_video_input',
        'has_video_input',
        'has_video_input',
        'has_video_input',
        'has_video_input',
        'has_video_input',
        'has_video_input',
        'has_video_input',
        'has_video_input',
        'has_video_input',
        'has_video_input',
        'has_video_input',
        'has_video_input',
        'has_video_input',
        'has_video_input',
        'has_video_input',
        'has_video_input',
        'has_video_input',
        'has_video_input',
      ];
      widths = [
        864, 752, 640, 560, 496, 992, 1280, 1112, 960, 834, 720, 1470, 1920,
        1664, 1440, 1248, 1080, 2206, 864, 752, 640, 560, 496, 992, 1280, 1112,
        960, 834, 720, 1470, 1920, 1664, 1440, 1248, 1080, 2206,
      ];
      heights = [
        496, 560, 640, 752, 864, 432, 720, 834, 960, 1112, 1280, 630, 1080,
        1248, 1440, 1664, 1920, 946, 496, 560, 640, 752, 864, 432, 720, 834,
        960, 1112, 1280, 630, 1080, 1248, 1440, 1664, 1920, 946,
      ];
    }
    for (let i = 0; i < widths.length; i += 1) {
      handleVideoPricingAdd(modes[i], widths[i], heights[i]);
    }
  };

  const handleSearchPricingAdd = (c?: string) => {
    const searchPricing: SearchPricing = {
      context_size: c,
      once_ratio: ref(),
      is_default: formData.value.search.length === 0 ? '1' : '',
    };
    formData.value.search.push(searchPricing);
  };

  const handleSearchPricingDel = (index: number) => {
    if (formData.value.search.length > 1) {
      if (formData.value.search[index].is_default === '1') {
        formData.value.search[index === 0 ? 1 : 0].is_default = '1';
      }
      formData.value.search.splice(index, 1);
    }
  };

  const handleSearchPricingIsDefaultChange = (index: number) => {
    for (let i = 0; i < formData.value.search.length; i += 1) {
      if (i === index) {
        formData.value.search[i].is_default = '1';
      } else {
        formData.value.search[i].is_default = '';
      }
    }
  };

  const initSearchPricing = () => {
    const contextSizes = ['medium', 'high', 'low'];
    for (let i = 0; i < contextSizes.length; i += 1) {
      handleSearchPricingAdd(contextSizes[i]);
    }
  };

  const handleBillingItemsChange = () => {
    provider.value = providerMap.get(props.providerId);

    if (formData.value.billing_items.includes('text')) {
      if (!formData.value.text) {
        formData.value.text = [];
      }
      if (formData.value.text.length === 0) {
        initTextPricing();
      }
    }

    if (formData.value.billing_items.includes('text_cache')) {
      if (!formData.value.text_cache) {
        formData.value.text_cache = [];
      }
      if (formData.value.text_cache.length === 0) {
        initTextCachePricing();
      }
    }

    if (formData.value.billing_items.includes('tiered_text')) {
      if (!formData.value.tiered_text) {
        formData.value.tiered_text = [];
      }
      if (formData.value.tiered_text.length === 0) {
        initTieredTextPricing();
      }
    }

    if (formData.value.billing_items.includes('tiered_text_cache')) {
      if (!formData.value.tiered_text_cache) {
        formData.value.tiered_text_cache = [];
      }
      if (formData.value.tiered_text_cache.length === 0) {
        initTieredTextCachePricing();
      }
    }

    migrateCacheWriteRatio();

    if (formData.value.billing_items.includes('image')) {
      if (!formData.value.image) {
        formData.value.image = {
          input_ratio: ref(),
          output_ratio: ref(),
        };
      }
    }

    if (formData.value.billing_items.includes('image_generation')) {
      if (!formData.value.image_generation) {
        formData.value.image_generation = [];
      }
      if (formData.value.image_generation.length === 0) {
        initImageGenerationPricing();
      }
      formData.value.image_generation.forEach((item) => {
        if (!item.mode) {
          item.mode = 'size';
        }
      });
    }

    if (formData.value.billing_items.includes('layer_decomp')) {
      if (!formData.value.layer_decomp) {
        formData.value.layer_decomp = [];
      }
      if (formData.value.layer_decomp.length === 0) {
        initLayerDecompPricing();
      }
      formData.value.layer_decomp.forEach((item) => {
        if (!item.mode) {
          item.mode = 'size';
        }
      });
    }

    if (formData.value.billing_items.includes('image_cache')) {
      if (!formData.value.image_cache) {
        formData.value.image_cache = {
          read_ratio: ref(),
        };
      }
    }

    if (formData.value.billing_items.includes('vision')) {
      if (!formData.value.vision) {
        formData.value.vision = [];
      }
      if (formData.value.vision.length === 0) {
        initVisionPricing();
      }
    }

    if (formData.value.billing_items.includes('audio')) {
      if (!formData.value.audio) {
        formData.value.audio = {
          input_ratio: ref(),
          output_ratio: ref(),
        };
      }
    }

    if (formData.value.billing_items.includes('audio_cache')) {
      if (!formData.value.audio_cache) {
        formData.value.audio_cache = {
          read_ratio: ref(),
        };
      }
    }

    if (formData.value.billing_items.includes('video')) {
      if (!formData.value.video) {
        formData.value.video = {
          input_ratio: ref(),
          output_ratio: ref(),
        };
      }
    }

    if (formData.value.billing_items.includes('video_generation')) {
      if (!formData.value.video_generation) {
        formData.value.video_generation = [];
      }
      if (formData.value.video_generation.length === 0) {
        initVideoPricing();
      }
    }

    if (formData.value.billing_items.includes('video_cache')) {
      if (!formData.value.video_cache) {
        formData.value.video_cache = {
          read_ratio: ref(),
        };
      }
    }

    if (formData.value.billing_items.includes('search')) {
      if (!formData.value.search) {
        formData.value.search = [];
      }
      if (formData.value.search.length === 0) {
        initSearchPricing();
      }
    }

    if (!formData.value.billing_items.includes('once')) {
      if (!formData.value.once) {
        formData.value.once = {
          once_ratio: ref(),
        };
      }
      formData.value.billing_methods = formData.value.billing_methods.filter(
        (item) => item !== 2
      );
    }

    if (formData.value.billing_items.includes(activeKey.value)) {
      if (formData.value.billing_items.length > lastLength.value) {
        activeKey.value =
          formData.value.billing_items[formData.value.billing_items.length - 1];
      }
      lastLength.value = formData.value.billing_items.length;
      return;
    }

    lastLength.value = formData.value.billing_items.length;

    for (let i = 0; i < billingItems.length; i += 1) {
      if (formData.value.billing_items.includes(billingItems[i].value)) {
        activeKey.value = billingItems[i].value;
        return;
      }
    }
  };

  const handleBillingMethodsChange = () => {
    if (formData.value.billing_methods.includes(2)) {
      if (!formData.value.billing_items.includes('once')) {
        formData.value.billing_items.push('once');
      }
    } else {
      formData.value.billing_items = formData.value.billing_items.filter(
        (item) => item !== 'once'
      );
    }

    if (!formData.value.billing_methods.includes(1)) {
      formData.value.billing_items = formData.value.billing_items.filter(
        (item) => item === 'once'
      );
    }

    handleBillingItemsChange();
  };
</script>

<script lang="ts">
  export default {
    name: 'Pricing',
  };
</script>

<style scoped lang="less">
  .form {
    align-items: center;

    :deep(.arco-form-item:first-child) {
      margin-top: 0;
    }
  }

  .billing-items {
    width: 115px;
  }

  .pricing-form-item--compact {
    margin-bottom: 12px;
  }

  .pricing-form-item--medium {
    margin-bottom: 20px;
  }

  .pricing-form-item--wide {
    width: 1220px;
    margin-bottom: 0;
  }

  .pricing-tabs {
    width: 1220px;
  }

  .pricing-radio--spaced {
    margin-right: 30px;
  }

  .pricing-checkbox--spaced {
    margin-right: 12px;
  }

  .pricing-radio--default {
    width: 60px;
  }

  :deep(.pricing-field--spaced) {
    margin-right: 5px;
  }

  .pricing-field--spaced-sm {
    margin-right: 4px;
  }

  .pricing-field--offset {
    margin-left: 5px;
    margin-right: 5px;
  }

  .pricing-field--offset-both {
    margin-left: 4px;
    margin-right: 5px;
  }

  .pricing-action-btn {
    margin: 0 10px;
  }

  .pricing-action-btn--compact {
    margin: 0 10px 0 2px;
  }

  :deep(.pricing-input--narrow) {
    width: 240px;
  }

  :deep(.pricing-input--compact) {
    width: 188px;
  }

  .pricing-input--wide {
    width: 461px;
  }

  .pricing-input--image-quality {
    width: 135px;
  }

  .pricing-input--image-size {
    width: 135px;
  }

  .pricing-input--vision-mode {
    width: 310px;
  }

  .pricing-input--vision-price {
    width: 309px;
  }

  :deep(.pricing-select--video-mode) {
    width: 118px;
  }

  .pricing-input--video-size {
    width: 118px;
  }

  .pricing-input--video-resolution {
    width: 257px;
  }

  .pricing-input--video-price {
    width: 239px;
  }

  .pricing-form-item--video :deep(.arco-form-item-content-flex) {
    flex-wrap: wrap;
  }

  .pricing-video-conditions {
    display: flex;
    flex-basis: 100%;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
    margin-top: 8px;
  }

  :deep(.pricing-select--video-condition) {
    width: 118px;
  }

  .pricing-input--video-served-model {
    width: 180px;
  }

  .pricing-input--video-input-price {
    width: 239px;
  }

  :deep(.pricing-select--image-mode) {
    width: 95px;
  }

  :deep(.pricing-select--compact) {
    width: 102px;
  }

  :deep(.pricing-select--medium) {
    width: 215px;
  }

  :deep(.pricing-select--mode) {
    width: 95px;
  }

  .pricing-input-number--tiny {
    width: 70px;
  }

  .pricing-input-number--small {
    width: 126px;
  }

  .pricing-input-number--smallish {
    width: 87px;
  }

  .pricing-input-number--medium {
    width: 152px;
  }

  .pricing-input-number--medium-lg {
    width: 138px;
  }

  .pricing-input-number--cache {
    width: 165px;
  }

  // Keep local: this top margin aligns the vertical tabs inside the pricing layout.
  :deep(.arco-tabs-nav-vertical) {
    margin-top: 20px;
  }

  .input {
    width: 762px;
  }

  .pricing-input--cache-ttl {
    width: 135px;
  }

  .pricing-input--cache-ttl-tiered {
    width: 93px;
  }

  .pricing-input--cache-ttl-gt {
    width: 62px;
  }

  .pricing-input--cache-ttl-lte {
    width: 113px;
  }

  .pricing-text-cache-read-ratio {
    width: 284px;
  }

  .pricing-text-cache-write-ratio {
    width: 285px;
  }
</style>
