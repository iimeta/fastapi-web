<template>
  <div class="group-sort-select">
    <a-select
      :model-value="modelValue || []"
      :placeholder="placeholder"
      :scrollbar="false"
      multiple
      allow-search
      allow-clear
      @change="handleChange"
    >
      <a-option
        v-for="item in groups"
        :key="item.id"
        :value="item.id"
        :label="item.name"
      >
        <div
          class="group-sort-select__option"
          :class="{
            'group-sort-select__option--inactive': getGroupState(item),
          }"
        >
          <div class="group-sort-select__option-content">
            <span class="group-sort-select__option-name">{{ item.name }}</span>
            <span v-if="item.remark" class="group-sort-select__option-remark">{{
              item.remark
            }}</span>
          </div>
          <div class="group-sort-select__option-tags">
            <a-tag
              v-if="getGroupState(item)"
              size="small"
              :color="getGroupStateColor(getGroupState(item))"
            >
              {{ $t(`dict.status.${getGroupState(item)}`) }}
            </a-tag>
            <a-tag
              v-if="getGroupDiscountText(item)"
              class="group-sort-select__option-discount"
              size="small"
              :color="getGroupDiscountColor(item)"
            >
              {{ getGroupDiscountText(item) }}
            </a-tag>
          </div>
        </div>
      </a-option>
    </a-select>
    <div
      v-show="selectedItems.length > 0"
      ref="listRef"
      class="group-sort-select__list"
    >
      <div
        v-for="(item, index) in selectedItems"
        :key="item.id"
        class="group-sort-select__item"
        :class="{
          'group-sort-select__item--inactive': getGroupState(item.group),
        }"
      >
        <icon-drag-dot-vertical class="group-sort-select__handle" />
        <span class="group-sort-select__index">{{ index + 1 }}</span>
        <div class="group-sort-select__content">
          <span class="group-sort-select__name" :title="item.name">{{
            item.name
          }}</span>
          <span
            v-if="item.group?.remark"
            class="group-sort-select__remark"
            :title="item.group.remark"
          >
            {{ item.group.remark }}
          </span>
        </div>
        <a-tag
          v-if="getGroupState(item.group)"
          size="small"
          :color="getGroupStateColor(getGroupState(item.group))"
        >
          {{ $t(`dict.status.${getGroupState(item.group)}`) }}
        </a-tag>
        <a-tag
          v-if="item.group && getGroupDiscountText(item.group)"
          class="group-sort-select__discount"
          size="small"
          :color="getGroupDiscountColor(item.group)"
        >
          {{ getGroupDiscountText(item.group) }}
        </a-tag>
        <icon-close
          class="group-sort-select__remove"
          @click="handleRemove(item.id)"
        />
      </div>
    </div>
    <div v-if="selectedItems.length > 1" class="group-sort-select__tip">
      {{ $t('common.group_sort_tip') }}
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
  import Sortable from 'sortablejs';
  import dayjs from 'dayjs';
  import type { GroupList } from '@/api/group';

  interface Props {
    modelValue?: string[];
    groups?: GroupList[];
    placeholder?: string;
  }

  const props = withDefaults(defineProps<Props>(), {
    modelValue: () => [],
    groups: () => [],
    placeholder: '',
  });

  const emit = defineEmits<{
    (e: 'update:modelValue', value: string[]): void;
    (e: 'change', value: string[]): void;
  }>();

  const listRef = ref<HTMLElement>();
  let sortable: Sortable | null = null;
  let dragNextSibling: Node | null = null;

  const groupMap = computed(
    () => new Map(props.groups.map((item) => [item.id, item]))
  );

  // 已选分组, 按绑定顺序展示; 找不到的分组(已删除/无权限)直接展示ID
  const selectedItems = computed(() =>
    (props.modelValue || []).map((id) => {
      const group = groupMap.value.get(id);
      return { id, name: group?.name || id, group };
    })
  );

  const update = (value: string[]) => {
    emit('update:modelValue', value);
    emit('change', value);
  };

  const handleChange = (value: any) => {
    update(Array.isArray(value) ? value.map((item) => String(item)) : []);
  };

  const handleRemove = (id: string) => {
    update((props.modelValue || []).filter((item) => item !== id));
  };

  // 分组不可用状态(对应 dict.status): 2 禁用, 3 过期, 0 正常; 网关请求时会跳过不可用的分组
  const getGroupState = (group?: GroupList) => {
    if (!group) {
      return 0;
    }
    if (group.status === 2) {
      return 2;
    }
    if (group.expires_at && dayjs(group.expires_at).isBefore(dayjs())) {
      return 3;
    }
    return 0;
  };

  // 状态标签颜色: 禁用红色, 过期灰色
  const getGroupStateColor = (state: number) => (state === 2 ? 'red' : 'gray');

  const formatDiscountText = (discount: number) =>
    `${Number((discount / 100).toFixed(10))}x`;

  const getGroupDiscountText = (group: GroupList) => {
    if (!group.time_rules?.length) {
      return '';
    }
    if (group.time_rules.length === 1) {
      return formatDiscountText(group.time_rules[0].discount);
    }
    const discounts = group.time_rules.map((r) => r.discount);
    return `${formatDiscountText(Math.min(...discounts))}~${formatDiscountText(
      Math.max(...discounts)
    )}`;
  };

  // 按分组最大倍率决定标签颜色: <=1 绿, >1且<=4 蓝, >4 紫
  const getGroupDiscountColor = (group: GroupList) => {
    if (!group.time_rules?.length) {
      return 'gray';
    }
    const maxRate = Math.max(...group.time_rules.map((r) => r.discount)) / 100;
    if (maxRate <= 1) {
      return 'green';
    }
    if (maxRate <= 4) {
      return 'arcoblue';
    }
    return 'purple';
  };

  onMounted(() => {
    if (!listRef.value) {
      return;
    }
    sortable = new Sortable(listRef.value, {
      handle: '.group-sort-select__handle',
      animation: 150,
      onStart: (evt) => {
        dragNextSibling = evt.item.nextSibling;
      },
      onEnd: (evt) => {
        const { oldIndex, newIndex, item, from } = evt;
        // 还原 Sortable 对 DOM 的移动, 交给 Vue 按新顺序重新渲染
        from.insertBefore(item, dragNextSibling);
        dragNextSibling = null;
        if (
          oldIndex === undefined ||
          newIndex === undefined ||
          oldIndex === newIndex
        ) {
          return;
        }
        const value = [...(props.modelValue || [])];
        const [moved] = value.splice(oldIndex, 1);
        value.splice(newIndex, 0, moved);
        update(value);
      },
    });
  });

  onBeforeUnmount(() => {
    sortable?.destroy();
    sortable = null;
  });
</script>

<script lang="ts">
  export default {
    name: 'GroupSortSelect',
  };
</script>

<style scoped lang="less">
  .group-sort-select {
    width: 100%;
  }

  // 参考分组管理-模型代理多选下拉: 内容容器撑满整行
  :deep(.arco-select-option-content) {
    display: block;
    width: 100%;
  }

  // 多选时插槽内容被套进 checkbox 内, 逐层撑满整行
  :deep(.arco-select-option-checkbox) {
    flex: 1;
    min-width: 0;
  }

  :deep(.arco-select-option-checkbox .arco-checkbox-label) {
    flex: 1;
    min-width: 0;
  }

  .group-sort-select__option {
    display: flex;
    align-items: center;
    width: 100%;
  }

  .group-sort-select__option-content {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
  }

  .group-sort-select__option-name {
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  .group-sort-select__option-remark {
    min-width: 0;
    margin-top: 1px;
    padding-bottom: 5px;
    overflow: hidden;
    color: var(--color-text-3);
    font-size: 12px;
    line-height: 1.2;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  .group-sort-select__option-tags {
    display: flex;
    flex-shrink: 0;
    gap: 4px;
    align-items: center;
    margin-left: auto;
    padding-left: 8px;
  }

  // 禁用/过期的分组置灰, 网关请求时会跳过
  .group-sort-select__option--inactive,
  .group-sort-select__item--inactive {
    .group-sort-select__option-name,
    .group-sort-select__option-remark,
    .group-sort-select__name,
    .group-sort-select__remark,
    .group-sort-select__index {
      color: var(--color-text-4);
    }

    .group-sort-select__option-discount,
    .group-sort-select__discount {
      opacity: 0.5;
    }
  }

  .group-sort-select__list {
    margin-top: 8px;
    overflow: hidden;
    border: 1px solid var(--color-neutral-3);
    border-radius: var(--border-radius-medium);
  }

  .group-sort-select__item {
    display: flex;
    gap: 8px;
    align-items: center;
    padding: 6px 10px;
    background: var(--color-bg-2);
    border-bottom: 1px solid var(--color-neutral-3);

    &:last-child {
      border-bottom: none;
    }

    &.sortable-ghost {
      background: var(--color-fill-2);
      opacity: 0.6;
    }
  }

  .group-sort-select__handle {
    color: var(--color-text-3);
    cursor: move;
  }

  .group-sort-select__index {
    min-width: 16px;
    color: var(--color-text-3);
  }

  // 名称在上, 描述单独一行在下
  .group-sort-select__content {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    overflow: hidden;
  }

  .group-sort-select__name {
    min-width: 0;
    overflow: hidden;
    color: var(--color-text-1);
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  .group-sort-select__remark {
    min-width: 0;
    overflow: hidden;
    color: var(--color-text-3);
    font-size: 12px;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  .group-sort-select__remove {
    color: var(--color-text-3);
    cursor: pointer;

    &:hover {
      color: rgb(var(--danger-6));
    }
  }

  .group-sort-select__tip {
    margin-top: 4px;
    color: var(--color-text-3);
    font-size: 12px;
    line-height: 1.5;
  }
</style>
