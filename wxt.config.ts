import { defineConfig } from 'wxt';

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  manifest: ({ browser }) => ({
    permissions: ['scripting', 'activeTab'],
    host_permissions: [
      '<all_urls>',           // simplest option
      // or more restrictive:
      // 'https://*/*',
      // 'http://*/*',
    ],
    // Firefox-specific settings (required by AMO for new add-ons).
    // After the first signing, add the `id` received from AMO here.
    ...(browser === 'firefox' && {
      browser_specific_settings: {
        gecko: {
          // id: '<your-geckoid>',
          strict_min_version: '109.0',
          data_collection_permissions: { required: ['none'] },
        },
      },
    }),
  }),
});
