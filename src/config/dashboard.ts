import type { FeatureKey } from '../types/dashboard'

export const PRICE_BAND_OPTIONS = ['[0,29)', '[29,59)', '[59,89)', '[89,119)', '[119,∞)'] as const

export const INTENT_OPTIONS = [
  '流量用尽自动扣费/用尽不停机',
  '话费不足仍超套/停机超套',
  '安心包/加油包自动叠加',
  '月结周期超套',
  '流量去向不明',
  '流量消耗异常',
  '计费标准/套外单价争议',
  '有余量仍产生超套扣费',
  '长期/多期累计扣费',
  '用WiFi/在家仍扣流量',
  '未开数据/未使用流量仍扣费',
  '双卡切换流量使用争议',
  '定向流量未优先使用',
  '副卡/家人共享流量',
  '境外/国际漫游',
  '提醒缺失',
  '提醒滞后/扣费与提醒同时',
  '其他',
] as const

export const FEATURE_TABS: Array<{ key: FeatureKey; label: string }> = [
  { key: 'priceBand', label: '主套价格' },
  { key: 'paymentType', label: '付费方式' },
  { key: 'tenure', label: '在网时长' },
  { key: 'brand', label: '客户品牌' },
]
