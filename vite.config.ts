import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

const PROD_CSP =
  "default-src 'none'; script-src 'self'; style-src 'self'; connect-src https://api.frankfurter.dev; img-src 'self'; font-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'";

function injectProductionCsp(): Plugin {
  return {
    name: "inject-production-csp",
    apply: "build",
    transformIndexHtml(html) {
      return {
        html,
        tags: [
          {
            tag: "meta",
            attrs: {
              "http-equiv": "Content-Security-Policy",
              content: PROD_CSP
            },
            injectTo: "head"
          }
        ]
      };
    }
  };
}

export default defineConfig({
  base: "./",
  plugins: [react(), injectProductionCsp()],
  build: {
    assetsInlineLimit: 0
  }
});
