import dayjs from 'dayjs';

// 绑定分组兼容处理: groups 不为空以 groups 为准, 否则兼容旧的单个 group
export const toBindGroups = (group?: string, groups?: string[]): string[] => {
  if (groups && groups.length > 0) {
    return [...groups];
  }
  return group ? [group] : [];
};

// 分组不可用状态(对应 dict.status): 2 禁用, 3 过期, 0 正常
export const getBindGroupState = (group?: {
  status?: number;
  expires_at?: string;
}): number => {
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

// 列表/详情中分组字体颜色: 禁用红色, 过期灰色, 正常不处理
export const getBindGroupStateStyle = (group?: {
  status?: number;
  expires_at?: string;
}): Record<string, string> => {
  const state = getBindGroupState(group);
  if (state === 2) {
    return { color: 'rgb(var(--danger-6))' };
  }
  if (state === 3) {
    return { color: 'var(--color-text-4)' };
  }
  return {};
};

export default toBindGroups;
