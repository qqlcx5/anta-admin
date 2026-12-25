import type { DefineComponent } from "vue";
import type { PureDescriptions } from "@/components/ReDescriptions";
import type { AtIcon } from "@/components/ReIcon";
import type { PureTable } from "@/components/RePureTable";

/** 权限控制组件公共 `Props` */
type AuthorityProps = {
  value?: string | string[];
};

declare module "vue" {
  export interface GlobalComponents {
    PureDescriptions: typeof PureDescriptions;
    AntaDescriptions: typeof PureDescriptions;
    AtIcon: typeof AtIcon;
    PureTable: typeof PureTable;
    "pure-table": typeof PureTable;
    Auth: DefineComponent<AuthorityProps>;
    Perms: DefineComponent<AuthorityProps>;
  }
}

export {};
