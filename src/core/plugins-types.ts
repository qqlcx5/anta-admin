import type { Component } from 'vue';

export interface AtPluginsFormOptions {
  useAtForm: (...args: any[]) => any;
}

export interface AtPluginsModalOptions {
  useAtModal?: () => any;
}

export interface AtPluginsMessageOptions {
  useMessage?: () => any;
}

export interface AtPluginsComponentsOptions {
  [key: string]: Component;
}

export interface AtPluginsOptions {
  form?: AtPluginsFormOptions;
  modal?: AtPluginsModalOptions;
  message?: AtPluginsMessageOptions;
  components?: AtPluginsComponentsOptions;
}
