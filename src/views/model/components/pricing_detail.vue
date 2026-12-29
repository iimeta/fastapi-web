<template>
  <!-- 时段规则 (仅在 onlyTimeRules 模式下显示, 或者 timeRules 有数据且非 onlyTimeRules 模式时也显示) -->
  <a-table
    v-if="timeRules && timeRules.length"
    :columns="timeRulesColumns"
    :data="timeRules"
    :pagination="false"
    :bordered="false"
    class="pricing-detail-table-spacing"
  >
    <template #time_range="{ record }">
      {{ `${formatMs(record.start_time)}~${formatMs(record.end_time)}` }}
    </template>
    <template #days="{ record }">
      {{ formatDays(record) }}
    </template>
    <template #discount="{ record }">
      {{ formatDiscountText(record.discount) }}
    </template>
    <template #priority_title>
      {{ $t('time_rule.label.priority') }}
      <a-tooltip :content="$t('time_rule.placeholder.priority')">
        <icon-question-circle class="priority-tooltip" />
      </a-tooltip>
    </template>
  </a-table>

  <!-- 以下部分仅在非 onlyTimeRules 模式下渲染 -->
  <!-- 文本 -->
  <template v-if="!onlyTimeRules">
    <a-table
      v-if="pricing.billing_items.includes('text')"
      :columns="textPricingColumns"
      :data="textPricing"
      :pagination="false"
      :bordered="false"
      class="pricing-detail-table-spacing"
    >
      <template #service_tier="{ record }">
        {{
          record.service_tier
            ? $t(`model.dict.service_tier.${record.service_tier}`)
            : '-'
        }}
      </template>
      <template #mode="{ record }">
        {{ record.mode ? $t(`model.dict.mode.${record.mode}`) : '-' }}
      </template>
      <template #input_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.input_ratio"
        />
        / M
      </template>
      <template #output_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.output_ratio"
        />
        / M
      </template>
      <template #reasoning_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.reasoning_ratio"
        />
        / M
      </template>
    </a-table>

    <!-- 文本缓存 -->
    <a-table
      v-if="pricing.billing_items.includes('text_cache')"
      :columns="textCachePricingColumns"
      :data="textCachePricing"
      :pagination="false"
      :bordered="false"
      class="pricing-detail-table-spacing"
    >
      <template #service_tier="{ record }">
        {{
          record.service_tier
            ? $t(`model.dict.service_tier.${record.service_tier}`)
            : '-'
        }}
      </template>
      <template #mode="{ record }">
        {{ record.mode ? $t(`model.dict.mode.${record.mode}`) : '-' }}
      </template>
      <template #read_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.read_ratio"
        />
        / M
      </template>
      <template #write_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.write_ratio"
        />
        / M
      </template>
      <template #write_5m_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.write_5m_ratio"
        />
        / M
      </template>
      <template #write_1h_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.write_1h_ratio"
        />
        / M
      </template>
      <template #write_30m_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.write_30m_ratio"
        />
        / M
      </template>
      <template #write_12h_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.write_12h_ratio"
        />
        / M
      </template>
    </a-table>

    <!-- 音频 -->
    <a-table
      v-if="pricing.billing_items.includes('audio')"
      :columns="audioPricingColumns"
      :data="audioPricing"
      :pagination="false"
      :bordered="false"
      class="pricing-detail-table-spacing"
    >
      <template #input_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.input_ratio"
        />
        / M
      </template>
      <template #output_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.output_ratio"
        />
        {{ modelType === 5 || modelType === 6 ? '/ min' : '/ M' }}
      </template>
      <template #read_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.read_ratio"
        />
        / M
      </template>
    </a-table>
    <a-space
      v-if="
        pricing.billing_items.includes('audio') && pricing.audio?.addons?.length
      "
      wrap
      class="pricing-detail-table-spacing"
    >
      <a-tag v-for="addon in pricing.audio.addons" :key="addon.name">
        {{ $t('model.label.audio.addons') }} {{ addon.name }}:
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="addon.ratio"
        />
        / min
      </a-tag>
    </a-space>

    <!-- 音频缓存 -->
    <a-table
      v-if="
        pricing.billing_items.includes('audio_cache') &&
        !pricing.billing_items.includes('audio')
      "
      :columns="audioCachePricingColumns"
      :data="audioCachePricing"
      :pagination="false"
      :bordered="false"
      class="pricing-detail-table-spacing"
    >
      <template #read_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.read_ratio"
        />
        / M
      </template>
    </a-table>

    <!-- 阶梯文本 -->
    <a-table
      v-if="pricing.billing_items.includes('tiered_text')"
      :columns="tieredTextPricingColumns"
      :data="tieredTextPricing"
      :pagination="false"
      :bordered="false"
      class="pricing-detail-table-spacing"
    >
      <template #service_tier="{ record }">
        {{
          record.service_tier
            ? $t(`model.dict.service_tier.${record.service_tier}`)
            : '-'
        }}
      </template>
      <template #mode="{ record }">
        {{ record.mode ? $t(`model.dict.mode.${record.mode}`) : '-' }}
      </template>
      <template #gt="{ record }">
        {{ record.gt }}k - {{ record.lte }}k
      </template>
      <template #input_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.input_ratio"
        />
        / M
      </template>
      <template #output_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.output_ratio"
        />
        / M
      </template>
      <template #reasoning_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.reasoning_ratio"
        />
        / M
      </template>
    </a-table>

    <!-- 阶梯文本缓存 -->
    <a-table
      v-if="pricing.billing_items.includes('tiered_text_cache')"
      :columns="tieredTextCachePricingColumns"
      :data="tieredTextCachePricing"
      :pagination="false"
      :bordered="false"
      class="pricing-detail-table-spacing"
    >
      <template #service_tier="{ record }">
        {{
          record.service_tier
            ? $t(`model.dict.service_tier.${record.service_tier}`)
            : '-'
        }}
      </template>
      <template #mode="{ record }">
        {{ record.mode ? $t(`model.dict.mode.${record.mode}`) : '-' }}
      </template>
      <template #gt="{ record }">
        {{ record.gt }}k - {{ record.lte }}k
      </template>
      <template #read_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.read_ratio"
        />
        / M
      </template>
      <template #write_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.write_ratio"
        />
        / M
      </template>
      <template #write_5m_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.write_5m_ratio"
        />
        / M
      </template>
      <template #write_1h_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.write_1h_ratio"
        />
        / M
      </template>
      <template #write_30m_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.write_30m_ratio"
        />
        / M
      </template>
      <template #write_12h_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.write_12h_ratio"
        />
        / M
      </template>
    </a-table>

    <!-- 图像 -->
    <a-table
      v-if="pricing.billing_items.includes('image')"
      :columns="imagePricingColumns"
      :data="imagePricing"
      :pagination="false"
      :bordered="false"
      class="pricing-detail-table-spacing"
    >
      <template #input_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.input_ratio"
        />
        / M
      </template>
      <template #output_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.output_ratio"
        />
        / M
      </template>
      <template #read_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.read_ratio"
        />
        / M
      </template>
    </a-table>

    <!-- 图像生成 -->
    <a-table
      v-if="pricing.billing_items.includes('image_generation')"
      :columns="imageGenerationPricingColumns"
      :data="imageGenerationPricing"
      :pagination="false"
      :bordered="false"
      class="pricing-detail-table-spacing"
    >
      <template #mode="{ record }">
        {{ formatImageGenerationMode(record) }}
      </template>
      <template #quality="{ record }">
        {{ record.quality || '-' }}
      </template>
      <template #width="{ record }">
        {{ formatImageGenerationSize(record) }}
      </template>
      <template #once_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.once_ratio"
        />
        / {{ $t('unit.piece') }}
      </template>
      <template #is_default="{ record }">
        {{ record.is_default ? $t('dict.true') : '-' }}
      </template>
    </a-table>

    <!-- 图层拆分 -->
    <a-table
      v-if="pricing.billing_items.includes('layer_decomp')"
      :columns="layerDecompPricingColumns"
      :data="layerDecompPricing"
      :pagination="false"
      :bordered="false"
      class="pricing-detail-table-spacing"
    >
      <template #mode="{ record }">
        {{ formatImageGenerationMode(record) }}
      </template>
      <template #quality="{ record }">
        {{ record.quality || '-' }}
      </template>
      <template #width="{ record }">
        {{ formatImageGenerationSize(record) }}
      </template>
      <template #once_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.once_ratio"
        />
        / {{ $t('unit.piece') }}
      </template>
      <template #is_default="{ record }">
        {{ record.is_default ? $t('dict.true') : '-' }}
      </template>
    </a-table>

    <!-- 图像缓存 -->
    <a-table
      v-if="
        pricing.billing_items.includes('image_cache') &&
        !pricing.billing_items.includes('image')
      "
      :columns="imageCachePricingColumns"
      :data="imageCachePricing"
      :pagination="false"
      :bordered="false"
      class="pricing-detail-table-spacing"
    >
      <template #read_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.read_ratio"
        />
        / M
      </template>
    </a-table>

    <!-- 识图 -->
    <a-table
      v-if="pricing.billing_items.includes('vision')"
      :columns="visionPricingColumns"
      :data="visionPricing"
      :pagination="false"
      :bordered="false"
      class="pricing-detail-table-spacing"
    >
      <template #once_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.once_ratio"
        />
        / {{ $t('unit.piece') }}
      </template>
      <template #is_default="{ record }">
        {{ record.is_default ? $t('dict.true') : '-' }}
      </template>
    </a-table>

    <!-- 视频 -->
    <a-table
      v-if="pricing.billing_items.includes('video')"
      :columns="videoPricingColumns"
      :data="videoPricing"
      :pagination="false"
      :bordered="false"
      class="pricing-detail-table-spacing"
    >
      <template #input_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.input_ratio"
        />
        / M
      </template>
      <template #output_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.output_ratio"
        />
        / M
      </template>
      <template #read_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.read_ratio"
        />
        / M
      </template>
    </a-table>

    <!-- 视频生成 -->
    <a-table
      v-if="pricing.billing_items.includes('video_generation')"
      :columns="videoGenerationPricingColumns"
      :data="videoGenerationPricing"
      :pagination="false"
      :bordered="false"
      class="pricing-detail-table-spacing"
    >
      <template #video_mode="{ record }">
        {{ $t(`model.dict.mode.${record.mode || 'no_video_input'}`) }}
      </template>
      <template #width="{ record }">
        <template v-if="record.mode === 'resolution' || record.resolution">
          {{ record.resolution }}
        </template>
        <template v-else> {{ record.width }} × {{ record.height }} </template>
        <template v-for="item in getVideoConditions(record)" :key="item">
          <br />
          {{ item }}
        </template>
      </template>
      <template #once_ratio="{ record }">
        <template v-if="record.input_ratio">
          {{ $t('model.label.video_generation.input') }}
          <Quota
            :currency-symbol="props.modelValue?.currency_symbol"
            :model-value="record.input_ratio"
          />
          / {{ $t('unit.second') }}
          <br />
          {{ $t('model.label.video_generation.output') }}
        </template>
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.once_ratio"
        />
        <template
          v-if="
            props.providerCode === 'VolcEngine' ||
            props.providerName === '火山引擎'
          "
        >
          / M
        </template>
        <template v-else> / {{ $t('unit.second') }} </template>
      </template>
      <template #is_default="{ record }">
        {{ record.is_default ? $t('dict.true') : '-' }}
      </template>
    </a-table>

    <!-- 视频缓存 -->
    <a-table
      v-if="
        pricing.billing_items.includes('video_cache') &&
        !pricing.billing_items.includes('video')
      "
      :columns="videoCachePricingColumns"
      :data="videoCachePricing"
      :pagination="false"
      :bordered="false"
      class="pricing-detail-table-spacing"
    >
      <template #read_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.read_ratio"
        />
        / M
      </template>
    </a-table>

    <!-- 搜索 -->
    <a-table
      v-if="pricing.billing_items.includes('search')"
      :columns="searchPricingColumns"
      :data="searchPricing"
      :pagination="false"
      :bordered="false"
      class="pricing-detail-table-spacing"
    >
      <template #once_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.once_ratio"
        />
        / {{ $t('unit.once') }}
      </template>
      <template #is_default="{ record }">
        {{ record.is_default ? $t('dict.true') : '-' }}
      </template>
    </a-table>

    <!-- 一次 -->
    <a-table
      v-if="pricing.billing_items.includes('once')"
      :columns="oncePricingColumns"
      :data="oncePricing"
      :pagination="false"
      :bordered="false"
      class="pricing-detail-table-spacing"
    >
      <template #once_ratio="{ record }">
        <Quota
          :currency-symbol="props.modelValue?.currency_symbol"
          :model-value="record.once_ratio"
        />
        / {{ $t('unit.once') }}
      </template>
    </a-table>
  </template>
</template>

<script lang="ts" setup>
  import { hasCacheTTLPrice } from '@/utils/cache-ttl';
  import { ref, watch, computed } from 'vue';
  import { useI18n } from 'vue-i18n';
  import useVideoPricing from '@/hooks/video-pricing';
  import type { TableColumnData } from '@arco-design/web-vue/es/table/interface';
  import {
    Pricing,
    TextPricing,
    CachePricing,
    AudioPricing,
    ImagePricing,
    ImageGenerationPricing,
    LayerDecompPricing,
    VisionPricing,
    VideoPricing,
    VideoGenerationPricing,
    SearchPricing,
    OncePricing,
  } from '@/api/common';
  import Quota from '@/views/common/quota.vue';
  import { formatImageGenerationSize } from '@/utils/common';

  const { t } = useI18n();
  const { getVideoConditions } = useVideoPricing();

  const props = defineProps<{
    modelValue: Pricing;
    modelType: number;
    timeRules?: any[];
    providerCode?: string;
    providerName?: string;
    onlyTimeRules?: boolean;
  }>();

  const onlyTimeRules = computed(() => !!props.onlyTimeRules);

  const formatImageGenerationMode = (
    record: ImageGenerationPricing | LayerDecompPricing
  ) => {
    if (record?.mode === 'pixel') {
      return t('model.dict.image_generation_mode.pixel');
    }
    return t('model.dict.image_generation_mode.size');
  };

  const isClaudeProvider = computed(() => {
    const code = (props.providerCode || '').toLowerCase();
    const name = (props.providerName || '').toLowerCase();
    return (
      code.includes('claude') ||
      code.includes('anthropic') ||
      name.includes('claude') ||
      name.includes('anthropic')
    );
  });

  const pricing = ref(props.modelValue);
  const timeRules = ref(props.timeRules || []);

  const tableHeaderCellStyle = { background: 'var(--color-bg-2)' };

  const formatDiscountText = (discount: number) =>
    `${Number((discount / 100).toFixed(10))}x`;

  // 时段规则
  const timeRulesColumns = computed<TableColumnData[]>(() =>
    onlyTimeRules.value
      ? [
          {
            title: t('time_rule.label.name'),
            dataIndex: 'name',
            slotName: 'name',
            align: 'center',
          },
          {
            title: t('common.multiplier'),
            dataIndex: 'discount',
            slotName: 'discount',
            align: 'center',
          },
          {
            title: t('time_rule.label.time_range'),
            dataIndex: 'time_range',
            slotName: 'time_range',
            align: 'center',
          },
          {
            title: t('time_rule.label.days'),
            dataIndex: 'days',
            slotName: 'days',
            align: 'center',
          },
          {
            title: t('time_rule.label.priority'),
            dataIndex: 'priority',
            slotName: 'priority',
            titleSlotName: 'priority_title',
            align: 'center',
          },
        ]
      : [
          {
            title: t('time_rule.label.rule'),
            headerCellStyle: tableHeaderCellStyle,
            children: [
              {
                title: t('time_rule.label.name'),
                dataIndex: 'name',
                slotName: 'name',
                align: 'center',
              },
              {
                title: t('common.multiplier'),
                dataIndex: 'discount',
                slotName: 'discount',
                align: 'center',
              },
              {
                title: t('time_rule.label.time_range'),
                dataIndex: 'time_range',
                slotName: 'time_range',
                align: 'center',
              },
              {
                title: t('time_rule.label.days'),
                dataIndex: 'days',
                slotName: 'days',
                align: 'center',
              },
              {
                title: t('time_rule.label.priority'),
                dataIndex: 'priority',
                slotName: 'priority',
                titleSlotName: 'priority_title',
                align: 'center',
              },
            ],
          },
        ]
  );

  // 文本
  const textPricing = ref<TextPricing[]>([]);
  const textPricingColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.text'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('model.label.service_tier'),
          dataIndex: 'service_tier',
          slotName: 'service_tier',
          align: 'center',
          width: 100,
        },
        {
          title: t('model.label.mode'),
          dataIndex: 'mode',
          slotName: 'mode',
          align: 'center',
          width: 100,
        },
        {
          title: t('model.label.input_ratio'),
          dataIndex: 'input_ratio',
          slotName: 'input_ratio',
          align: 'center',
          width: 100,
        },
        {
          title: t('model.label.output_ratio'),
          dataIndex: 'output_ratio',
          slotName: 'output_ratio',
          align: 'center',
          width: 100,
        },
        {
          title: t('model.label.reasoning_ratio'),
          dataIndex: 'reasoning_ratio',
          slotName: 'reasoning_ratio',
          align: 'center',
          width: 100,
        },
      ],
    },
  ]);

  // 文本缓存
  const textCachePricing = ref<CachePricing[]>([]);
  const textCachePricingColumns = computed<TableColumnData[]>(() => [
    {
      title: t('dict.billing_items.text_cache'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('model.label.service_tier'),
          dataIndex: 'service_tier',
          slotName: 'service_tier',
          align: 'center',
          width: 100,
        },
        {
          title: t('model.label.mode'),
          dataIndex: 'mode',
          slotName: 'mode',
          align: 'center',
          width: 100,
        },
        {
          title: t('model.label.read_ratio'),
          dataIndex: 'read_ratio',
          slotName: 'read_ratio',
          align: 'center',
          width: 100,
        },
        ...(!isClaudeProvider.value
          ? [
              {
                title: t('model.label.write_ratio'),
                dataIndex: 'write_ratio',
                slotName: 'write_ratio',
                align: 'center' as const,
                width: 100,
              },
            ]
          : []),
        ...(isClaudeProvider.value
          ? [
              {
                title: t('model.label.write_5m_ratio'),
                dataIndex: 'write_5m_ratio',
                slotName: 'write_5m_ratio',
                align: 'center' as const,
                width: 100,
              },
              {
                title: t('model.label.write_1h_ratio'),
                dataIndex: 'write_1h_ratio',
                slotName: 'write_1h_ratio',
                align: 'center' as const,
                width: 100,
              },
            ]
          : []),
        ...(hasCacheTTLPrice(textCachePricing.value)
          ? [
              {
                title: t('model.label.write_30m_ratio'),
                dataIndex: 'write_30m_ratio',
                slotName: 'write_30m_ratio',
                align: 'center' as const,
                width: 100,
              },
              {
                title: t('model.label.write_12h_ratio'),
                dataIndex: 'write_12h_ratio',
                slotName: 'write_12h_ratio',
                align: 'center' as const,
                width: 100,
              },
            ]
          : []),
      ],
    },
  ]);

  // 音频
  const audioPricing = ref<AudioPricing[]>([]);
  const audioPricingColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.audio'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('model.label.input_ratio'),
          dataIndex: 'input_ratio',
          slotName: 'input_ratio',
          align: 'center',
          width: 200,
        },
        {
          title: t('model.label.output_ratio'),
          dataIndex: 'output_ratio',
          slotName: 'output_ratio',
          align: 'center',
          width: 200,
        },
      ],
    },
  ]);

  // 音频缓存
  const audioCachePricing = ref<CachePricing[]>([]);
  const audioCachePricingColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.audio_cache'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('model.label.read_ratio'),
          dataIndex: 'read_ratio',
          slotName: 'read_ratio',
          align: 'center',
          width: 200,
        },
      ],
    },
  ]);

  // 阶梯文本
  const tieredTextPricing = ref<TextPricing[]>([]);
  const tieredTextPricingColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.tiered_text'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('model.label.service_tier'),
          dataIndex: 'service_tier',
          slotName: 'service_tier',
          align: 'center',
          width: 100,
        },
        {
          title: t('model.label.mode'),
          dataIndex: 'mode',
          slotName: 'mode',
          align: 'center',
          width: 100,
        },
        {
          title: t('model.label.tiered.input_tokens'),
          dataIndex: 'gt',
          slotName: 'gt',
          align: 'center',
          width: 100,
        },
        {
          title: t('model.label.tiered.input_ratio'),
          dataIndex: 'input_ratio',
          slotName: 'input_ratio',
          align: 'center',
          width: 100,
        },
        {
          title: t('model.label.tiered.output_ratio'),
          dataIndex: 'output_ratio',
          slotName: 'output_ratio',
          align: 'center',
          width: 100,
        },
        {
          title: t('model.label.tiered.reasoning_ratio'),
          dataIndex: 'reasoning_ratio',
          slotName: 'reasoning_ratio',
          align: 'center',
          width: 100,
        },
      ],
    },
  ]);

  // 阶梯文本缓存
  const tieredTextCachePricing = ref<CachePricing[]>([]);
  const tieredTextCachePricingColumns = computed<TableColumnData[]>(() => [
    {
      title: t('dict.billing_items.tiered_text_cache'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('model.label.service_tier'),
          dataIndex: 'service_tier',
          slotName: 'service_tier',
          align: 'center',
          width: 100,
        },
        {
          title: t('model.label.mode'),
          dataIndex: 'mode',
          slotName: 'mode',
          align: 'center',
          width: 100,
        },
        {
          title: t('model.label.tiered.input_tokens'),
          dataIndex: 'gt',
          slotName: 'gt',
          align: 'center',
          width: 100,
        },
        {
          title: t('model.label.tiered.read_ratio'),
          dataIndex: 'read_ratio',
          slotName: 'read_ratio',
          align: 'center',
          width: 100,
        },
        ...(!isClaudeProvider.value
          ? [
              {
                title: t('model.label.tiered.write_ratio'),
                dataIndex: 'write_ratio',
                slotName: 'write_ratio',
                align: 'center' as const,
                width: 100,
              },
            ]
          : []),
        ...(isClaudeProvider.value
          ? [
              {
                title: t('model.label.tiered.write_5m_ratio'),
                dataIndex: 'write_5m_ratio',
                slotName: 'write_5m_ratio',
                align: 'center' as const,
                width: 100,
              },
              {
                title: t('model.label.tiered.write_1h_ratio'),
                dataIndex: 'write_1h_ratio',
                slotName: 'write_1h_ratio',
                align: 'center' as const,
                width: 100,
              },
            ]
          : []),
        ...(hasCacheTTLPrice(tieredTextCachePricing.value)
          ? [
              {
                title: t('model.label.tiered.write_30m_ratio'),
                dataIndex: 'write_30m_ratio',
                slotName: 'write_30m_ratio',
                align: 'center' as const,
                width: 100,
              },
              {
                title: t('model.label.tiered.write_12h_ratio'),
                dataIndex: 'write_12h_ratio',
                slotName: 'write_12h_ratio',
                align: 'center' as const,
                width: 100,
              },
            ]
          : []),
      ],
    },
  ]);

  // 图像
  const imagePricing = ref<ImagePricing[]>([]);
  const imagePricingColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.image'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('model.label.input_ratio'),
          dataIndex: 'input_ratio',
          slotName: 'input_ratio',
          align: 'center',
          width: 200,
        },
        {
          title: t('model.label.output_ratio'),
          dataIndex: 'output_ratio',
          slotName: 'output_ratio',
          align: 'center',
          width: 200,
        },
      ],
    },
  ]);

  // 图像生成
  const imageGenerationPricing = ref<ImageGenerationPricing[]>([]);
  const imageGenerationPricingColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.image_generation'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('model.label.image.generation.mode'),
          dataIndex: 'mode',
          slotName: 'mode',
          align: 'center',
          width: 150,
        },
        {
          title: t('model.label.image.generation.quality'),
          dataIndex: 'quality',
          slotName: 'quality',
          align: 'center',
          width: 150,
        },
        {
          title: t('model.label.image.generation.width_height'),
          dataIndex: 'width',
          slotName: 'width',
          align: 'center',
          width: 200,
        },
        {
          title: t('model.label.image.generation.once_ratio'),
          dataIndex: 'once_ratio',
          slotName: 'once_ratio',
          align: 'center',
          width: 150,
        },
        {
          title: t('model.label.is_default'),
          dataIndex: 'is_default',
          slotName: 'is_default',
          align: 'center',
          width: 150,
        },
      ],
    },
  ]);

  // 图层拆分
  const layerDecompPricing = ref<LayerDecompPricing[]>([]);
  const layerDecompPricingColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.layer_decomp'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('model.label.image.generation.mode'),
          dataIndex: 'mode',
          slotName: 'mode',
          align: 'center',
          width: 150,
        },
        {
          title: t('model.label.image.generation.quality'),
          dataIndex: 'quality',
          slotName: 'quality',
          align: 'center',
          width: 150,
        },
        {
          title: t('model.label.image.generation.width_height'),
          dataIndex: 'width',
          slotName: 'width',
          align: 'center',
          width: 200,
        },
        {
          title: t('model.label.image.generation.once_ratio'),
          dataIndex: 'once_ratio',
          slotName: 'once_ratio',
          align: 'center',
          width: 150,
        },
        {
          title: t('model.label.is_default'),
          dataIndex: 'is_default',
          slotName: 'is_default',
          align: 'center',
          width: 150,
        },
      ],
    },
  ]);

  // 图像缓存
  const imageCachePricing = ref<CachePricing[]>([]);
  const imageCachePricingColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.image_cache'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('model.label.read_ratio'),
          dataIndex: 'read_ratio',
          slotName: 'read_ratio',
          align: 'center',
          width: 200,
        },
      ],
    },
  ]);

  // 识图
  const visionPricing = ref<VisionPricing[]>([]);
  const visionPricingColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.vision'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('model.label.mode'),
          dataIndex: 'mode',
          slotName: 'mode',
          align: 'center',
          width: 200,
        },
        {
          title: t('model.label.vision.once_ratio'),
          dataIndex: 'once_ratio',
          slotName: 'once_ratio',
          align: 'center',
          width: 200,
        },
        {
          title: t('model.label.is_default'),
          dataIndex: 'is_default',
          slotName: 'is_default',
          align: 'center',
          width: 200,
        },
      ],
    },
  ]);

  // 视频
  const videoPricing = ref<VideoPricing[]>([]);
  const videoPricingColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.video'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('model.label.input_ratio'),
          dataIndex: 'input_ratio',
          slotName: 'input_ratio',
          align: 'center',
          width: 200,
        },
        {
          title: t('model.label.output_ratio'),
          dataIndex: 'output_ratio',
          slotName: 'output_ratio',
          align: 'center',
          width: 200,
        },
      ],
    },
  ]);

  // 视频生成
  const videoGenerationPricing = ref<VideoGenerationPricing[]>([]);
  const videoGenerationPricingColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.video_generation'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('model.label.video_generation.mode'),
          dataIndex: 'mode',
          slotName: 'video_mode',
          align: 'center',
          width: 150,
        },
        {
          title: t('model.label.video_generation.width_height'),
          dataIndex: 'width',
          slotName: 'width',
          align: 'center',
          width: 200,
        },
        {
          title: t('model.label.video_generation.once_ratio'),
          dataIndex: 'once_ratio',
          slotName: 'once_ratio',
          align: 'center',
          width: 200,
        },
        {
          title: t('model.label.is_default'),
          dataIndex: 'is_default',
          slotName: 'is_default',
          align: 'center',
          width: 200,
        },
      ],
    },
  ]);

  // 视频缓存
  const videoCachePricing = ref<CachePricing[]>([]);
  const videoCachePricingColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.video_cache'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('model.label.read_ratio'),
          dataIndex: 'read_ratio',
          slotName: 'read_ratio',
          align: 'center',
          width: 200,
        },
      ],
    },
  ]);

  // 搜索
  const searchPricing = ref<SearchPricing[]>([]);
  const searchPricingColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.search'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('model.label.search.context_size'),
          dataIndex: 'context_size',
          slotName: 'context_size',
          align: 'center',
          width: 200,
        },
        {
          title: t('model.label.search.once_ratio'),
          dataIndex: 'once_ratio',
          slotName: 'once_ratio',
          align: 'center',
          width: 200,
        },
        {
          title: t('model.label.is_default'),
          dataIndex: 'is_default',
          slotName: 'is_default',
          align: 'center',
          width: 200,
        },
      ],
    },
  ]);

  // 一次
  const oncePricing = ref<OncePricing[]>([]);
  const oncePricingColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.once'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('model.label.once_ratio'),
          dataIndex: 'once_ratio',
          slotName: 'once_ratio',
          align: 'center',
          width: 200,
        },
      ],
    },
  ]);

  const handlePricing = () => {
    // 文本
    if (pricing.value.billing_items.includes('text')) {
      textPricing.value = pricing.value.text;
    }

    // 文本缓存
    if (pricing.value.billing_items.includes('text_cache')) {
      if (isClaudeProvider.value) {
        pricing.value.text_cache?.forEach((item: CachePricing) => {
          if (
            !item.write_5m_ratio &&
            !item.write_1h_ratio &&
            item.write_ratio
          ) {
            item.write_5m_ratio = item.write_ratio;
            item.write_ratio = null;
          }
        });
      }
      textCachePricing.value = pricing.value.text_cache;
    }

    // 音频
    if (pricing.value.billing_items.includes('audio')) {
      audioPricing.value[0] = pricing.value.audio;
    }

    if (
      audioPricingColumns.value[0].children &&
      audioPricingColumns.value[0].children.length > 2
    ) {
      audioPricingColumns.value[0].children.splice(2, 1);
    }

    // 音频缓存
    if (pricing.value.billing_items.includes('audio_cache')) {
      audioCachePricing.value[0] = pricing.value.audio_cache;

      if (pricing.value.billing_items.includes('audio')) {
        audioPricing.value[0].read_ratio = pricing.value.audio_cache.read_ratio;
        if (audioPricingColumns.value[0].children) {
          audioPricingColumns.value[0].children.push({
            title: t('model.label.read_ratio'),
            dataIndex: 'read_ratio',
            slotName: 'read_ratio',
            align: 'center',
            width: 200,
          });
        }
      }
    }

    // 阶梯文本
    if (pricing.value.billing_items.includes('tiered_text')) {
      tieredTextPricing.value = pricing.value.tiered_text;
    }

    // 阶梯文本缓存
    if (pricing.value.billing_items.includes('tiered_text_cache')) {
      if (isClaudeProvider.value) {
        pricing.value.tiered_text_cache?.forEach((item: CachePricing) => {
          if (
            !item.write_5m_ratio &&
            !item.write_1h_ratio &&
            item.write_ratio
          ) {
            item.write_5m_ratio = item.write_ratio;
            item.write_ratio = null;
          }
        });
      }
      tieredTextCachePricing.value = pricing.value.tiered_text_cache;
    }

    // 图像
    if (pricing.value.billing_items.includes('image')) {
      imagePricing.value[0] = pricing.value.image;
    }

    if (
      imagePricingColumns.value[0].children &&
      imagePricingColumns.value[0].children.length > 2
    ) {
      imagePricingColumns.value[0].children.splice(2, 1);
    }

    // 图像生成
    if (pricing.value.billing_items.includes('image_generation')) {
      imageGenerationPricing.value = pricing.value.image_generation;
    }

    // 图层拆分
    if (pricing.value.billing_items.includes('layer_decomp')) {
      layerDecompPricing.value = pricing.value.layer_decomp;
    }

    // 图像缓存
    if (pricing.value.billing_items.includes('image_cache')) {
      imageCachePricing.value[0] = pricing.value.image_cache;

      if (pricing.value.billing_items.includes('image')) {
        imagePricing.value[0].read_ratio = pricing.value.image_cache.read_ratio;
        if (imagePricingColumns.value[0].children) {
          imagePricingColumns.value[0].children.push({
            title: t('model.label.read_ratio'),
            dataIndex: 'read_ratio',
            slotName: 'read_ratio',
            align: 'center',
            width: 200,
          });
        }
      }
    }

    // 识图
    if (pricing.value.billing_items.includes('vision')) {
      visionPricing.value = pricing.value.vision;
    }

    // 视频
    if (pricing.value.billing_items.includes('video')) {
      videoPricing.value[0] = pricing.value.video;
    }

    if (
      videoPricingColumns.value[0].children &&
      videoPricingColumns.value[0].children.length > 2
    ) {
      videoPricingColumns.value[0].children.splice(2, 1);
    }

    // 视频生成
    if (pricing.value.billing_items.includes('video_generation')) {
      videoGenerationPricing.value = pricing.value.video_generation;
    }

    // 视频缓存
    if (pricing.value.billing_items.includes('video_cache')) {
      videoCachePricing.value[0] = pricing.value.video_cache;

      if (pricing.value.billing_items.includes('video')) {
        videoPricing.value[0].read_ratio = pricing.value.video_cache.read_ratio;
        if (videoPricingColumns.value[0].children) {
          videoPricingColumns.value[0].children.push({
            title: t('model.label.read_ratio'),
            dataIndex: 'read_ratio',
            slotName: 'read_ratio',
            align: 'center',
            width: 200,
          });
        }
      }
    }

    // 搜索
    if (pricing.value.billing_items.includes('search')) {
      searchPricing.value = pricing.value.search;
    }

    // 一次
    if (pricing.value.billing_items.includes('once')) {
      oncePricing.value[0] = pricing.value.once;
    }
  };

  watch(
    () => props.modelValue,
    (val) => {
      pricing.value = val;
      handlePricing();
    },
    { deep: true, immediate: true }
  );

  watch(
    () => props.timeRules,
    (val) => {
      timeRules.value = val || [];
    },
    { deep: true }
  );

  function formatMs(ms: number): string {
    if (!ms) {
      return '00:00';
    }
    const totalMinutes = Math.floor(ms / 60000);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(
      2,
      '0'
    )}`;
  }

  function formatDays(rule: any): string {
    if (!rule.days || rule.days.length === 0) return t('common.all');
    if (rule.day_mode === 'month') {
      return rule.days
        .map((d: number) => d + t('time_rule.label.day_suffix'))
        .join('、');
    }
    return rule.days
      .map((d: number) => t(`time_rule.dict.week.${d}`))
      .join('、');
  }
</script>

<script lang="ts">
  export default {
    name: 'PricingDetail',
  };
</script>

<style lang="less" scoped>
  .pricing-detail-table-spacing {
    margin-bottom: 10px;
  }

  .priority-tooltip {
    cursor: pointer;
    color: var(--color-text-3);
  }
</style>
