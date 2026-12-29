<template>
  <!-- 总花费 -->
  <a-table
    :columns="totalSpendColumns"
    :data="totalSpend"
    :pagination="false"
    :bordered="false"
    class="spend-detail-table-spacing"
  >
    <!-- 文本 -->
    <template #text="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.text.spend_tokens"
      />
    </template>

    <!-- 文本缓存 -->
    <template #text_cache="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.text_cache.spend_tokens"
      />
    </template>

    <!-- 音频 -->
    <template #audio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.audio.spend_tokens"
      />
    </template>

    <!-- 音频缓存 -->
    <template #audio_cache="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.audio_cache.spend_tokens"
      />
    </template>

    <!-- 阶梯文本 -->
    <template #tiered_text="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.tiered_text.spend_tokens"
      />
    </template>

    <!-- 阶梯文本缓存 -->
    <template #tiered_text_cache="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.tiered_text_cache.spend_tokens"
      />
    </template>

    <!-- 图像 -->
    <template #image="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.image.spend_tokens"
      />
    </template>

    <!-- 图像生成 -->
    <template #image_generation="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.image_generation.spend_tokens"
      />
    </template>

    <!-- 图层拆分 -->
    <template #layer_decomp="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.layer_decomp.spend_tokens"
      />
    </template>

    <!-- 图像缓存 -->
    <template #image_cache="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.image_cache.spend_tokens"
      />
    </template>

    <!-- 识图 -->
    <template #vision="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.vision.spend_tokens"
      />
    </template>

    <!-- 视频 -->
    <template #video="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.video.spend_tokens"
      />
    </template>

    <!-- 视频生成 -->
    <template #video_generation="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.video_generation.spend_tokens"
      />
    </template>

    <!-- 视频缓存 -->
    <template #video_cache="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.video_cache.spend_tokens"
      />
    </template>

    <!-- 搜索 -->
    <template #search="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.search.spend_tokens"
      />
    </template>

    <!-- 一次 -->
    <template #once="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.once.spend_tokens"
      />
    </template>

    <!-- 模型倍率 -->
    <template #model_time_rule="{ record }">
      <template v-if="record.model_time_rule">
        {{ record.model_time_rule.name }}
        {{ Number(record.model_time_rule.discount.toFixed(6)) }}x
      </template>
      <template v-else>-</template>
    </template>

    <!-- 分组倍率 -->
    <template #group_time_rule="{ record }">
      <template v-if="record.group_time_rule">
        {{ record.group_time_rule.name }}
        {{ Number(record.group_time_rule.discount.toFixed(6)) }}x
      </template>
      <template v-else>-</template>
    </template>

    <!-- 总花费 -->
    <template #total_spend_tokens="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.total_spend_tokens"
      />
    </template>
  </a-table>

  <!-- 文本 -->
  <a-table
    v-if="spend.billing_items.includes('text') && textSpend.length"
    :columns="textSpendColumns"
    :data="textSpend"
    :pagination="false"
    :bordered="false"
    class="spend-detail-table-spacing"
  >
    <template #service_tier="{ record }">
      {{
        record.pricing.service_tier
          ? $t(`model.dict.service_tier.${record.pricing.service_tier}`)
          : '-'
      }}
    </template>
    <template #mode="{ record }">
      {{
        record.pricing.mode ? $t(`model.dict.mode.${record.pricing.mode}`) : '-'
      }}
    </template>
    <template #input_tokens="{ record }">
      {{ parseQuota(record.input_tokens) || '0' }}
    </template>
    <template #input_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.input_ratio"
      />
      / M
    </template>
    <template #output_tokens="{ record }">
      {{ parseQuota(record.output_tokens) || '0' }}
    </template>
    <template #output_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.output_ratio"
      />
      / M
    </template>
    <template #reasoning_tokens="{ record }">
      {{ parseQuota(record.reasoning_tokens) || '0' }}
    </template>
    <template #reasoning_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.reasoning_ratio"
      />
      / M
    </template>
    <template #spend_tokens="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.spend_tokens"
      />
    </template>
  </a-table>

  <!-- 文本缓存 -->
  <a-table
    v-if="spend.billing_items.includes('text_cache') && textCacheSpend.length"
    :columns="textCacheSpendColumns"
    :data="textCacheSpend"
    :pagination="false"
    :bordered="false"
    class="spend-detail-table-spacing"
  >
    <template #service_tier="{ record }">
      {{
        record.pricing.service_tier
          ? $t(`model.dict.service_tier.${record.pricing.service_tier}`)
          : '-'
      }}
    </template>
    <template #mode="{ record }">
      {{
        record.pricing.mode ? $t(`model.dict.mode.${record.pricing.mode}`) : '-'
      }}
    </template>
    <template #read_tokens="{ record }">
      {{ parseQuota(record.read_tokens) || '0' }}
    </template>
    <template #read_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.read_ratio"
      />
      / M
    </template>
    <template #write_tokens="{ record }">
      {{ parseQuota(record.write_tokens) || '0' }}
    </template>
    <template #write_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.write_ratio"
      />
      / M
    </template>
    <template #write_5m_tokens="{ record }">
      {{ parseQuota(record.write_5m_tokens) || '0' }}
    </template>
    <template #write_5m_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.write_5m_ratio"
      />
      / M
    </template>
    <template #write_1h_tokens="{ record }">
      {{ parseQuota(record.write_1h_tokens) || '0' }}
    </template>
    <template #write_1h_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.write_1h_ratio"
      />
      / M
    </template>
    <template #write_30m_tokens="{ record }">
      {{ parseQuota(record.write_30m_tokens) || '0' }}
    </template>
    <template #write_30m_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="write30MPrice(record.pricing)"
      />
      / M
    </template>
    <template #write_12h_tokens="{ record }">
      {{ parseQuota(record.write_12h_tokens) || '0' }}
    </template>
    <template #write_12h_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="write12HPrice(record.pricing)"
      />
      / M
    </template>
    <template #spend_tokens="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.spend_tokens"
      />
    </template>
  </a-table>

  <!-- 音频 -->
  <a-table
    v-if="spend.billing_items.includes('audio') && audioSpend.length"
    :columns="audioSpendColumns"
    :data="audioSpend"
    :pagination="false"
    :bordered="false"
    class="spend-detail-table-spacing"
  >
    <template #input_tokens="{ record }">
      {{ parseQuota(record.input_tokens) || '0' }}
    </template>
    <template #input_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.input_ratio"
      />
      / M
    </template>
    <template #output_tokens="{ record }">
      {{
        modelType === 5 || modelType === 6
          ? record.output_tokens / 1000000 || '0'
          : record.output_tokens || '0'
      }}
    </template>
    <template #output_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.output_ratio"
      />
      {{ modelType === 5 || modelType === 6 ? '/ min' : '/ M' }}
    </template>
    <template #spend_tokens="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.spend_tokens"
      />
    </template>
  </a-table>

  <!-- 音频缓存 -->
  <a-table
    v-if="spend.billing_items.includes('audio_cache') && audioCacheSpend.length"
    :columns="audioCacheSpendColumns"
    :data="audioCacheSpend"
    :pagination="false"
    :bordered="false"
    class="spend-detail-table-spacing"
  >
    <template #read_tokens="{ record }">
      {{ parseQuota(record.read_tokens) || '0' }}
    </template>
    <template #read_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.read_ratio"
      />
      / M
    </template>
    <template #spend_tokens="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.spend_tokens"
      />
    </template>
  </a-table>

  <!-- 阶梯文本 -->
  <a-table
    v-if="spend.billing_items.includes('tiered_text') && tieredTextSpend.length"
    :columns="tieredTextSpendColumns"
    :data="tieredTextSpend"
    :pagination="false"
    :bordered="false"
    class="spend-detail-table-spacing"
  >
    <template #service_tier="{ record }">
      {{
        record.pricing.service_tier
          ? $t(`model.dict.service_tier.${record.pricing.service_tier}`)
          : '-'
      }}
    </template>
    <template #mode="{ record }">
      {{
        record.pricing.mode ? $t(`model.dict.mode.${record.pricing.mode}`) : '-'
      }}
    </template>
    <template #gt="{ record }">
      {{ record.pricing.gt }}k - {{ record.pricing.lte }}k
    </template>
    <template #input_tokens="{ record }">
      {{ parseQuota(record.input_tokens) || '0' }}
    </template>
    <template #input_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.input_ratio"
      />
      / M
    </template>
    <template #output_tokens="{ record }">
      {{ parseQuota(record.output_tokens) || '0' }}
    </template>
    <template #output_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.output_ratio"
      />
      / M
    </template>
    <template #reasoning_tokens="{ record }">
      {{ parseQuota(record.reasoning_tokens) || '0' }}
    </template>
    <template #reasoning_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.reasoning_ratio"
      />
      / M
    </template>
    <template #spend_tokens="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.spend_tokens"
      />
    </template>
  </a-table>

  <!-- 阶梯文本缓存 -->
  <a-table
    v-if="
      spend.billing_items.includes('tiered_text_cache') &&
      tieredTextCacheSpend.length
    "
    :columns="tieredTextCacheSpendColumns"
    :data="tieredTextCacheSpend"
    :pagination="false"
    :bordered="false"
    class="spend-detail-table-spacing"
  >
    <template #service_tier="{ record }">
      {{
        record.pricing.service_tier
          ? $t(`model.dict.service_tier.${record.pricing.service_tier}`)
          : '-'
      }}
    </template>
    <template #mode="{ record }">
      {{
        record.pricing.mode ? $t(`model.dict.mode.${record.pricing.mode}`) : '-'
      }}
    </template>
    <template #gt="{ record }">
      {{ record.pricing.gt }}k - {{ record.pricing.lte }}k
    </template>
    <template #read_tokens="{ record }">
      {{ parseQuota(record.read_tokens) || '0' }}
    </template>
    <template #read_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.read_ratio"
      />
      / M
    </template>
    <template #write_tokens="{ record }">
      {{ parseQuota(record.write_tokens) || '0' }}
    </template>
    <template #write_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.write_ratio"
      />
      / M
    </template>
    <template #write_5m_tokens="{ record }">
      {{ parseQuota(record.write_5m_tokens) || '0' }}
    </template>
    <template #write_5m_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.write_5m_ratio"
      />
      / M
    </template>
    <template #write_1h_tokens="{ record }">
      {{ parseQuota(record.write_1h_tokens) || '0' }}
    </template>
    <template #write_1h_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.write_1h_ratio"
      />
      / M
    </template>
    <template #write_30m_tokens="{ record }">
      {{ parseQuota(record.write_30m_tokens) || '0' }}
    </template>
    <template #write_30m_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="write30MPrice(record.pricing)"
      />
      / M
    </template>
    <template #write_12h_tokens="{ record }">
      {{ parseQuota(record.write_12h_tokens) || '0' }}
    </template>
    <template #write_12h_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="write12HPrice(record.pricing)"
      />
      / M
    </template>
    <template #spend_tokens="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.spend_tokens"
      />
    </template>
  </a-table>

  <!-- 图像 -->
  <a-table
    v-if="spend.billing_items.includes('image') && imageSpend.length"
    :columns="imageSpendColumns"
    :data="imageSpend"
    :pagination="false"
    :bordered="false"
    class="spend-detail-table-spacing"
  >
    <template #input_tokens="{ record }">
      {{ parseQuota(record.input_tokens) || '0' }}
    </template>
    <template #input_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.input_ratio"
      />
      / M
    </template>
    <template #output_tokens="{ record }">
      {{ parseQuota(record.output_tokens) || '0' }}
    </template>
    <template #output_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.output_ratio"
      />
      / M
    </template>
    <template #spend_tokens="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.spend_tokens"
      />
    </template>
  </a-table>

  <!-- 图像生成 -->
  <a-table
    v-if="
      spend.billing_items.includes('image_generation') &&
      imageGenerationSpend.length
    "
    :columns="imageGenerationSpendColumns"
    :data="imageGenerationSpend"
    :pagination="false"
    :bordered="false"
    class="spend-detail-table-spacing"
  >
    <template #mode="{ record }">
      {{ formatImageGenerationMode(record.pricing) }}
    </template>
    <template #quality="{ record }">
      {{ record.pricing.quality || '-' }}
    </template>
    <template #width="{ record }">
      {{ formatImageGenerationSize(record.pricing) }}
    </template>
    <template #n="{ record }"> {{ record.n || '0' }} </template>
    <template #once_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.once_ratio"
      />
      /
      {{ $t('unit.piece') }}
    </template>
    <template #spend_tokens="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.spend_tokens"
      />
    </template>
  </a-table>

  <!-- 图层拆分 -->
  <a-table
    v-if="
      spend.billing_items?.includes('layer_decomp') && layerDecompSpend.length
    "
    :columns="layerDecompSpendColumns"
    :data="layerDecompSpend"
    :pagination="false"
    :bordered="false"
    class="spend-detail-table-spacing"
  >
    <template #mode="{ record }">
      {{ formatImageGenerationMode(record.pricing) }}
    </template>
    <template #quality="{ record }">
      {{ record.pricing.quality || '-' }}
    </template>
    <template #width="{ record }">
      {{ formatImageGenerationSize(record.pricing) }}
    </template>
    <template #n="{ record }"> {{ record.n || '0' }} </template>
    <template #once_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.once_ratio"
      />
      /
      {{ $t('unit.piece') }}
    </template>
    <template #spend_tokens="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.spend_tokens"
      />
    </template>
  </a-table>

  <!-- 图像缓存 -->
  <a-table
    v-if="spend.billing_items.includes('image_cache') && imageCacheSpend.length"
    :columns="imageCacheSpendColumns"
    :data="imageCacheSpend"
    :pagination="false"
    :bordered="false"
    class="spend-detail-table-spacing"
  >
    <template #read_tokens="{ record }">
      {{ parseQuota(record.read_tokens) || '0' }}
    </template>
    <template #read_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.read_ratio"
      />
      / M
    </template>
    <template #spend_tokens="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.spend_tokens"
      />
    </template>
  </a-table>

  <!-- 识图 -->
  <a-table
    v-if="spend.billing_items.includes('vision') && visionSpend.length"
    :columns="visionSpendColumns"
    :data="visionSpend"
    :pagination="false"
    :bordered="false"
    class="spend-detail-table-spacing"
  >
    <template #mode="{ record }">
      {{ record.pricing.mode }}
    </template>
    <template #once_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.once_ratio"
      />
      /
      {{ $t('unit.piece') }}
    </template>
    <template #spend_tokens="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.spend_tokens"
      />
    </template>
  </a-table>

  <!-- 视频 -->
  <a-table
    v-if="spend.billing_items.includes('video') && videoSpend.length"
    :columns="videoSpendColumns"
    :data="videoSpend"
    :pagination="false"
    :bordered="false"
    class="spend-detail-table-spacing"
  >
    <template #input_tokens="{ record }">
      {{ parseQuota(record.input_tokens) || '0' }}
    </template>
    <template #input_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.input_ratio"
      />
      / M
    </template>
    <template #output_tokens="{ record }">
      {{ parseQuota(record.output_tokens) || '0' }}
    </template>
    <template #output_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.output_ratio"
      />
      / M
    </template>
    <template #spend_tokens="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.spend_tokens"
      />
    </template>
  </a-table>

  <!-- 视频生成 -->
  <a-table
    v-if="
      spend.billing_items.includes('video_generation') &&
      videoGenerationSpend.length
    "
    :columns="videoGenerationSpendColumns"
    :data="videoGenerationSpend"
    :pagination="false"
    :bordered="false"
    class="spend-detail-table-spacing"
  >
    <template #mode="{ record }">
      {{ $t(`model.dict.mode.${record.pricing.mode || 'no_video_input'}`) }}
    </template>
    <template #width="{ record }">
      <template
        v-if="record.pricing.mode === 'resolution' || record.pricing.resolution"
      >
        {{ record.pricing.resolution }}
      </template>
      <template v-else>
        {{ record.pricing.width }} × {{ record.pricing.height }}
      </template>
      <template v-for="item in getVideoConditions(record.pricing)" :key="item">
        <br />
        {{ item }}
      </template>
    </template>
    <template #seconds="{ record }">
      <template v-if="record.input_seconds">
        {{ $t('model.label.video_generation.input') }}
        {{ record.input_seconds }}
        <br />
        {{ $t('model.label.video_generation.output') }}
      </template>
      {{ record.output_seconds || record.seconds || '-' }}
      <template v-if="record.is_estimated">
        <br />
        {{ $t('log.columns.spend.video_generation.is_estimated') }}
      </template>
    </template>
    <template #input_tokens="{ record }">
      {{ record.input_tokens || '-' }}
    </template>
    <template #once_ratio="{ record }">
      <template v-if="record.pricing.input_ratio">
        {{ $t('model.label.video_generation.input') }}
        <Quota
          :currency-symbol="props.modelValue.currency_symbol"
          :model-value="record.pricing.input_ratio"
        />
        / {{ $t('unit.second') }}
        <br />
        {{ $t('model.label.video_generation.output') }}
      </template>
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.once_ratio"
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
    <template #spend_tokens="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.spend_tokens"
      />
    </template>
  </a-table>

  <!-- 视频缓存 -->
  <a-table
    v-if="spend.billing_items.includes('video_cache') && videoCacheSpend.length"
    :columns="videoCacheSpendColumns"
    :data="videoCacheSpend"
    :pagination="false"
    :bordered="false"
    class="spend-detail-table-spacing"
  >
    <template #read_tokens="{ record }">
      {{ parseQuota(record.read_tokens) || '0' }}
    </template>
    <template #read_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.read_ratio"
      />
      / M
    </template>
    <template #spend_tokens="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.spend_tokens"
      />
    </template>
  </a-table>

  <!-- 搜索 -->
  <a-table
    v-if="spend.billing_items.includes('search') && searchSpend.length"
    :columns="searchSpendColumns"
    :data="searchSpend"
    :pagination="false"
    :bordered="false"
    class="spend-detail-table-spacing"
  >
    <template #context_size="{ record }">
      {{ record.pricing.context_size }}
    </template>
    <template #once_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.once_ratio"
      />
      / {{ $t('unit.once') }}
    </template>
    <template #spend_tokens="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.spend_tokens"
      />
    </template>
  </a-table>

  <!-- 一次 -->
  <a-table
    v-if="spend.billing_items.includes('once') && onceSpend.length"
    :columns="onceSpendColumns"
    :data="onceSpend"
    :pagination="false"
    :bordered="false"
    class="spend-detail-table-spacing"
  >
    <template #input_tokens="{ record }">
      {{ parseQuota(record.input_tokens) || '0' }}
    </template>
    <template #output_tokens="{ record }">
      {{ parseQuota(record.output_tokens) || '0' }}
    </template>
    <template #once_ratio="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.pricing.once_ratio"
      />
      / {{ $t('unit.once') }}
    </template>
    <template #spend_tokens="{ record }">
      <Quota
        :currency-symbol="props.modelValue.currency_symbol"
        :model-value="record.spend_tokens"
      />
    </template>
  </a-table>
</template>

<script lang="ts" setup>
  import {
    hasCacheTTLPrice,
    hasCacheTTLTokens,
    write12HPrice,
    write30MPrice,
  } from '@/utils/cache-ttl';
  import { computed, ref, watch } from 'vue';
  import { useI18n } from 'vue-i18n';
  import useVideoPricing from '@/hooks/video-pricing';
  import { parseQuota, formatImageGenerationSize } from '@/utils/common';
  import type { TableColumnData } from '@arco-design/web-vue/es/table/interface';
  import {
    Spend,
    TextSpend,
    CacheSpend,
    AudioSpend,
    ImageSpend,
    ImageGenerationPricing,
    ImageGenerationSpend,
    LayerDecompPricing,
    LayerDecompSpend,
    VisionSpend,
    VideoSpend,
    VideoGenerationSpend,
    SearchSpend,
    OnceSpend,
  } from '@/api/common';
  import Quota from '@/views/common/quota.vue';

  const { t } = useI18n();
  const { getVideoConditions } = useVideoPricing();

  const props = defineProps<{
    modelValue: Spend;
    modelType: number;
    providerCode?: string;
    providerName?: string;
  }>();

  const spend = ref(props.modelValue);

  const formatImageGenerationMode = (
    pricing: ImageGenerationPricing | LayerDecompPricing
  ) => {
    if (pricing?.mode === 'pixel') {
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

  const tableHeaderCellStyle = { background: 'var(--color-bg-2)' };

  // 总花费
  const totalSpend = ref<Spend[]>([]);
  const totalSpendColumns = ref<TableColumnData[]>([
    {
      title: t('common.total.spend'),
      headerCellStyle: tableHeaderCellStyle,
    },
  ]);

  // 文本
  const textSpend = ref<TextSpend[]>([]);
  const textSpendColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.text'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('model.label.service_tier'),
          dataIndex: 'service_tier',
          slotName: 'service_tier',
          align: 'center',
          width: 80,
        },
        {
          title: t('model.label.mode'),
          dataIndex: 'mode',
          slotName: 'mode',
          align: 'center',
          width: 80,
        },
        {
          title: t('log.columns.spend.input_tokens'),
          dataIndex: 'input_tokens',
          slotName: 'input_tokens',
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
          title: t('log.columns.spend.output_tokens'),
          dataIndex: 'output_tokens',
          slotName: 'output_tokens',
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
          title: t('log.columns.spend.reasoning_tokens'),
          dataIndex: 'reasoning_tokens',
          slotName: 'reasoning_tokens',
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
        {
          title: t('log.columns.spend.spend_tokens'),
          dataIndex: 'spend_tokens',
          slotName: 'spend_tokens',
          align: 'center',
          width: 100,
        },
      ],
    },
  ]);

  // 文本缓存
  const textCacheSpend = ref<CacheSpend[]>([]);
  const textCacheSpendColumns = computed<TableColumnData[]>(() => [
    {
      title: t('dict.billing_items.text_cache'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('model.label.service_tier'),
          dataIndex: 'service_tier',
          slotName: 'service_tier',
          align: 'center',
          width: 80,
        },
        {
          title: t('model.label.mode'),
          dataIndex: 'mode',
          slotName: 'mode',
          align: 'center',
          width: 80,
        },
        {
          title: t('log.columns.spend.read_tokens'),
          dataIndex: 'read_tokens',
          slotName: 'read_tokens',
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
                title: t('log.columns.spend.write_tokens'),
                dataIndex: 'write_tokens',
                slotName: 'write_tokens',
                align: 'center' as const,
                width: 100,
              },
            ]
          : []),
        // 有分档价格时由下面的 30m/12h 价格代替
        ...(!isClaudeProvider.value &&
        !hasCacheTTLPrice([textCacheSpend.value[0]?.pricing])
          ? [
              {
                title: t('log.columns.spend.write_ratio'),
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
                title: t('log.columns.spend.write_5m_tokens'),
                dataIndex: 'write_5m_tokens',
                slotName: 'write_5m_tokens',
                align: 'center' as const,
                width: 120,
              },
              {
                title: t('log.columns.spend.write_5m_ratio'),
                dataIndex: 'write_5m_ratio',
                slotName: 'write_5m_ratio',
                align: 'center' as const,
                width: 100,
              },
              {
                title: t('log.columns.spend.write_1h_tokens'),
                dataIndex: 'write_1h_tokens',
                slotName: 'write_1h_tokens',
                align: 'center' as const,
                width: 120,
              },
              {
                title: t('log.columns.spend.write_1h_ratio'),
                dataIndex: 'write_1h_ratio',
                slotName: 'write_1h_ratio',
                align: 'center' as const,
                width: 100,
              },
            ]
          : []),
        ...(hasCacheTTLTokens(textCacheSpend.value)
          ? [
              {
                title: t('log.columns.spend.write_30m_tokens'),
                dataIndex: 'write_30m_tokens',
                slotName: 'write_30m_tokens',
                align: 'center' as const,
                width: 100,
              },
              {
                title: t('log.columns.spend.write_12h_tokens'),
                dataIndex: 'write_12h_tokens',
                slotName: 'write_12h_tokens',
                align: 'center' as const,
                width: 100,
              },
            ]
          : []),
        ...(hasCacheTTLPrice([textCacheSpend.value[0]?.pricing])
          ? [
              {
                title: t('log.columns.spend.write_30m_ratio'),
                dataIndex: 'write_30m_ratio',
                slotName: 'write_30m_ratio',
                align: 'center' as const,
                width: 90,
              },
              {
                title: t('log.columns.spend.write_12h_ratio'),
                dataIndex: 'write_12h_ratio',
                slotName: 'write_12h_ratio',
                align: 'center' as const,
                width: 90,
              },
            ]
          : []),
        {
          title: t('log.columns.spend.spend_tokens'),
          dataIndex: 'spend_tokens',
          slotName: 'spend_tokens',
          align: 'center',
          width: 100,
        },
      ],
    },
  ]);

  // 音频
  const audioSpend = ref<AudioSpend[]>([]);
  const audioSpendColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.audio'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t(
            props.modelType === 5
              ? 'log.columns.spend.audio.input_tokens'
              : 'log.columns.spend.input_tokens'
          ),
          dataIndex: 'input_tokens',
          slotName: 'input_tokens',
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
          title: t(
            props.modelType === 5 || props.modelType === 6
              ? 'log.columns.spend.audio.output_tokens'
              : 'log.columns.spend.output_tokens'
          ),
          dataIndex: 'output_tokens',
          slotName: 'output_tokens',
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
          title: t('log.columns.spend.spend_tokens'),
          dataIndex: 'spend_tokens',
          slotName: 'spend_tokens',
          align: 'center',
          width: 100,
        },
      ],
    },
  ]);

  // 音频缓存
  const audioCacheSpend = ref<CacheSpend[]>([]);
  const audioCacheSpendColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.audio_cache'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('log.columns.spend.read_tokens'),
          dataIndex: 'read_tokens',
          slotName: 'read_tokens',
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
        {
          title: t('log.columns.spend.spend_tokens'),
          dataIndex: 'spend_tokens',
          slotName: 'spend_tokens',
          align: 'center',
          width: 100,
        },
      ],
    },
  ]);

  // 阶梯文本
  const tieredTextSpend = ref<TextSpend[]>([]);
  const tieredTextSpendColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.tiered_text'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('model.label.service_tier'),
          dataIndex: 'service_tier',
          slotName: 'service_tier',
          align: 'center',
          width: 80,
        },
        {
          title: t('model.label.mode'),
          dataIndex: 'mode',
          slotName: 'mode',
          align: 'center',
          width: 80,
        },
        {
          title: t('log.columns.spend.tiered.input_tokens'),
          dataIndex: 'gt',
          slotName: 'gt',
          align: 'center',
          width: 120,
        },
        {
          title: t('log.columns.spend.input_tokens'),
          dataIndex: 'input_tokens',
          slotName: 'input_tokens',
          align: 'center',
          width: 110,
        },
        {
          title: t('model.label.tiered.input_ratio'),
          dataIndex: 'input_ratio',
          slotName: 'input_ratio',
          align: 'center',
          width: 100,
        },
        {
          title: t('log.columns.spend.output_tokens'),
          dataIndex: 'output_tokens',
          slotName: 'output_tokens',
          align: 'center',
          width: 110,
        },
        {
          title: t('model.label.tiered.output_ratio'),
          dataIndex: 'output_ratio',
          slotName: 'output_ratio',
          align: 'center',
          width: 100,
        },
        {
          title: t('log.columns.spend.reasoning_tokens'),
          dataIndex: 'reasoning_tokens',
          slotName: 'reasoning_tokens',
          align: 'center',
          width: 110,
        },
        {
          title: t('model.label.tiered.reasoning_ratio'),
          dataIndex: 'reasoning_ratio',
          slotName: 'reasoning_ratio',
          align: 'center',
          width: 100,
        },
        {
          title: t('log.columns.spend.spend_tokens'),
          dataIndex: 'spend_tokens',
          slotName: 'spend_tokens',
          align: 'center',
          width: 110,
        },
      ],
    },
  ]);

  // 阶梯文本缓存
  const tieredTextCacheSpend = ref<CacheSpend[]>([]);
  const tieredTextCacheSpendColumns = computed<TableColumnData[]>(() => [
    {
      title: t('dict.billing_items.tiered_text_cache'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('model.label.service_tier'),
          dataIndex: 'service_tier',
          slotName: 'service_tier',
          align: 'center',
          width: 80,
        },
        {
          title: t('model.label.mode'),
          dataIndex: 'mode',
          slotName: 'mode',
          align: 'center',
          width: 80,
        },
        {
          title: t('log.columns.spend.tiered.input_tokens'),
          dataIndex: 'gt',
          slotName: 'gt',
          align: 'center',
          width: 120,
        },
        {
          title: t('log.columns.spend.read_tokens'),
          dataIndex: 'read_tokens',
          slotName: 'read_tokens',
          align: 'center',
          width: 110,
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
                title: t('log.columns.spend.write_tokens'),
                dataIndex: 'write_tokens',
                slotName: 'write_tokens',
                align: 'center' as const,
                width: 100,
              },
            ]
          : []),
        // 有分档价格时由下面的 30m/12h 价格代替
        ...(!isClaudeProvider.value &&
        !hasCacheTTLPrice([tieredTextCacheSpend.value[0]?.pricing])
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
                title: t('log.columns.spend.write_5m_tokens'),
                dataIndex: 'write_5m_tokens',
                slotName: 'write_5m_tokens',
                align: 'center' as const,
                width: 120,
              },
              {
                title: t('log.columns.spend.write_5m_ratio'),
                dataIndex: 'write_5m_ratio',
                slotName: 'write_5m_ratio',
                align: 'center' as const,
                width: 100,
              },
              {
                title: t('log.columns.spend.write_1h_tokens'),
                dataIndex: 'write_1h_tokens',
                slotName: 'write_1h_tokens',
                align: 'center' as const,
                width: 120,
              },
              {
                title: t('log.columns.spend.write_1h_ratio'),
                dataIndex: 'write_1h_ratio',
                slotName: 'write_1h_ratio',
                align: 'center' as const,
                width: 100,
              },
            ]
          : []),
        ...(hasCacheTTLTokens(tieredTextCacheSpend.value)
          ? [
              {
                title: t('log.columns.spend.write_30m_tokens'),
                dataIndex: 'write_30m_tokens',
                slotName: 'write_30m_tokens',
                align: 'center' as const,
                width: 100,
              },
              {
                title: t('log.columns.spend.write_12h_tokens'),
                dataIndex: 'write_12h_tokens',
                slotName: 'write_12h_tokens',
                align: 'center' as const,
                width: 100,
              },
            ]
          : []),
        ...(hasCacheTTLPrice([tieredTextCacheSpend.value[0]?.pricing])
          ? [
              {
                title: t('log.columns.spend.write_30m_ratio'),
                dataIndex: 'write_30m_ratio',
                slotName: 'write_30m_ratio',
                align: 'center' as const,
                width: 90,
              },
              {
                title: t('log.columns.spend.write_12h_ratio'),
                dataIndex: 'write_12h_ratio',
                slotName: 'write_12h_ratio',
                align: 'center' as const,
                width: 90,
              },
            ]
          : []),
        {
          title: t('log.columns.spend.spend_tokens'),
          dataIndex: 'spend_tokens',
          slotName: 'spend_tokens',
          align: 'center',
          width: 100,
        },
      ],
    },
  ]);

  // 图像
  const imageSpend = ref<ImageSpend[]>([]);
  const imageSpendColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.image'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('log.columns.spend.input_tokens'),
          dataIndex: 'input_tokens',
          slotName: 'input_tokens',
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
          title: t('log.columns.spend.output_tokens'),
          dataIndex: 'output_tokens',
          slotName: 'output_tokens',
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
          title: t('log.columns.spend.spend_tokens'),
          dataIndex: 'spend_tokens',
          slotName: 'spend_tokens',
          align: 'center',
          width: 100,
        },
      ],
    },
  ]);

  // 图像生成
  const imageGenerationSpend = ref<ImageGenerationSpend[]>([]);
  const imageGenerationSpendColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.image_generation'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('model.label.image.generation.mode'),
          dataIndex: 'mode',
          slotName: 'mode',
          align: 'center',
          width: 100,
        },
        {
          title: t('model.label.image.generation.quality'),
          dataIndex: 'quality',
          slotName: 'quality',
          align: 'center',
          width: 100,
        },
        {
          title: t('model.label.image.generation.width_height'),
          dataIndex: 'width',
          slotName: 'width',
          align: 'center',
          width: 120,
        },
        {
          title: t('log.columns.spend.image.generation.n'),
          dataIndex: 'n',
          slotName: 'n',
          align: 'center',
          width: 100,
        },
        {
          title: t('model.label.image.generation.once_ratio'),
          dataIndex: 'once_ratio',
          slotName: 'once_ratio',
          align: 'center',
          width: 100,
        },
        {
          title: t('log.columns.spend.spend_tokens'),
          dataIndex: 'spend_tokens',
          slotName: 'spend_tokens',
          align: 'center',
          width: 100,
        },
      ],
    },
  ]);

  // 图层拆分
  const layerDecompSpend = ref<LayerDecompSpend[]>([]);
  const layerDecompSpendColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.layer_decomp'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('model.label.image.generation.mode'),
          dataIndex: 'mode',
          slotName: 'mode',
          align: 'center',
          width: 100,
        },
        {
          title: t('model.label.image.generation.quality'),
          dataIndex: 'quality',
          slotName: 'quality',
          align: 'center',
          width: 100,
        },
        {
          title: t('model.label.image.generation.width_height'),
          dataIndex: 'width',
          slotName: 'width',
          align: 'center',
          width: 120,
        },
        {
          title: t('log.columns.spend.image.generation.n'),
          dataIndex: 'n',
          slotName: 'n',
          align: 'center',
          width: 100,
        },
        {
          title: t('model.label.image.generation.once_ratio'),
          dataIndex: 'once_ratio',
          slotName: 'once_ratio',
          align: 'center',
          width: 100,
        },
        {
          title: t('log.columns.spend.spend_tokens'),
          dataIndex: 'spend_tokens',
          slotName: 'spend_tokens',
          align: 'center',
          width: 100,
        },
      ],
    },
  ]);

  // 图像缓存
  const imageCacheSpend = ref<CacheSpend[]>([]);
  const imageCacheSpendColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.image_cache'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('log.columns.spend.read_tokens'),
          dataIndex: 'read_tokens',
          slotName: 'read_tokens',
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
        {
          title: t('log.columns.spend.spend_tokens'),
          dataIndex: 'spend_tokens',
          slotName: 'spend_tokens',
          align: 'center',
          width: 100,
        },
      ],
    },
  ]);

  // 识图
  const visionSpend = ref<VisionSpend[]>([]);
  const visionSpendColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.vision'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('model.label.mode'),
          dataIndex: 'mode',
          slotName: 'mode',
          align: 'center',
          width: 100,
        },
        {
          title: t('model.label.vision.once_ratio'),
          dataIndex: 'once_ratio',
          slotName: 'once_ratio',
          align: 'center',
          width: 100,
        },
        {
          title: t('log.columns.spend.spend_tokens'),
          dataIndex: 'spend_tokens',
          slotName: 'spend_tokens',
          align: 'center',
          width: 100,
        },
      ],
    },
  ]);

  // 视频
  const videoSpend = ref<VideoSpend[]>([]);
  const videoSpendColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.video'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t(
            props.modelType === 5
              ? 'dict.billing_items.video.input_tokens'
              : 'log.columns.spend.input_tokens'
          ),
          dataIndex: 'input_tokens',
          slotName: 'input_tokens',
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
          title: t(
            props.modelType === 6
              ? 'dict.billing_items.video.output_tokens'
              : 'log.columns.spend.output_tokens'
          ),
          dataIndex: 'output_tokens',
          slotName: 'output_tokens',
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
          title: t('log.columns.spend.spend_tokens'),
          dataIndex: 'spend_tokens',
          slotName: 'spend_tokens',
          align: 'center',
          width: 100,
        },
      ],
    },
  ]);

  // 视频生成
  const videoGenerationSpend = ref<VideoGenerationSpend[]>([]);
  const videoGenerationSpendColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.video_generation'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('log.columns.spend.video_generation.mode'),
          dataIndex: 'mode',
          slotName: 'mode',
          align: 'center',
          width: 100,
        },
        {
          title: t('model.label.video_generation.width_height'),
          dataIndex: 'width',
          slotName: 'width',
          align: 'center',
          width: 100,
        },
        {
          title: t('log.columns.spend.video_generation.seconds'),
          dataIndex: 'seconds',
          slotName: 'seconds',
          align: 'center',
          width: 100,
        },
        {
          title: t('log.columns.spend.input_tokens'),
          dataIndex: 'input_tokens',
          slotName: 'input_tokens',
          align: 'center',
          width: 100,
        },
        {
          title: t('model.label.video_generation.once_ratio'),
          dataIndex: 'once_ratio',
          slotName: 'once_ratio',
          align: 'center',
          width: 100,
        },
        {
          title: t('log.columns.spend.spend_tokens'),
          dataIndex: 'spend_tokens',
          slotName: 'spend_tokens',
          align: 'center',
          width: 100,
        },
      ],
    },
  ]);

  // 视频缓存
  const videoCacheSpend = ref<CacheSpend[]>([]);
  const videoCacheSpendColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.video_cache'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('log.columns.spend.read_tokens'),
          dataIndex: 'read_tokens',
          slotName: 'read_tokens',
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
        {
          title: t('log.columns.spend.spend_tokens'),
          dataIndex: 'spend_tokens',
          slotName: 'spend_tokens',
          align: 'center',
          width: 100,
        },
      ],
    },
  ]);

  // 搜索
  const searchSpend = ref<SearchSpend[]>([]);
  const searchSpendColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.search'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('model.label.search.context_size'),
          dataIndex: 'context_size',
          slotName: 'context_size',
          align: 'center',
          width: 100,
        },
        {
          title: t('model.label.search.once_ratio'),
          dataIndex: 'once_ratio',
          slotName: 'once_ratio',
          align: 'center',
          width: 100,
        },
        {
          title: t('log.columns.spend.spend_tokens'),
          dataIndex: 'spend_tokens',
          slotName: 'spend_tokens',
          align: 'center',
          width: 100,
        },
      ],
    },
  ]);

  // 一次
  const onceSpend = ref<OnceSpend[]>([]);
  const onceSpendColumns = ref<TableColumnData[]>([
    {
      title: t('dict.billing_items.once'),
      headerCellStyle: tableHeaderCellStyle,
      children: [
        {
          title: t('log.columns.spend.input_tokens'),
          dataIndex: 'input_tokens',
          slotName: 'input_tokens',
          align: 'center',
          width: 100,
        },
        {
          title: t('log.columns.spend.output_tokens'),
          dataIndex: 'output_tokens',
          slotName: 'output_tokens',
          align: 'center',
          width: 100,
        },
        {
          title: t('log.columns.spend.once_ratio'),
          dataIndex: 'once_ratio',
          slotName: 'once_ratio',
          align: 'center',
          width: 100,
        },
        {
          title: t('log.columns.spend.spend_tokens'),
          dataIndex: 'spend_tokens',
          slotName: 'spend_tokens',
          align: 'center',
          width: 100,
        },
      ],
    },
  ]);

  const handleSpend = () => {
    // 总花费
    totalSpend.value[0] = spend.value;
    totalSpendColumns.value[0].children = [];

    // 文本
    if (spend.value.billing_items.includes('text') && spend.value.text) {
      textSpend.value[0] = spend.value.text;
      totalSpendColumns.value[0].children.push({
        title: t('dict.billing_items.text'),
        dataIndex: 'text',
        slotName: 'text',
        align: 'center',
        width: 100,
      });
    }

    // 文本缓存
    if (
      spend.value.billing_items.includes('text_cache') &&
      spend.value.text_cache
    ) {
      if (
        isClaudeProvider.value &&
        !spend.value.text_cache.write_5m_tokens &&
        !spend.value.text_cache.write_1h_tokens &&
        spend.value.text_cache.write_tokens
      ) {
        spend.value.text_cache.write_5m_tokens =
          spend.value.text_cache.write_tokens;
        if (spend.value.text_cache.pricing) {
          spend.value.text_cache.pricing.write_5m_ratio =
            spend.value.text_cache.pricing.write_ratio;
        }
      }
      textCacheSpend.value[0] = spend.value.text_cache;
      totalSpendColumns.value[0].children.push({
        title: t('dict.billing_items.text_cache'),
        dataIndex: 'text_cache',
        slotName: 'text_cache',
        align: 'center',
        width: 100,
      });
    }

    // 音频
    if (spend.value.billing_items.includes('audio') && spend.value.audio) {
      audioSpend.value[0] = spend.value.audio;
      totalSpendColumns.value[0].children.push({
        title: t('dict.billing_items.audio'),
        dataIndex: 'audio',
        slotName: 'audio',
        align: 'center',
        width: 100,
      });
    }

    // 音频缓存
    if (
      spend.value.billing_items.includes('audio_cache') &&
      spend.value.audio_cache
    ) {
      audioCacheSpend.value[0] = spend.value.audio_cache;
      totalSpendColumns.value[0].children.push({
        title: t('dict.billing_items.audio_cache'),
        dataIndex: 'audio_cache',
        slotName: 'audio_cache',
        align: 'center',
        width: 100,
      });
    }

    // 阶梯文本
    if (
      spend.value.billing_items.includes('tiered_text') &&
      spend.value.tiered_text
    ) {
      tieredTextSpend.value[0] = spend.value.tiered_text;
      totalSpendColumns.value[0].children.push({
        title: t('dict.billing_items.tiered_text'),
        dataIndex: 'tiered_text',
        slotName: 'tiered_text',
        align: 'center',
        width: 100,
      });
    }

    // 阶梯文本缓存
    if (
      spend.value.billing_items.includes('tiered_text_cache') &&
      spend.value.tiered_text_cache
    ) {
      if (
        isClaudeProvider.value &&
        !spend.value.tiered_text_cache.write_5m_tokens &&
        !spend.value.tiered_text_cache.write_1h_tokens &&
        spend.value.tiered_text_cache.write_tokens
      ) {
        spend.value.tiered_text_cache.write_5m_tokens =
          spend.value.tiered_text_cache.write_tokens;
        if (spend.value.tiered_text_cache.pricing) {
          spend.value.tiered_text_cache.pricing.write_5m_ratio =
            spend.value.tiered_text_cache.pricing.write_ratio;
        }
      }
      tieredTextCacheSpend.value[0] = spend.value.tiered_text_cache;
      totalSpendColumns.value[0].children.push({
        title: t('dict.billing_items.tiered_text_cache'),
        dataIndex: 'tiered_text_cache',
        slotName: 'tiered_text_cache',
        align: 'center',
        width: 100,
      });
    }

    // 图像
    if (spend.value.billing_items.includes('image') && spend.value.image) {
      imageSpend.value[0] = spend.value.image;
      totalSpendColumns.value[0].children.push({
        title: t('dict.billing_items.image'),
        dataIndex: 'image',
        slotName: 'image',
        align: 'center',
        width: 100,
      });
    }

    // 图像生成
    if (
      spend.value.billing_items.includes('image_generation') &&
      spend.value.image_generation
    ) {
      imageGenerationSpend.value[0] = spend.value.image_generation;
      totalSpendColumns.value[0].children.push({
        title: t('dict.billing_items.image_generation'),
        dataIndex: 'image_generation',
        slotName: 'image_generation',
        align: 'center',
        width: 100,
      });
    }

    // 图层拆分
    if (
      spend.value.billing_items?.includes('layer_decomp') &&
      spend.value.layer_decomp
    ) {
      layerDecompSpend.value[0] = spend.value.layer_decomp;
      totalSpendColumns.value[0].children.push({
        title: t('dict.billing_items.layer_decomp'),
        dataIndex: 'layer_decomp',
        slotName: 'layer_decomp',
        align: 'center',
        width: 100,
      });
    }

    // 图像缓存
    if (
      spend.value.billing_items.includes('image_cache') &&
      spend.value.image_cache
    ) {
      imageCacheSpend.value[0] = spend.value.image_cache;
      totalSpendColumns.value[0].children.push({
        title: t('dict.billing_items.image_cache'),
        dataIndex: 'image_cache',
        slotName: 'image_cache',
        align: 'center',
        width: 100,
      });
    }

    // 识图
    if (spend.value.billing_items.includes('vision') && spend.value.vision) {
      visionSpend.value[0] = spend.value.vision;
      totalSpendColumns.value[0].children.push({
        title: t('dict.billing_items.vision'),
        dataIndex: 'vision',
        slotName: 'vision',
        align: 'center',
        width: 100,
      });
    }

    // 视频
    if (spend.value.billing_items.includes('video') && spend.value.video) {
      videoSpend.value[0] = spend.value.video;
      totalSpendColumns.value[0].children.push({
        title: t('dict.billing_items.video'),
        dataIndex: 'video',
        slotName: 'video',
        align: 'center',
        width: 100,
      });
    }

    // 视频生成
    if (
      spend.value.billing_items.includes('video_generation') &&
      spend.value.video_generation
    ) {
      videoGenerationSpend.value[0] = spend.value.video_generation;
      totalSpendColumns.value[0].children.push({
        title: t('dict.billing_items.video_generation'),
        dataIndex: 'video_generation',
        slotName: 'video_generation',
        align: 'center',
        width: 100,
      });
    }

    // 视频缓存
    if (
      spend.value.billing_items.includes('video_cache') &&
      spend.value.video_cache
    ) {
      videoCacheSpend.value[0] = spend.value.video_cache;
      totalSpendColumns.value[0].children.push({
        title: t('dict.billing_items.video_cache'),
        dataIndex: 'video_cache',
        slotName: 'video_cache',
        align: 'center',
        width: 100,
      });
    }

    // 搜索
    if (spend.value.billing_items.includes('search') && spend.value.search) {
      searchSpend.value[0] = spend.value.search;
      totalSpendColumns.value[0].children.push({
        title: t('dict.billing_items.search'),
        dataIndex: 'search',
        slotName: 'search',
        align: 'center',
        width: 100,
      });
    }

    // 一次
    if (spend.value.billing_items.includes('once') && spend.value.once) {
      onceSpend.value[0] = spend.value.once;
      totalSpendColumns.value[0].children.push({
        title: t('dict.billing_items.once'),
        dataIndex: 'once',
        slotName: 'once',
        align: 'center',
        width: 100,
      });
    }

    // 模型倍率
    if (spend.value.model_time_rule) {
      totalSpendColumns.value[0].children.push({
        title: t('log.columns.spend.model_time_rule'),
        dataIndex: 'model_time_rule',
        slotName: 'model_time_rule',
        align: 'center',
        width: 120,
      });
    }

    // 分组倍率
    if (spend.value.group_time_rule) {
      totalSpendColumns.value[0].children.push({
        title: t('log.columns.spend.group_time_rule'),
        dataIndex: 'group_time_rule',
        slotName: 'group_time_rule',
        align: 'center',
        width: 120,
      });
    }

    // 总花费
    totalSpendColumns.value[0].children.push({
      title: t('common.total.spend'),
      dataIndex: 'total_spend_tokens',
      slotName: 'total_spend_tokens',
      align: 'center',
      width: 100,
    });
  };

  watch(
    () => props.modelValue,
    (val) => {
      spend.value = val;
      handleSpend();
    },
    { deep: true, immediate: true }
  );
</script>

<script lang="ts">
  export default {
    name: 'SpendDetail',
  };
</script>

<style lang="less" scoped>
  .spend-detail-table-spacing {
    margin-bottom: 15px;
  }

  :deep(.arco-table-cell) {
    padding: 9px 6px;
  }
</style>
