const defineConfig = (config: unknown) => config;

export default defineConfig(async ({ command }) => ({
  plugins: [],
  lint: {
    rules: {
      "no-debugger": command === "serve" ? "off" : "warn",
    },
  },
}));
