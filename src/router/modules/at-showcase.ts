import { $t } from "@/plugins/i18n";
import { atShowcase } from "@/router/enums";

export default {
  path: "/at-showcase",
  redirect: "/at-showcase/ui",
  meta: {
    icon: "ri:apps-2-line",
    title: $t("menus.antaAtShowcase"),
    rank: atShowcase
  },
  children: [
    {
      path: "/at-showcase/ui",
      name: "AtShowcaseUI",
      component: () => import("@/views/at-showcase/ui.vue"),
      meta: {
        title: $t("menus.antaAtShowcaseUI")
      }
    },
    {
      path: "/at-showcase/form-popup",
      name: "AtShowcaseFormPopup",
      component: () => import("@/views/at-showcase/form-popup.vue"),
      meta: {
        title: $t("menus.antaAtShowcaseFormPopup")
      }
    },
    {
      path: "/at-showcase/grid-plugins",
      name: "AtShowcaseGridPlugins",
      component: () => import("@/views/at-showcase/grid-plugins.vue"),
      meta: {
        title: $t("menus.antaAtShowcaseGridPlugins")
      }
    },
    {
      path: "/at-showcase/common",
      name: "AtShowcaseCommon",
      component: () => import("@/views/at-showcase/common.vue"),
      meta: {
        title: $t("menus.antaAtShowcaseCommon")
      }
    },
    {
      path: "/at-showcase/blocks",
      name: "AtShowcaseBlocks",
      component: () => import("@/views/at-showcase/blocks.vue"),
      meta: {
        title: $t("menus.antaAtShowcaseBlocks")
      }
    }
  ]
} satisfies RouteConfigsTable;
