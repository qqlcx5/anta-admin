import type { App } from "vue";
import Table from "./src/table";
import type { AtTableInstallOptions } from "./types";

export const AtTable = Object.assign(Table, {
  install: (app: App, options?: AtTableInstallOptions) => {
    app.component(Table.name, Table);
    app.provide("locale", options ?? { locale: null, i18n: null, ssr: false });
  }
});

export default AtTable;

export * from "./types";
export * from "./locale";
