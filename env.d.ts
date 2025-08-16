/// <reference types="vite/client" />
   interface ImportMetaEnv {
      readonly VITE_APP_TITLE: string;
      // Add other environment variables here with their respective types
      // For example:
      // readonly VITE_API_URL: string;
      // readonly VITE_DEBUG_MODE: boolean;
    }

    interface ImportMeta {
      readonly env: ImportMetaEnv;
    }