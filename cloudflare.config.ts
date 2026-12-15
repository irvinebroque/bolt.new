import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'bolt',
    entrypoint: './worker.ts',
    compatibilityDate: '2026-11-27',
    compatibilityFlags: ['nodejs_compat'],
    env: {
      ANTHROPIC_API_KEY: bindings.secret(),
    },
  },
});
