// filepath: d:\academe-pulse-portal-main\vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8181,
  },
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [
        "favicon.ico",
        "asso_logo.png",
        "background.jpg",
        "background1.jpg",
        "background2.jpg",
        "background3.jpg",
        "placeholder.svg",
      ],
      manifest: {
        name: "Faculty Repository",
        short_name: "FacultyRepo",
        start_url: "/",
        display: "standalone",
        background_color: "#000000",
        theme_color: "#1d4ed8",
        icons: [
          {
            src: "asso_logo.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "asso_logo.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
      workbox: {
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024, // 5 MB limit for precaching large assets
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));

// PWA Setup Explanation:
// - VitePWA plugin enables Progressive Web App features (offline, installable).
// - `registerType: 'autoUpdate'` ensures service worker updates automatically.
// - `includeAssets` lists static files to cache (update with your actual assets).
// - `manifest` describes your app for mobile install (update name/icons as needed).
// - Tailwind CSS is already set up via postcss.config.js and index.css, not as a Vite plugin.

// For more information on configuring Vite, React, and PWA features, refer to the respective documentation:
//
