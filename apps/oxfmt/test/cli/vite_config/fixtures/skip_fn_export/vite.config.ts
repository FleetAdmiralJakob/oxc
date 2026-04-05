const defineConfig = (config: unknown) => config;

export default defineConfig(({ command }) => ({
  plugins: [],
  fmt: {
    semi: command === "serve" ? false : true,
  },
}));
