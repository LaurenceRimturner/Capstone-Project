import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    environment: "node",
    // The first run downloads MongoDB for mongodb-memory-server
    hookTimeout: 60000,
  },
});
