import type { DefineComponent } from "vue";
import type { AtDescriptions } from "@/components/AtDescriptions";
import type { AtIcon } from "@/components/ReIcon";
import type { AtTable } from "@/components/AtTable";

/** 权限控制组件公共 `Props` */
type AuthorityProps = {
  value?: string | string[];
};

declare module "vue" {
  export interface GlobalComponents {
    AtDescriptions: typeof AtDescriptions;
    AtIcon: typeof AtIcon;
    AtTable: typeof AtTable;
    Auth: DefineComponent<AuthorityProps>;
    Perms: DefineComponent<AuthorityProps>;
  }
}

export {};