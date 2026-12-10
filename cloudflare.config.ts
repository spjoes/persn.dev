import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "persndev",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-10",
    domains: ["persn.dev", "www.persn.dev"],
    observability: {
      enabled: true,
    },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: [
        "/*",
        "!/_next/static/*",
        "!/*/_next/static/*",
        "!/images/*",
        "!/favicon.ico",
      ],
    },
    env: {
      ASSETS: bindings.assets(),
    },
  }),
});
