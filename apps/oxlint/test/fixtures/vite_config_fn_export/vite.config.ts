const defineConfig = <T>(config: T) => config;

export default defineConfig(async ({ command }: { command: string }) => ({
  plugins: [],
  lint: {
    rules: {
      "no-debugger": command === "build" ? "warn" : "error",
    },
  },
}));
