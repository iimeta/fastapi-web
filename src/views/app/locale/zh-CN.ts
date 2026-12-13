export default {
  'app.menu': '应用管理',
  'app.menu.create': '新建应用',
  'app.menu.update': '修改应用',
  'app.menu.detail': '应用详情',
  'app.error.pattern.name': '应用名称最多100个字符',
  'app.placeholder.models': '此应用可使用的模型, 为空则不限制',
  'app.placeholder.group': '请绑定分组, 可多选, 此应用的密钥默认以这些分组的权限为准, 请求失败时按分组选择顺序进行重试',
  'app.error.required.group': '请至少选择一个分组',
  'app.error.required.ip_whitelist': '请输入IP白名单, 如果不想限制IP, 输入 0.0.0.0 即可',
  'app.placeholder.ip_whitelist': '一行一个, 可一次性添加多个多行, 支持指定IP、IP段、区间范围, 如果不想限制IP, 输入 0.0.0.0 即可\n如:\n192.168.1.100\n192.168.1.0/24\n192.168.1.100-192.168.1.200',
  'app.placeholder.ip_blacklist': '一行一个, 可一次性添加多个多行, 支持指定IP、IP段、区间范围\n如:\n192.168.1.100\n192.168.1.0/24\n192.168.1.100-192.168.1.200',
  'app.placeholder.quota': '请输入可使用的额度',
  'app.placeholder.quota_expires_at': '请设置额度过期时间',
  'app.label.is_create_key': '创建密钥',
  // success
  'app.success.create': '新建成功, 密钥已复制到剪贴板',
  // columns
  'app.columns.operations.create_key': '创建密钥',
  'app.columns.operations.manage_key': '管理密钥',
};
