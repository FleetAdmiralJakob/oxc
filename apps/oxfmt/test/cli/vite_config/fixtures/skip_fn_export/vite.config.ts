const defineConfig = <T>(config: T) => config;

export default defineConfig(async ({ command }: { command: string }) => ({
  plugins: [],
  fmt: {
    semi: command === "build",
  },
}));
