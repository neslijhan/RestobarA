import type { StorybookConfig } from "@storybook/angular";
const config: StorybookConfig = {
  stories: ["../src/app/**/*.stories.ts"],
  framework: { name: "@storybook/angular", options: {} },
  staticDirs: [{ from: "../src/assets", to: "/assets" }],
};
export default config;
