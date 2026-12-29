import type { CachePricing, CacheSpend } from '@/api/common';

// OpenAI 缓存写入按 30 分钟/12 小时分档计费, 只有走 OpenAI 协议的提供商需要配置
export const isCacheTTLProvider = (code?: string, name?: string) =>
  ['openai', 'azure', 'fastapi'].includes((code || '').toLowerCase()) ||
  /openai|azure/i.test(name || '');

export const hasCacheTTLPrice = (items?: (CachePricing | undefined)[]) =>
  !!items?.some((item) => item?.write_30m_ratio || item?.write_12h_ratio);

export const hasCacheTTLTokens = (items?: CacheSpend[]) =>
  !!items?.some((item) => item?.write_30m_tokens || item?.write_12h_tokens);

// 实际生效的分档价格: 只配了一部分时, 依次用普通写入价格、30 分钟写入价格代替, 和网关计费一致
export const write30MPrice = (item?: CachePricing) =>
  item?.write_30m_ratio || item?.write_ratio;

export const write12HPrice = (item?: CachePricing) =>
  item?.write_12h_ratio || item?.write_ratio || item?.write_30m_ratio;
