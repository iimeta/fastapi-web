import axios from 'axios';
import type { DescData } from '@arco-design/web-vue/es/descriptions/interface';

export interface SysConfigItem {
  action: string;
  title: string;
  desc: string;
  open?: boolean;
  config?: boolean;
  reset?: boolean;
  refresh?: boolean;
  data?: DescData[];
}

export interface Core {
  secret_key_prefix: string;
  error_prefix: string;
  replace_error_prefixes: any;
}

export interface Http {
  open: boolean;
  timeout: number;
  proxy_url: string;
}

export interface Email {
  open: boolean;
  host: string;
  port: number;
  user_name: string;
  password: string;
  from_name: string;
  interval: number;
}

export interface Statistics {
  open: boolean;
  cron: string;
  limit: number;
  lock_minutes: number;
}

export interface Base {
  err_retry: number;
  model_key_err_disable: number;
  model_agent_err_disable: number;
  model_agent_key_err_disable: number;
  short_timeout: number;
  long_timeout: number;
  allow_request_abort: boolean;
}

export interface ApiItem {
  name: string;
  url: string;
  remark: string;
}

export interface Api {
  apis: ApiItem[];
}

export interface PrivacyLogFieldOption {
  key: string;
  label: string;
  description?: string;
  log_types?: string[];
  enabled: boolean;
  sort?: number;
}

export interface LogPrivacy {
  is_enable_request: boolean;
  is_default_enable_request: boolean;
  request_privacy_fields: PrivacyLogFieldOption[];
  is_enable_response: boolean;
  is_default_enable_response: boolean;
  response_privacy_fields: PrivacyLogFieldOption[];
  is_enable_resource: boolean;
  is_default_enable_resource: boolean;
  resource_privacy_fields: PrivacyLogFieldOption[];
  is_enable_network: boolean;
  is_default_enable_network: boolean;
  network_privacy_fields: PrivacyLogFieldOption[];
}

export interface Log {
  open: boolean;
  text_records: string[];
  text_reserve: number;
  image_reserve: number;
  audio_reserve: number;
  video_reserve: number;
  file_reserve: number;
  batch_reserve: number;
  general_reserve: number;
  status: number[];
  cron: string;
  privacy: LogPrivacy;
}

export interface UserLoginRegister {
  account_login: boolean;
  email_login: boolean;
  email_register: boolean;
  verify_email: boolean;
  email_retrieve: boolean;
  session_expire: number;
  first_login_change_password: boolean;
  password_expire_days: number;
  two_factor: boolean;
}

export interface UserShieldError {
  open: boolean;
  errors: string[];
}

export interface ResellerLoginRegister {
  account_login: boolean;
  email_login: boolean;
  email_register: boolean;
  verify_email: boolean;
  email_retrieve: boolean;
  session_expire: number;
  first_login_change_password: boolean;
  password_expire_days: number;
  two_factor: boolean;
}

export interface ResellerShieldError {
  open: boolean;
  errors: string[];
}

export interface AdminLogin {
  account_login: boolean;
  email_login: boolean;
  email_retrieve: boolean;
  session_expire: number;
  path: string;
  first_login_change_password: boolean;
  password_expire_days: number;
  two_factor: boolean;
}

export interface TwoFactor {
  open: boolean;
  force: boolean;
  max_failures: number;
  lock_minutes: number;
}

export interface IpBlacklist {
  ips: string[];
}

export interface TrustedProxy {
  ips: string[];
}

export interface AutoDisabledError {
  open: boolean;
  errors: string[];
}

export interface EnableError {
  cron: string;
  enable_time: any;
  error: string;
}

export interface AutoEnableError {
  open: boolean;
  enable_errors: EnableError[];
}

export interface AutoRetryError {
  open: boolean;
  errors: string[];
}

export interface NotRetryError {
  open: boolean;
  errors: string[];
}

export interface NotShieldError {
  open: boolean;
  errors: string[];
  whitelist_user_ids: number[];
  whitelist_keys: string[];
}

export interface Notice {
  open: boolean;
  cron: string;
  lock_minutes: number;
}

export interface Quota {
  warning: boolean;
  thresholds: Array<number | string>;
  expired_warning: boolean;
  expired_thresholds: Array<number | string>;
  exhausted_notice: boolean;
  expired_notice: boolean;
  expired_clear: boolean;
  expired_clear_defer: number;
}

export interface Ticket {
  open: boolean;
  notice: boolean;
  cron: string;
  lock_minutes: number;
  auto_close_days: number;
}

export interface QuotaTask {
  open: boolean;
  cron: string;
  lock_minutes: number;
}

export interface ImageTask {
  open: boolean;
  cron: string;
  lock_minutes: number;
  timeout: number;
  retry_count: number;
  concurrency_limit: number;
  reclaim: number;
  submit_mode: number;
  data_format: number;
  is_enable_storage: boolean;
  storage_dir: string;
  storage_base_url: string;
  storage_expires_at: number;
  storage_expired_delete: boolean;
}

export interface ImageStorage {
  open: boolean;
  cron: string;
  lock_minutes: number;
  download_timeout: number;
  retry_count: number;
  storage_dir: string;
  storage_base_url: string;
  storage_expires_at: number;
  storage_expired_delete: boolean;
  is_return_base64: boolean;
  raw_user_ids: number[];
  raw_keys: string[];
}

export interface ImageUrlItem {
  replace_url: string;
  target_url: string;
}

export interface ImageUrl {
  open: boolean;
  urls: ImageUrlItem[];
}

export interface VideoUrlItem {
  replace_url: string;
  target_url: string;
}

export interface VideoUrl {
  open: boolean;
  urls: VideoUrlItem[];
}

export interface VideoTask {
  open: boolean;
  cron: string;
  lock_minutes: number;
  timeout: number;
  retry_count: number;
  concurrency_limit: number;
  reclaim: number;
  is_enable_storage: boolean;
  storage_dir: string;
  storage_base_url: string;
  storage_expires_at: number;
  storage_expired_delete: boolean;
  is_show_upstream_cost: boolean;
  sand_rate_limit: number;
}

export interface FileTask {
  open: boolean;
  cron: string;
  lock_minutes: number;
  is_enable_storage: boolean;
  storage_dir: string;
  storage_base_url: string;
  storage_expires_at: number;
  storage_expired_delete: boolean;
}

export interface BatchTask {
  open: boolean;
  cron: string;
  lock_minutes: number;
}

export interface ResetTask {
  open: boolean;
  cron: string;
  lock_minutes: number;
}

export interface ModelAgentHealthCheckTask {
  open: boolean;
  cron: string;
  lock_minutes: number;
  model_agents: string[];
  models: string[];
  disable_count: number;
  auto_recover: boolean;
  recover_count: number;
  remove_model_count: number;
  recover_model_count: number;
  stat_period: number;
  smart_check: boolean;
  test_method: number;
  base_url: string;
  key: string;
}

export interface SessionKeepKeySource {
  type: string;
  key: string;
}

export interface SessionKeepRule {
  name: string;
  model_regex: string[];
  path_regex: string[];
  key_sources: SessionKeepKeySource[];
  transform: string;
  model_regex_str?: string;
  path_regex_str?: string;
}

export interface ModelAgentSessionKeep {
  open: boolean;
  mode: string;
  ttl: number;
  fail_ttl: number;
  fail_switch_threshold: number;
  user_limit: number;
  agent_limit: number;
  global_limit: number;
  rules: SessionKeepRule[];
  enable_system_prompt_hash: boolean;
}

export interface ModelAgentSessionKeepTask {
  open: boolean;
  cron: string;
  lock_minutes: number;
}

export interface ServiceUnavailable {
  open: boolean;
  ip_whitelist: string[];
}

export interface ElevenLabsVoice {
  voice_id: string;
  name?: string;
  aliases?: string[];
  scope?: string;
  model_agents?: string[];
  key_id?: string;
  user_ids?: any[];
  ratio?: number;
  category?: string;
  description?: string;
  labels?: Record<string, string>;
  preview_url?: string;
}

export interface ElevenLabs {
  open: boolean;
  speech_model?: string;
  dialogue_model?: string;
  voice_changer_model?: string;
  sound_effects_model?: string;
  voices: ElevenLabsVoice[];
}

export interface GeneralApi {
  open: boolean;
  ip_whitelist: string[];
}
export interface TestItem {
  provider: string;
  model: string;
  model_type: any;
  request_data: string;
}

export interface Test {
  tests: TestItem[];
}

export interface Debug {
  open: boolean;
}

export interface LoggerConfig {
  path: string;
  file: string;
  level: string;
  stdout: boolean;
}

export interface Logger {
  admin: LoggerConfig;
  api: LoggerConfig;
}

export interface SysConfigDetail {
  id: string;
  core: Core;
  http: Http;
  email: Email;
  statistics: Statistics;
  base: Base;
  api: Api;
  log: Log;
  user_login_register: UserLoginRegister;
  admin_login: AdminLogin;
  two_factor: TwoFactor;
  ip_blacklist: IpBlacklist;
  trusted_proxy: TrustedProxy;
  user_shield_error: UserShieldError;
  reseller_login_register: ResellerLoginRegister;
  reseller_shield_error: ResellerShieldError;
  auto_disabled_error: AutoDisabledError;
  auto_enable_error: AutoEnableError;
  auto_retry_error: AutoRetryError;
  not_retry_error: NotRetryError;
  not_shield_error: NotShieldError;
  notice: Notice;
  quota: Quota;
  ticket: Ticket;
  quota_task: QuotaTask;
  image_task: ImageTask;
  image_storage: ImageStorage;
  image_url: ImageUrl;
  video_url: VideoUrl;
  video_task: VideoTask;
  file_task: FileTask;
  batch_task: BatchTask;
  reset_task: ResetTask;
  model_agent_health_check_task: ModelAgentHealthCheckTask;
  model_agent_session_keep: ModelAgentSessionKeep;
  model_agent_session_keep_task: ModelAgentSessionKeepTask;
  service_unavailable: ServiceUnavailable;
  elevenlabs: ElevenLabs;
  general_api: GeneralApi;
  test: Test;
  debug: Debug;
  logger: Logger;
  created_at: string;
  updated_at: string;
}

export function querySysConfigDetail() {
  return axios.get<SysConfigDetail>('/api/v1/sys/config/detail');
}

export interface SysConfigUpdate {
  action: string;
  core: Core;
  http: Http;
  email: Email;
  statistics: Statistics;
  base: Base;
  api: Api;
  log: Log;
  user_login_register: UserLoginRegister;
  user_shield_error: UserShieldError;
  reseller_login_register: ResellerLoginRegister;
  reseller_shield_error: ResellerShieldError;
  admin_login: AdminLogin;
  two_factor: TwoFactor;
  ip_blacklist: IpBlacklist;
  trusted_proxy: TrustedProxy;
  auto_disabled_error: AutoDisabledError;
  auto_enable_error: AutoEnableError;
  auto_retry_error: AutoRetryError;
  not_retry_error: NotRetryError;
  not_shield_error: NotShieldError;
  notice: Notice;
  quota: Quota;
  ticket: Ticket;
  quota_task: QuotaTask;
  image_task: ImageTask;
  image_storage: ImageStorage;
  image_url: ImageUrl;
  video_url: VideoUrl;
  video_task: VideoTask;
  file_task: FileTask;
  batch_task: BatchTask;
  reset_task: ResetTask;
  model_agent_health_check_task: ModelAgentHealthCheckTask;
  model_agent_session_keep: ModelAgentSessionKeep;
  model_agent_session_keep_task: ModelAgentSessionKeepTask;
  service_unavailable: ServiceUnavailable;
  elevenlabs: ElevenLabs;
  general_api: GeneralApi;
  test: Test;
  debug: Debug;
  logger: Logger;
}

export function submitSysConfigUpdate(data: SysConfigUpdate) {
  return axios.post('/api/v1/sys/config/update', data);
}

export interface SysConfigChangeStatus {
  action: string;
  open: boolean;
}

export function submitSysConfigChangeStatus(data: SysConfigChangeStatus) {
  return axios.post('/api/v1/sys/config/change/status', data);
}

export interface SysConfigReset {
  action: string;
}

export function submitSysConfigReset(data: SysConfigReset) {
  return axios.post('/api/v1/sys/config/reset', data);
}

export interface SysConfigRefresh {
  action: string;
}

export function submitSysConfigRefresh(data: SysConfigRefresh) {
  return axios.post('/api/v1/sys/config/refresh', data);
}

export interface SysConfigParams {
  domain?: string;
  path?: string;
}

export function querySysConfig(params: SysConfigParams) {
  return axios.post<SysConfigDetail>('/api/v1/open/sys/config', params);
}
