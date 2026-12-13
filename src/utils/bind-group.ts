// 绑定分组兼容处理: groups 不为空以 groups 为准, 否则兼容旧的单个 group
export const toBindGroups = (group?: string, groups?: string[]): string[] => {
  if (groups && groups.length > 0) {
    return [...groups];
  }
  return group ? [group] : [];
};

export default toBindGroups;
