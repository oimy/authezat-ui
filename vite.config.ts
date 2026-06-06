import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";
import { defineConfig } from "vite";
import svgr from "vite-plugin-svgr";

export default defineConfig({
    plugins: [react(), svgr(), tailwindcss()],
    server: {
        port: 3411,
        allowedHosts: ["authezat-local.soia.asia"],
    },
    resolve: {
        alias: {
            "@css": resolve(__dirname, "src/css"),
            "@assets": resolve(__dirname, "src/assets"),
            "@apis": resolve(__dirname, "src/main/apis"),
            "@components": resolve(__dirname, "src/main/components"),
            "@hooks": resolve(__dirname, "src/main/hooks"),
            "@pages": resolve(__dirname, "src/main/pages"),
            "@utils": resolve(__dirname, "src/main/utils"),
        },
    },
    css: {
        modules: {
            localsConvention: "camelCase",
        },
    },
});
