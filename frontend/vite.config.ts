import { defineConfig, loadEnv } from "vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig(({ mode }) => {
  // 用于本地 mock 判断（前端内部逻辑会探测 31337 并走 mock 实例）
  const env = loadEnv(mode, process.cwd(), "");
  return {
    // 通过环境变量 BASE_PATH 注入构建基础路径（GH Pages: "" 或 "/<repo>"）
    base: (process.env.BASE_PATH ?? (env as any).BASE_PATH ?? "/"),
    server: { port: 5173 },
    define: { __APP_ENV__: JSON.stringify(env.APP_ENV || mode) },
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
  };
});


