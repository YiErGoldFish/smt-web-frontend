/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** 后端 API Base URL（含 /api/v1 前缀），定义在 .env */
  readonly VITE_API_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
