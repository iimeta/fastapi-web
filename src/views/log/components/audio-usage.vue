<template>
  <span>{{ text }}</span>
</template>

<script lang="ts" setup>
  import { computed } from 'vue';
  import { useI18n } from 'vue-i18n';
  import { AudioUsage } from '@/api/common';

  const props = defineProps<{ usage?: AudioUsage }>();

  const { t } = useI18n();

  const text = computed(() => {
    const { usage } = props;
    if (!usage) return '-';

    const items: [string, any][] = [
      ['voice', usage.voice_ids?.join(', ')],
      ['output_format', usage.output_format],
      ['characters', usage.characters],
      ['character_cost', usage.character_cost],
      ['seconds', usage.seconds],
      ['channels', usage.channels],
      ['voice_ratio', usage.voice_ratio],
      ['addons', usage.addons?.join(', ')],
      ['source', usage.source && t(`log.dict.audio_usage.${usage.source}`)],
    ];

    return items
      .filter(([, value]) => value)
      .map(
        ([name, value]) => `${t(`log.detail.audio_usage.${name}`)}: ${value}`
      )
      .join(' | ');
  });
</script>
