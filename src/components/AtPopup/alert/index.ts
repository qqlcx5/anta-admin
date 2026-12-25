export type {
  AlertProps,
  BeforeCloseScope,
  IconType,
  PromptProps,
} from './alert';
export { useAlertContext } from './alert';
export { default as Alert } from './alert.vue';
export {
  atAlert as alert,
  clearAllAlerts,
  atConfirm as confirm,
  atPrompt as prompt,
} from './AlertBuilder';
