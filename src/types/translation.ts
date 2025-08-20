import { defaultNamespace, resources } from '../translation/locales';

export type Languages = keyof typeof resources;
export type Language = Languages[number];

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: typeof defaultNamespace;
    resources: typeof resources.en;
    strictKeyChecks: true;
  }
}
