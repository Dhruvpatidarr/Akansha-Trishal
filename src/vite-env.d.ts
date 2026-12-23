/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ENABLE_THEME_TOOLBAR?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
