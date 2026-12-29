import { useI18n } from 'vue-i18n';
import { VideoGenerationPricing } from '@/api/common';

// 视频生成价格档位的细分条件说明
export default function useVideoPricing() {
  const { t } = useI18n();

  const getVideoConditions = (p?: VideoGenerationPricing) => {
    const conditions: string[] = [];
    if (p?.video_input) {
      conditions.push(t(`model.dict.mode.${p.video_input}`));
    }
    if (p?.dynamic_range) {
      conditions.push(p.dynamic_range.toUpperCase());
    }
    if (p?.audio) {
      conditions.push(t(`model.dict.video_audio.${p.audio}`));
    }
    if (p?.served_model) {
      conditions.push(p.served_model);
    }
    return conditions;
  };

  return { getVideoConditions };
}
