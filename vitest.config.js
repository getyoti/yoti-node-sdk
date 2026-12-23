import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    coverage: {
      provider: 'v8',
      enabled: true,
      reporter: ['text', 'html', 'lcov'],
      include: ['src/**/*.js', 'config/**/*.js'],
    },
    projects: [
      {
        test: {
          name: 'all',
          include: ['./tests/**/*.spec.js'],
        },
      },
      {
        test: {
          name: 'idv_service',
          include: [
            './tests/client/idv.client.spec.js',
            './tests/idv_service/**/*.spec.js',
          ],
        },
      },
      {
        test: {
          name: 'digital_identity_service',
          include: [
            './tests/client/digital.identity.client.spec.js',
            './tests/digital_identity_service/**/*.spec.js',
          ],
        },
      },
      {
        test: {
          name: 'dynamic_sharing_service_profile_service',
          include: [
            './tests/client/yoti.client.spec.js',
            './tests/dynamic_sharing_service/**/*.spec.js',
            './tests/profile_service/**/*.spec.js',
          ],
        },
      },
    ],
  },
});
