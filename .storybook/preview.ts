import { applicationConfig } from "@storybook/angular";
import { provideIonicAngular } from "@ionic/angular/standalone";
export default {
  decorators: [
    applicationConfig({ providers: [provideIonicAngular({ mode: "md" })] }),
  ],
  globalTypes: {
    theme: {
      description: "Tema",
      toolbar: { icon: "circlehollow", items: ["light", "dark"] },
    },
  },
  initialGlobals: { theme: "light" },
  parameters: { layout: "padded" },
  beforeEach: ({ globals }: { globals: Record<string, string> }) => {
    document.documentElement.classList.toggle(
      "dark",
      globals["theme"] === "dark",
    );
  },
};
