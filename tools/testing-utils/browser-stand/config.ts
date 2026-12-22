export const standUrl = 'http://127.0.0.1:4173/tools/testing-utils/browser-stand/index.html';

export type ExampleConfig = {
  examplePath: string;
  lang: string;
  props: Record<string, unknown>;
};

declare global {
  interface Window {
    renderExample: (config: ExampleConfig) => Promise<void>;
  }
}
