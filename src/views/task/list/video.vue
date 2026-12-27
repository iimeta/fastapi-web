<template>
  <div class="container">
    <a-breadcrumb class="container-breadcrumb">
      <a-breadcrumb-item>
        <lucide-calendar-check />
      </a-breadcrumb-item>
      <a-breadcrumb-item>{{ $t('task.menu') }}</a-breadcrumb-item>
      <a-breadcrumb-item>{{ $t('task.menu.video') }}</a-breadcrumb-item>
    </a-breadcrumb>
    <a-card
      class="general-card"
      :bordered="false"
      :header-style="cardHeaderStyle"
      :body-style="cardBodyStyle"
    >
      <a-row>
        <a-col :flex="1">
          <a-form
            :model="formModel"
            :label-col-props="{ span: 5 }"
            :wrapper-col-props="{ span: 18 }"
            label-align="left"
          >
            <a-row :gutter="16">
              <a-col v-permission="['user']" :span="5">
                <a-form-item field="app_id" :label="$t('common.app')">
                  <a-select
                    v-model="formModel.app_id"
                    :placeholder="$t('common.all')"
                    allow-search
                    allow-clear
                  >
                    <a-option
                      v-for="item in apps"
                      :key="item.app_id"
                      :value="item.app_id"
                      :label="item.name"
                    />
                  </a-select>
                </a-form-item>
              </a-col>
              <a-col v-permission="['reseller', 'admin']" :span="5">
                <a-form-item
                  field="user_id"
                  :label="$t('common.user_id')"
                  :label-col-props="{ span: userRole === 'admin' ? 7 : 6 }"
                  :wrapper-col-props="{ span: userRole === 'admin' ? 17 : 18 }"
                >
                  <a-input-number
                    v-model="formModel.user_id"
                    :placeholder="$t('placeholder.user_id')"
                    :min="1"
                    allow-clear
                  />
                </a-form-item>
              </a-col>
              <a-col :span="6">
                <a-form-item
                  field="trace_id"
                  :label="$t('task.form.trace_id')"
                  :label-col-props="{ span: 6 }"
                >
                  <a-input
                    v-model="formModel.trace_id"
                    :placeholder="$t('placeholder.trace_id')"
                    allow-clear
                  />
                </a-form-item>
              </a-col>
              <a-col :span="6">
                <a-form-item
                  field="video_id"
                  :label="$t('task.detail.video_id')"
                  :label-col-props="{ span: 6 }"
                >
                  <a-input
                    v-model="formModel.video_id"
                    :placeholder="$t('task.form.placeholder.video_id')"
                    allow-clear
                  />
                </a-form-item>
              </a-col>
              <a-col :span="7">
                <a-form-item
                  field="video_url"
                  :label="$t('task.detail.video_url')"
                  :label-col-props="{ span: 6 }"
                >
                  <a-input
                    v-model="formModel.video_url"
                    :placeholder="$t('task.form.placeholder.video_url')"
                    allow-clear
                  />
                </a-form-item>
              </a-col>
              <a-col v-permission="['user', 'reseller']" :span="5">
                <a-form-item
                  field="models"
                  :label="$t('common.model')"
                  :label-col-props="{ span: userRole === 'reseller' ? 6 : 5 }"
                >
                  <a-select
                    v-model="formModel.models"
                    :placeholder="$t('common.all')"
                    :max-tag-count="1"
                    :scrollbar="false"
                    multiple
                    allow-search
                    allow-clear
                  >
                    <a-option
                      v-for="item in models"
                      :key="item.id"
                      :value="item.id"
                      :label="item.name"
                    />
                  </a-select>
                </a-form-item>
              </a-col>
              <a-col :span="userRole === 'admin' ? 5 : 6">
                <a-form-item
                  field="prompt"
                  :label="$t('task.detail.prompt')"
                  :label-col-props="{ span: userRole === 'admin' ? 7 : 6 }"
                  :wrapper-col-props="{ span: userRole === 'admin' ? 17 : 18 }"
                >
                  <a-input
                    v-model="formModel.prompt"
                    :placeholder="$t('task.form.placeholder.prompt')"
                    allow-clear
                  />
                </a-form-item>
              </a-col>
              <a-col v-permission="['admin']" :span="6">
                <a-form-item
                  field="model_agents"
                  :label="$t('log.form.model_agents')"
                  :label-col-props="{ span: 6 }"
                >
                  <a-select
                    v-model="formModel.model_agents"
                    :placeholder="$t('common.all')"
                    :max-tag-count="1"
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
              </a-col>
              <a-col :span="6">
                <a-form-item
                  field="status"
                  :label="$t('common.status')"
                  :label-col-props="{ span: 6 }"
                >
                  <a-select
                    v-model="formModel.status"
                    :options="statusOptions"
                    :placeholder="$t('common.all')"
                    :scrollbar="false"
                    allow-clear
                  />
                </a-form-item>
              </a-col>
              <a-col :span="7">
                <a-form-item
                  field="created_at"
                  :label="$t('common.created_at')"
                  :label-col-props="{ span: 6 }"
                >
                  <a-range-picker
                    v-model="formModel.created_at"
                    :placeholder="[
                      $t('common.start_time'),
                      $t('common.end_time'),
                    ]"
                    :time-picker-props="{
                      defaultValue: ['00:00:00', '23:59:59'],
                    }"
                    show-time
                  />
                </a-form-item>
              </a-col>
            </a-row>
          </a-form>
        </a-col>
        <a-divider
          class="task-video-list-search-divider"
          direction="vertical"
        />
        <a-col :flex="'86px'" class="task-video-list-search-actions">
          <a-space direction="vertical" :size="18">
            <a-button type="primary" @click="search">
              <template #icon>
                <icon-search />
              </template>
              {{ $t('button.search') }}
            </a-button>
            <a-button @click="reset">
              <template #icon>
                <icon-refresh />
              </template>
              {{ $t('button.reset') }}
            </a-button>
          </a-space>
        </a-col>
      </a-row>
      <a-divider class="task-video-list-toolbar-divider" />
      <a-row class="task-video-list-toolbar-row">
        <a-col v-permission="['admin']" :span="12">
          <a-space>
            <a-button
              type="primary"
              :disabled="multiple"
              :title="multiple ? $t('placeholder.operation.data') : ''"
              @click="
                handleBatch({
                  action: 'regenerate',
                })
              "
            >
              {{ $t('task.button.regenerate') }}
            </a-button>
          </a-space>
        </a-col>
        <a-col
          :span="userRole === 'admin' ? 12 : 24"
          class="task-video-list-table-actions"
        >
          <a-tooltip :content="$t('action.refresh')">
            <div class="action-icon" @click="search"
              ><icon-refresh size="18"
            /></div>
          </a-tooltip>
          <a-dropdown @select="handleSelectDensity">
            <a-tooltip :content="$t('action.density')">
              <div class="action-icon"><icon-line-height size="18" /></div>
            </a-tooltip>
            <template #content>
              <a-doption
                v-for="item in densityList"
                :key="item.value"
                :value="item.value"
                :class="{ active: item.value === size }"
              >
                <span>{{ item.name }}</span>
              </a-doption>
            </template>
          </a-dropdown>
          <a-tooltip :content="$t('action.column_setting')">
            <a-popover
              trigger="click"
              position="bl"
              @popup-visible-change="popupVisibleChange"
            >
              <div class="action-icon"><icon-settings size="18" /></div>
              <template #content>
                <div id="tableSetting">
                  <div
                    v-for="(item, index) in showColumns"
                    :key="item.dataIndex"
                    class="setting"
                  >
                    <div class="task-video-list-drag-handle">
                      <icon-drag-arrow />
                    </div>
                    <div>
                      <a-checkbox
                        v-model="item.checked"
                        @change="handleChange($event, item, index)"
                      >
                      </a-checkbox>
                    </div>
                    <div class="title"> {{ item.title }} </div>
                  </div>
                </div>
              </template>
            </a-popover>
          </a-tooltip>
        </a-col>
      </a-row>
      <a-table
        ref="tableRef"
        row-key="id"
        :loading="loading"
        :pagination="pagination"
        :columns="cloneColumns"
        :data="renderData"
        :bordered="false"
        :size="size"
        :row-selection="rowSelection"
        @page-change="onPageChange"
        @page-size-change="onPageSizeChange"
        @selection-change="handleSelectionChange"
      >
        <template #video_id="{ record }">
          <span class="copy-btn" @click="handleCopy(record.video_id)">
            {{ record.video_id || '-' }}
          </span>
        </template>
        <template #width_height="{ record }">
          {{ formatVideoSize(record) }}
        </template>
        <template #video_url="{ record }">
          <span
            class="copy-btn"
            @click="handleCopy(getFullUrl(record.video_url))"
          >
            {{ getFullUrl(record.video_url) || '-' }}
          </span>
        </template>
        <template #status="{ record }">
          <StatusTag :err-msg="record.err_msg">
            <a-tag v-if="record.status === 'completed'" color="green">
              {{ $t(`task.dict.status.${record.status}`) }}
            </a-tag>
            <a-tag v-else-if="record.status === 'queued'" color="arcoblue">
              {{ $t(`task.dict.status.${record.status}`) }}
            </a-tag>
            <a-tag v-else-if="record.status === 'in_progress'" color="orange">
              {{ $t(`task.dict.status.${record.status}`) }}
              {{ record.progress || 0 }}%
            </a-tag>
            <a-tag
              v-else-if="record.status === 'failed' || !record.status"
              color="red"
            >
              {{ $t(`task.dict.status.${record.status || 'failed'}`) }}
            </a-tag>
            <a-tag v-else color="gray">
              {{ $t(`task.dict.status.${record.status}`) }}
            </a-tag>
          </StatusTag>
        </template>
        <template #total_time="{ record }">
          <span v-if="!record.total_time">-</span>
          <a-tag v-else :color="getTotalTimeColor(record.total_time)">
            {{ record.total_time }}
          </a-tag>
        </template>
        <template #operations="{ record }">
          <a-button type="text" size="small" @click="detailHandle(record.id)">
            {{ $t('button.detail') }}
          </a-button>
          <a-button
            v-permission="['admin']"
            type="text"
            size="small"
            :disabled="
              record.status !== 'in_progress' && record.status !== 'failed'
            "
            @click="regenerateHandle(record.id)"
          >
            {{ $t('task.button.regenerate') }}
          </a-button>
        </template>
      </a-table>

      <a-drawer
        :title="$t('task.menu.video.detail')"
        unmount-on-close
        render-to-body
        :width="700"
        :footer="false"
        :visible="detailVisible"
        @cancel="detailHandleCancel"
      >
        <Detail :id="recordId" />
      </a-drawer>
    </a-card>
  </div>
</template>

<script lang="ts" setup>
  import { computed, ref, reactive, watch, nextTick, h } from 'vue';
  import { useI18n } from 'vue-i18n';
  import { Message, Modal, Tooltip } from '@arco-design/web-vue';
  import { IconQuestionCircle } from '@arco-design/web-vue/es/icon';
  import useLoading from '@/hooks/loading';
  import { queryAppList, AppList } from '@/api/app';
  import { queryModelList, ModelList } from '@/api/model';
  import { queryModelAgentList, ModelAgentList } from '@/api/model_agent';
  import {
    queryVideoPage,
    VideoPage,
    VideoPageParams,
    regenerateVideo,
    VideoBatchOperate,
    submitVideoBatchOperate,
  } from '@/api/task';
  import { Pagination } from '@/types/global';
  import type { SelectOptionData } from '@arco-design/web-vue/es/select/interface';
  import type {
    TableColumnData,
    TableRowSelection,
  } from '@arco-design/web-vue/es/table/interface';
  import cloneDeep from 'lodash/cloneDeep';
  import Sortable from 'sortablejs';
  import { useClipboard } from '@vueuse/core';
  import dayjs from 'dayjs';
  import Detail from '../detail/video.vue';
  import StatusTag from '../components/status-tag.vue';

  type SizeProps = 'mini' | 'small' | 'medium' | 'large';
  type Column = TableColumnData & { checked?: true };

  const userRole = localStorage.getItem('userRole');

  const rowSelection = reactive({
    type: 'checkbox',
    showCheckedAll: true,
    onlyCurrent: false,
  } as TableRowSelection);

  const ids = ref<Array<string>>([]);
  const multiple = ref(true);

  const generateFormModel = () => {
    return {
      user_id: ref(),
      app_id: ref(),
      trace_id: '',
      video_id: '',
      video_url: '',
      prompt: '',
      models: [],
      model_agents: [],
      status: ref(),
      created_at: [
        dayjs().format('YYYY-MM-DD 00:00:00'),
        dayjs().format('YYYY-MM-DD 23:59:59'),
      ],
    };
  };

  const { loading, setLoading } = useLoading(true);
  const { t } = useI18n();
  const cardHeaderStyle = {
    padding: '20px',
  };
  const cardBodyStyle = {
    padding: '25px 20px 20px 20px',
  };
  const renderData = ref<VideoPage[]>([]);
  const formModel = ref(generateFormModel());
  const cloneColumns = ref<Column[]>([]);
  const showColumns = ref<Column[]>([]);
  const formatVideoSize = (record: {
    resolution?: string;
    width?: number;
    height?: number;
  }) => {
    if (record?.resolution) {
      return record.resolution;
    }
    if (record?.width || record?.height) {
      return `${record.width || '-'} × ${record.height || '-'}`;
    }
    return '-';
  };

  const size = ref<SizeProps>('medium');
  const tableRef = ref();

  const apps = ref<AppList[]>([]);
  const getAppList = async () => {
    try {
      const { data } = await queryAppList();
      apps.value = data.items;
    } catch (err) {
      // you can report use errorHandler or other
    }
  };

  if (userRole === 'user') {
    getAppList();
  }

  const models = ref<ModelList[]>([]);
  const getModelList = async () => {
    try {
      const { data } = await queryModelList();
      models.value = data.items;
    } catch (err) {
      // you can report use errorHandler or other
    }
  };

  if (userRole === 'user' || userRole === 'reseller') {
    getModelList();
  }

  const modelAgents = ref<ModelAgentList[]>([]);
  const getModelAgentList = async () => {
    try {
      const { data } = await queryModelAgentList();
      modelAgents.value = data.items;
    } catch (err) {
      // you can report use errorHandler or other
    }
  };

  if (userRole === 'admin') {
    getModelAgentList();
  }

  const basePagination: Pagination = {
    current: 1,
    pageSize: 20,
    showTotal: true,
    showPageSize: true,
    pageSizeOptions: [20, 50, 100, 500, 1000],
  };

  const pagination = reactive({
    ...basePagination,
  });

  const densityList = computed(() => [
    {
      name: t('size.mini'),
      value: 'mini',
    },
    {
      name: t('size.small'),
      value: 'small',
    },
    {
      name: t('size.medium'),
      value: 'medium',
    },
    {
      name: t('size.large'),
      value: 'large',
    },
  ]);

  const columns = computed<TableColumnData[]>(() => [
    {
      title:
        userRole === 'reseller' || userRole === 'admin'
          ? t('common.user_id')
          : t('common.app_id'),
      dataIndex:
        userRole === 'reseller' || userRole === 'admin' ? 'user_id' : 'app_id',
      slotName:
        userRole === 'reseller' || userRole === 'admin' ? 'user_id' : 'app_id',
      align: 'center',
      width: 75,
    },
    {
      title: t('common.model'),
      dataIndex: 'model',
      slotName: 'model',
      align: 'center',
      ellipsis: true,
      tooltip: true,
    },
    {
      title: t('task.detail.video_id'),
      dataIndex: 'video_id',
      slotName: 'video_id',
      align: 'center',
      ellipsis: true,
      tooltip: true,
    },
    {
      title: t('task.detail.width_height'),
      dataIndex: 'width_height',
      slotName: 'width_height',
      align: 'center',
    },
    {
      title: t('task.detail.seconds'),
      dataIndex: 'seconds',
      slotName: 'seconds',
      align: 'center',
    },
    {
      title: t('task.detail.video_url'),
      dataIndex: 'video_url',
      slotName: 'video_url',
      align: 'center',
      ellipsis: true,
      tooltip: true,
    },
    ...(userRole === 'admin'
      ? [
          {
            title: t('task.columns.total_time'),
            dataIndex: 'total_time',
            slotName: 'total_time',
            align: 'center',
            slots: {
              title: () => [
                h(
                  'div',
                  {
                    style: {
                      display: 'flex',
                      alignItems: 'center',
                      gap: '3px',
                      justifyContent: 'center',
                    },
                  },
                  [
                    h('span', t('task.columns.total_time')),
                    h(
                      Tooltip,
                      {
                        content: t('task.columns.tooltip.total_time'),
                        contentStyle: {
                          whiteSpace: 'nowrap',
                          maxWidth: 'none',
                        },
                      },
                      {
                        default: () =>
                          h(IconQuestionCircle, {
                            style: {
                              color: 'var(--color-text-3)',
                            },
                          }),
                      }
                    ),
                  ]
                ),
              ],
            },
          } as TableColumnData,
        ]
      : []),
    {
      title: t('common.status'),
      dataIndex: 'status',
      slotName: 'status',
      align: 'center',
    },
    {
      title: t('common.created_at'),
      dataIndex: 'created_at',
      slotName: 'created_at',
      align: 'center',
      width: 132,
    },
    {
      title: t('common.operations'),
      dataIndex: 'operations',
      slotName: 'operations',
      align: 'center',
      width: 150,
    },
  ]);

  const statusOptions = computed<SelectOptionData[]>(() => [
    {
      label: t('task.dict.status.queued'),
      value: 'queued',
    },
    {
      label: t('task.dict.status.in_progress'),
      value: 'in_progress',
    },
    {
      label: t('task.dict.status.completed'),
      value: 'completed',
    },
    {
      label: t('task.dict.status.failed'),
      value: 'failed',
    },
    {
      label: t('task.dict.status.expired'),
      value: 'expired',
    },
    {
      label: t('task.dict.status.cancelled'),
      value: 'cancelled',
    },
  ]);

  if (userRole === 'admin') {
    statusOptions.value.push({
      label: t('task.dict.status.deleted'),
      value: 'deleted',
    });
  }

  const fetchData = async (
    params: VideoPageParams = {
      ...basePagination,
      ...formModel.value,
    }
  ) => {
    setLoading(true);
    try {
      const { data } = await queryVideoPage(params);
      renderData.value = data.items;
      pagination.current = params.current;
      pagination.pageSize = params.pageSize;
      pagination.total = data.paging.total;
    } catch (err) {
      // you can report use errorHandler or other
    } finally {
      setLoading(false);
    }
  };

  const search = () => {
    fetchData({
      ...basePagination,
      ...formModel.value,
    } as unknown as VideoPageParams);
  };

  const onPageChange = (current: number) => {
    fetchData({ ...basePagination, ...formModel.value, current });
  };

  const onPageSizeChange = (pageSize: number) => {
    basePagination.pageSize = pageSize;
    fetchData({ ...basePagination, ...formModel.value });
  };

  fetchData();

  const reset = () => {
    formModel.value = generateFormModel();
    search();
  };

  const handleSelectDensity = (
    val: string | number | Record<string, any> | undefined,
    e: Event
  ) => {
    size.value = val as SizeProps;
  };

  const handleChange = (
    checked: boolean | (string | boolean | number)[],
    column: Column,
    index: number
  ) => {
    if (!checked) {
      cloneColumns.value = showColumns.value.filter(
        (item) => item.dataIndex !== column.dataIndex
      );
    } else {
      cloneColumns.value.splice(index, 0, column);
    }
  };

  const exchangeArray = <T extends Array<any>>(
    array: T,
    beforeIdx: number,
    newIdx: number,
    isDeep = false
  ): T => {
    const newArray = isDeep ? cloneDeep(array) : array;
    if (beforeIdx > -1 && newIdx > -1) {
      // 先替换后面的，然后拿到替换的结果替换前面的
      newArray.splice(
        beforeIdx,
        1,
        newArray.splice(newIdx, 1, newArray[beforeIdx]).pop()
      );
    }
    return newArray;
  };

  const popupVisibleChange = (val: boolean) => {
    if (val) {
      nextTick(() => {
        const el = document.getElementById('tableSetting') as HTMLElement;
        const sortable = new Sortable(el, {
          onEnd(e: any) {
            const { oldIndex, newIndex } = e;
            exchangeArray(cloneColumns.value, oldIndex, newIndex);
            exchangeArray(showColumns.value, oldIndex, newIndex);
          },
        });
      });
    }
  };

  watch(
    () => columns.value,
    (val) => {
      cloneColumns.value = cloneDeep(val);
      cloneColumns.value.forEach((item, index) => {
        item.checked = true;
      });
      showColumns.value = cloneDeep(cloneColumns.value);
    },
    { deep: true, immediate: true }
  );

  const detailVisible = ref(false);
  const recordId = ref();

  const detailHandle = (id: string) => {
    detailVisible.value = true;
    recordId.value = id;
  };
  const detailHandleCancel = () => {
    detailVisible.value = false;
  };

  const regenerateHandle = (id: string) => {
    Modal.warning({
      title: t('modal.warning.title'),
      titleAlign: 'center',
      content: t('task.button.regenerate.confirm'),
      okText: t('button.ok'),
      cancelText: t('button.cancel'),
      hideCancel: false,
      onOk: () => {
        setLoading(true);
        regenerateVideo({ id })
          .then(() => {
            Message.success(t('success.operate'));
            search();
          })
          .finally(() => {
            setLoading(false);
          });
      },
    });
  };

  const handleSelectionChange = (rowKeys: Array<any>) => {
    ids.value = rowKeys;
    multiple.value = !rowKeys.length;
  };

  const handleBatch = (params: VideoBatchOperate) => {
    Modal.warning({
      title: t('modal.warning.title'),
      titleAlign: 'center',
      content: t('task.button.batch.regenerate.confirm', {
        count: ids.value.length,
      }),
      okText: t('button.ok'),
      cancelText: t('button.cancel'),
      hideCancel: false,
      onOk: () => {
        setLoading(true);
        params.ids = ids.value;
        submitVideoBatchOperate(params)
          .then(() => {
            Message.success(t('success.operate'));
            search();
            tableRef.value.selectAll(false);
          })
          .finally(() => {
            setLoading(false);
          });
      },
    });
  };

  const getTotalTimeColor = (totalTime: number) => {
    if (totalTime > 300000) return 'red';
    if (totalTime > 210000) return 'orange';
    if (totalTime > 120000) return 'gold';
    return 'green';
  };

  /**
   * 复制内容
   *
   * @param content 内容
   */
  const { copy, copied } = useClipboard();
  const handleCopy = async (content: string) => {
    copy(content);
  };

  watch(copied, () => {
    if (copied.value) {
      Message.success(t('success.copy'));
    }
  });

  const getFullUrl = (url: string) => {
    if (!url) return '';

    if (url.startsWith('http://') || url.startsWith('https://')) {
      return url;
    }

    return window.location.origin + (url.startsWith('/') ? url : `/${url}`);
  };
</script>

<script lang="ts">
  export default {
    name: 'TaskVideoList',
  };
</script>

<style scoped lang="less">
  @import '../style/task-list-shared.less';

  // 公共骨架已由 page-list.less 全局提供

  .task-video-list-search-divider {
    height: 84px;
  }

  .task-video-list-search-actions {
    text-align: right;
  }

  .task-video-list-toolbar-divider {
    margin-top: 0;
    margin-bottom: 16px;
  }

  .task-video-list-toolbar-row {
    margin-bottom: 16px;
  }

  .task-video-list-table-actions {
    display: flex;
    height: 32px;
    align-items: center;
    justify-content: end;
  }

  .task-video-list-drag-handle {
    margin-right: 4px;
    cursor: move;
  }
</style>
