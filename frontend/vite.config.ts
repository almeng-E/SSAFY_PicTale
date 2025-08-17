// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// 개발 중 CORS를 피하기 위해 프록시 사용
export default defineConfig({
  assetsInclude: ['**/*.ttf', '**/*.woff', '**/*.woff2'],
  plugins: [react()],
  server: {
    proxy: {
      "/api/v1": {
        target: "http://13.124.10.155:8082",
        changeOrigin: true,
        secure: false,
        xfwd: true,
        // 백엔드가 Origin 헤더를 보고 403을 내리는 경우가 있어 프록시에서 제거
        configure: (proxy /*: import('http-proxy').Server*/) => {
          proxy.on("proxyReq", (proxyReq) => {
            try {
              // Node.js ClientRequest에는 removeHeader가 있습니다.
              // 없으면 setHeader("", "")로도 우회 가능
              // @ts-ignore
              proxyReq.removeHeader?.("origin");
              // @ts-ignore
              proxyReq.removeHeader?.("referer");
            } catch {
              // 일부 런타임에서 removeHeader가 없다면 빈 값으로 덮어쓰기
              proxyReq.setHeader("origin", "");
              proxyReq.setHeader("referer", "");
            }
          });
        },
      },
    },
  },
});
