<template>
  <div class="elevenlabs-config">
    <a-alert type="warning" class="elevenlabs-tip">
      {{ $t('sys.config.tip.elevenlabs') }}
    </a-alert>
    <a-form-item
      v-for="item in modelFields"
      :key="item.field"
      :label="$t(`sys.config.label.elevenlabs.${item.field}`)"
    >
      <a-input
        v-model="config[item.field]"
        :placeholder="item.placeholder"
        allow-clear
      />
    </a-form-item>
    <a-form-item :label="$t('sys.config.label.elevenlabs.voices')">
      <div class="voice-list">
        <div v-for="(voice, index) in voices" :key="index" class="voice-item">
          <div class="voice-row voice-row-base">
            <a-input
              v-model="voice.voice_id"
              :placeholder="
                $t('sys.config.placeholder.elevenlabs.voice.voice_id')
              "
              allow-clear
            />
            <a-input
              v-model="voice.name"
              :placeholder="$t('sys.config.placeholder.elevenlabs.voice.name')"
              allow-clear
            />
            <a-select v-model="voice.scope">
              <a-option value="public">
                {{ $t('sys.config.dict.elevenlabs.scope.public') }}
              </a-option>
              <a-option value="private">
                {{ $t('sys.config.dict.elevenlabs.scope.private') }}
              </a-option>
            </a-select>
            <a-input-number
              v-model="voice.ratio"
              :placeholder="$t('sys.config.placeholder.elevenlabs.voice.ratio')"
              :min="0"
              allow-clear
            />
          </div>
          <div class="voice-row">
            <a-input-tag
              v-model="voice.aliases"
              :placeholder="
                $t('sys.config.placeholder.elevenlabs.voice.aliases')
              "
              allow-clear
            />
            <a-input-tag
              v-model="voice.user_ids"
              :placeholder="
                $t('sys.config.placeholder.elevenlabs.voice.user_ids')
              "
              allow-clear
            />
          </div>
          <div class="voice-row voice-row-agent">
            <a-select
              v-model="voice.model_agents"
              :placeholder="
                voice.scope === 'private'
                  ? $t(
                      'sys.config.placeholder.elevenlabs.voice.model_agents.private'
                    )
                  : $t('sys.config.placeholder.elevenlabs.voice.model_agents')
              "
              :options="modelAgentOptions"
              :max-tag-count="2"
              multiple
              allow-search
              allow-clear
            />
            <a-input
              v-model="voice.key_id"
              :placeholder="
                $t('sys.config.placeholder.elevenlabs.voice.key_id')
              "
              allow-clear
            />
            <a-button
              type="secondary"
              shape="circle"
              @click="handleVoiceDel(index)"
            >
              <icon-minus />
            </a-button>
          </div>
        </div>
        <a-button type="outline" @click="handleVoiceAdd">
          <template #icon><icon-plus /></template>
          {{ $t('sys.config.button.elevenlabs.voice_add') }}
        </a-button>
      </div>
    </a-form-item>
  </div>
</template>

<script lang="ts" setup>
  import { computed, onMounted, ref } from 'vue';
  import type { SelectOptionData } from '@arco-design/web-vue/es/select/interface';
  import { ElevenLabs } from '@/api/sys_config';
  import { queryModelAgentList } from '@/api/model_agent';

  type ModelField =
    | 'speech_model'
    | 'dialogue_model'
    | 'voice_changer_model'
    | 'sound_effects_model';

  const props = defineProps<{ modelValue: ElevenLabs }>();

  const config = ref(props.modelValue);

  // 占位内容为官方默认模型
  const modelFields: { field: ModelField; placeholder: string }[] = [
    { field: 'speech_model', placeholder: 'eleven_multilingual_v2' },
    { field: 'dialogue_model', placeholder: 'eleven_v3' },
    { field: 'voice_changer_model', placeholder: 'eleven_english_sts_v2' },
    { field: 'sound_effects_model', placeholder: 'eleven_text_to_sound_v2' },
  ];

  const voices = computed(() => config.value.voices);

  const handleVoiceAdd = () => {
    config.value.voices.push({
      voice_id: '',
      name: '',
      scope: 'public',
      aliases: [],
      model_agents: [],
      user_ids: [],
    });
  };

  const handleVoiceDel = (index: number) => {
    config.value.voices.splice(index, 1);
  };

  const modelAgentOptions = ref<SelectOptionData[]>([]);

  onMounted(async () => {
    const { data } = await queryModelAgentList();
    modelAgentOptions.value = (data.items || []).map((item) => ({
      label: item.name,
      value: item.id,
    }));
  });
</script>

<style scoped lang="less">
  .elevenlabs-config {
    width: 100%;
  }

  .elevenlabs-tip {
    margin-bottom: 16px;
  }

  .voice-list {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 12px;
    min-width: 0;
  }

  .voice-item {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 10px;
    border: 1px solid var(--color-border-2);
    border-radius: 6px;
  }

  .voice-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
  }

  .voice-row-base {
    grid-template-columns: 2fr 1.4fr 1.2fr 1.4fr;
  }

  .voice-row-agent {
    grid-template-columns: 1fr 1fr 32px;
  }
</style>
