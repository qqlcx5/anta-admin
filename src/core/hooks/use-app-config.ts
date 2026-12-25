export interface ApplicationConfig {
  apiURL?: string;
  auth?: {
    dingding?: {
      clientId: string;
      corpId: string;
    };
  };
}

/**
 * 读取应用运行时配置（优先 window._ANTA_ADMIN_PRO_APP_CONF_，否则回退环境变量）
 */
export function useAppConfig(
  env: Record<string, any>,
  isProduction: boolean
): ApplicationConfig {
  const globalConf = (window as any)._ANTA_ADMIN_PRO_APP_CONF_;
  const config = (isProduction && globalConf ? globalConf : env) ?? {};

  const {
    VITE_GLOB_API_URL,
    VITE_GLOB_AUTH_DINGDING_CORP_ID,
    VITE_GLOB_AUTH_DINGDING_CLIENT_ID
  } = config;

  const applicationConfig: ApplicationConfig = {
    apiURL: VITE_GLOB_API_URL,
    auth: {}
  };
  if (VITE_GLOB_AUTH_DINGDING_CORP_ID && VITE_GLOB_AUTH_DINGDING_CLIENT_ID) {
    applicationConfig.auth = {
      dingding: {
        clientId: VITE_GLOB_AUTH_DINGDING_CLIENT_ID,
        corpId: VITE_GLOB_AUTH_DINGDING_CORP_ID
      }
    };
  }

  return applicationConfig;
}
