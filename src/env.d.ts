/// <reference types="vite/client" />

interface ImportMetaEnv {
  VITE_API_BASE: string;
  VITE_API_KEY: string;
}

interface ImportMeta {
  env: ImportMetaEnv & {
     MODE: 'development' | 'test' | 'production';
  };
}