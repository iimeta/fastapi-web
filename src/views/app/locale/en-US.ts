export default {
  'app.menu': 'Application',
  'app.menu.create': 'Create Application',
  'app.menu.update': 'Edit Application',
  'app.menu.detail': 'Application Details',
  'app.error.pattern.name': 'Application name can have up to 100 characters',
  'app.placeholder.models': 'Models available for this application. Leave empty for no restrictions.',
  'app.placeholder.group': 'Please bind groups. Multiple allowed. Keys of this application use these groups\' permissions by default. If a request fails, it retries in the order the groups were selected',
  'app.error.required.group': 'Please select at least one group',
  'app.error.required.ip_whitelist': 'Please enter the IP whitelist. If you do not want to restrict IPs, enter 0.0.0.0.',
  'app.placeholder.ip_whitelist': 'One per line. Multiple lines can be added at once. Supports specific IPs, IP ranges (CIDR), and interval ranges. If you do not want to restrict IPs, enter 0.0.0.0.\nE.g.:\n192.168.1.100\n192.168.1.0/24\n192.168.1.100-192.168.1.200',
  'app.placeholder.ip_blacklist': 'One per line. Multiple lines can be added at once. Supports specific IPs, IP ranges (CIDR), and interval ranges.\nE.g.:\n192.168.1.100\n192.168.1.0/24\n192.168.1.100-192.168.1.200',
  'app.placeholder.quota': 'Please enter the available quota',
  'app.placeholder.quota_expires_at': 'Please set the quota expiration time',
  'app.label.is_create_key': 'Create Key',
  // success
  'app.success.create': 'Created successfully. The key has been copied to the clipboard.',
  // columns
  'app.columns.operations.create_key': 'Create Key',
  'app.columns.operations.manage_key': 'Manage Keys',
};
