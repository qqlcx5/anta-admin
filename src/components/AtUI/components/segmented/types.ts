import type { Component } from "vue";

export interface SegmentedItem {
  label: string;
  value: string;
}

export interface OptionsType {
  /** 文字 */
  label?: string | (() => any);
  /** 图标（Iconify 标识或 Vue 组件） */
  icon?: string | Component;
  /** 选中值 */
  value?: any;
  /** 禁用 */
  disabled?: boolean;
  /** Tooltip 提示 */
  tip?: string;
  /** 附加数据 */
  [key: string]: any;
}
