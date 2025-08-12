import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [
    react(),
    svgr({
      svgrOptions: {
        icon: true,
        exportType: "named",
      },
    }),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    proxy: {
      "/api/v1": {
        target: "http://13.124.10.155:8082",
        changeOrigin: true,
        secure: false,
        configure: (proxy) => {
          proxy.on("proxyReq", (proxyReq) => {
            // ❌ 잘못 넣었던 요청측 CORS 헤더 제거
            proxyReq.removeHeader("Access-Control-Allow-Origin");
            proxyReq.removeHeader("Access-Control-Allow-Methods");
            proxyReq.removeHeader("Access-Control-Allow-Headers");

            // ✅ 가장 중요: Origin 헤더 제거(또는 타깃으로 교체)
            proxyReq.removeHeader("origin");
            // 또는 proxyReq.setHeader("origin", "http://13.124.10.155:8082");
          });
        },
      },
    },
  },
});
