import { $t } from "@/plugins/i18n";
import { atShowcase } from "@/router/enums";

export default {
  path: "/at-showcase",
  redirect: "/at-showcase/index",
  meta: {
    icon: "ri:apps-2-line",
    title: $t("menus.antaAtShowcase"),
    rank: atShowcase
  },
  children: [
    {
      path: "/at-showcase/index",
      name: "AtShowcase",
      component: () => import("@/views/at-showcase/index.vue"),
      meta: {
        title: $t("menus.antaAtShowcase")
      }
    }
  ]
} satisfies RouteConfigsTable;
