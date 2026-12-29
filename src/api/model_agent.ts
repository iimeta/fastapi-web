import axios from 'axios';
import qs from 'query-string';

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
  mode: any;
  ttl: any;
  fail_ttl: any;
  fail_switch_threshold: any;
  user_limit: any;
  agent_limit: any;
  global_limit: any;
  rules: SessionKeepRule[];
  enable_system_prompt_hash: any;
}

export interface ModelAgentBaseInfo {
  id?: string;
  provider_id: string;
  name: string;
  base_url: string;
  path: string;
  weight: any;
  remark: string;
  status?: number;
}

export interface ModelAgentAdvanced {
  tags: string[];
  endpoints: string[];
  billing_methods: number[];
  groups: string[];
  models: string[];
  is_enable_model_replace: boolean;
  replace_models: string[];
  target_models: string[];
  is_enable_health_check: boolean;
  is_enable_session_keep: boolean;
  session_keep_config: ModelAgentSessionKeep;
  is_remove_abnormal_model: boolean;
  is_never_disable: boolean;
  lb_strategy: string;
  key: string;
  is_never_disable_key: boolean;
  is_enable_data_passthrough: boolean;
  is_disable_reasoning: boolean;
  req_passthrough_params: string[];
  req_header_passthrough_mode: string;
  req_header_passthrough_list: string[];
  res_passthrough_params: string[];
  res_header_passthrough_mode: string;
  res_header_passthrough_list: string[];
}

export type ModelAgentCreate = ModelAgentBaseInfo & ModelAgentAdvanced;

export function submitModelAgentCreate(data: ModelAgentCreate) {
  return axios.post('/api/v1/model/agent/create', data);
}

export interface ModelAgentPage {
  id: string;
  provider_id: string;
  provider_code: string;
  provider_name: string;
  name: string;
  base_url: string;
  path: string;
  weight: number;
  billing_methods: number[];
  groups: string[];
  group_names: string[];
  models: string[];
  model_names: string[];
  status: number;
  remark: string;
  tags: string[];
}
export interface Paging {
  page: number;
  page_size: number;
  total: number;
  page_count: number;
}

export interface ModelAgentPageParams extends Partial<ModelAgentPage> {
  current: number;
  pageSize: number;
}

export interface ModelAgentPageRes {
  items: ModelAgentPage[];
  paging: Paging;
}

export function queryModelAgentPage(params: ModelAgentPageParams) {
  return axios.post<ModelAgentPageRes>('/api/v1/model/agent/page', params);
}

export interface ModelAgentList {
  id: string;
  provider_id: string;
  name: string;
  base_url: string;
  path: string;
  weight: number;
  models: string[];
  status: number;
  tags: string[];
  remark: string;
}

export interface ModelAgentListRes {
  items: ModelAgentList[];
}

export function queryModelAgentList() {
  return axios.get<ModelAgentListRes>('/api/v1/model/agent/list');
}

export interface ModelAgentTagListRes {
  tags: string[];
}

export function queryModelAgentTagList() {
  return axios.get<ModelAgentTagListRes>('/api/v1/model/agent/tags');
}

export interface ModelAgentDeleteParams {
  id: string;
  delete_keys?: boolean;
}

export function submitModelAgentDelete(params: ModelAgentDeleteParams) {
  return axios.post('/api/v1/model/agent/delete', params);
}

export interface ModelAgentDetailParams {
  id: any;
}

export interface ModelAgentDetail {
  id: string;
  provider_id: string;
  provider_code: string;
  provider_name: string;
  name: string;
  base_url: string;
  path: string;
  tags: string[];
  weight: number;
  endpoints: string[];
  billing_methods: number[];
  groups: string[];
  group_names: string[];
  models: string[];
  model_names: string[];
  fallback_names: string[];
  fallback_model_names: string[];
  is_enable_model_replace: boolean;
  replace_models: string[];
  target_models: string[];
  is_enable_health_check: boolean;
  is_enable_session_keep: boolean;
  session_keep_config: ModelAgentSessionKeep;
  session_keep_count: number;
  is_remove_abnormal_model: boolean;
  is_never_disable: boolean;
  abnormal_models: string[];
  abnormal_model_names: string[];
  lb_strategy: number;
  key: string;
  status: number;
  remark: string;
  is_never_disable_key: boolean;
  is_auto_disabled: boolean;
  auto_disabled_reason: string;
  is_enable_data_passthrough: boolean;
  is_disable_reasoning: boolean;
  req_passthrough_params: string[];
  req_header_passthrough_mode: number;
  req_header_passthrough_list: string[];
  res_passthrough_params: string[];
  res_header_passthrough_mode: number;
  res_header_passthrough_list: string[];
  created_at: string;
  updated_at: string;
}

export function queryModelAgentDetail(params: ModelAgentDetailParams) {
  return axios.get<ModelAgentDetail>('/api/v1/model/agent/detail', {
    params,
    paramsSerializer: (obj) => {
      return qs.stringify(obj);
    },
  });
}

export type ModelAgentUpdate = ModelAgentBaseInfo & ModelAgentAdvanced;

export function submitModelAgentUpdate(data: ModelAgentUpdate) {
  return axios.post('/api/v1/model/agent/update', data);
}

export interface ModelAgentChangeStatus {
  id: string;
  status: number;
}

export function submitModelAgentChangeStatus(data: ModelAgentChangeStatus) {
  return axios.post('/api/v1/model/agent/change/status', data);
}

export interface ModelAgentChangeWeight {
  id: string;
  weight: number;
}

export function submitModelAgentChangeWeight(data: ModelAgentChangeWeight) {
  return axios.post('/api/v1/model/agent/change/weight', data);
}

export interface ModelAgentBatchOperate {
  action: string;
  ids?: string[];
  value?: any;
  delete_keys?: boolean;
}

export function submitModelAgentBatchOperate(data: ModelAgentBatchOperate) {
  return axios.post('/api/v1/model/agent/batch/operate', data);
}

export interface QuickFillModelParams {
  provider_id?: string;
  base_url: string;
  key: string;
}

export interface QuickFillModelRes {
  models: string[];
}

export function quickFillModel(data: QuickFillModelParams) {
  return axios.post('/api/v1/model/agent/quick/fill/model', data);
}

export interface TestModelParams {
  model_agent_id: string;
  model_id: string;
  test_method: number;
  base_url: string;
  key: string;
}

export function testModel(data: TestModelParams) {
  return axios.post('/api/v1/model/agent/test/model', data);
}

export function queryModelAgentSessionKeepCount(
  params: ModelAgentDetailParams
) {
  return axios.get<{ count: number }>(
    '/api/v1/model/agent/session/keep/count',
    {
      params,
      paramsSerializer: (obj) => {
        return qs.stringify(obj);
      },
    }
  );
}

export function clearModelAgentSessionKeepCache(data: { id: string }) {
  return axios.post('/api/v1/model/agent/session/keep/clear', data);
}

export function clearAllModelAgentSessionKeepCache() {
  return axios.post('/api/v1/model/agent/session/keep/clear/all');
}
