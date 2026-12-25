import type {
  TableColumnFilterPlacement,
  TableColumnSortOrders,
  TableColumnSortable,
  TableColumnRenderer,
  TableColumnFixed,
  TableColumnScope,
  TableColumnType,
  TableColumns,
  TableColumn
} from "./table-column";
import type { TableProps, AtTableProps, AdaptiveConfig } from "./table-props";
import type { TranslatePair, DefaultLanguage, Language } from "./locale";
import type { LoadingConfig } from "./loading-config";
import type { PaginationProps } from "./pagination";
import type { I18n } from "vue-i18n";

type Size = "large" | "default" | "small";
type Align = "left" | "center" | "right";
type Effect = "dark" | "light";
type Layout = "fixed" | "auto";
type AtTableInstallOptions = {
  /** 国际化配置。简体中文：`zhCn`、繁体中文：`zhTw`、英语: `en`，也可以传入自定义国际化语言 */
  locale?: DefaultLanguage | Language;
  /** 自适应国际化语言 */
  i18n?: I18n;
  /** 是否是服务端渲染 */
  ssr?: boolean;
};

export type {
  TableColumnFilterPlacement,
  AtTableInstallOptions,
  TableColumnSortOrders,
  TableColumnSortable,
  TableColumnRenderer,
  TableColumnScope,
  TableColumnFixed,
  TableColumnType,
  PaginationProps,
  DefaultLanguage,
  AtTableProps,
  AdaptiveConfig,
  TranslatePair,
  LoadingConfig,
  TableColumns,
  TableColumn,
  TableProps,
  Language,
  Layout,
  Effect,
  Align,
  Size
};
