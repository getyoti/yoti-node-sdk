import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

async function getYotiConfig() {
  const { yoti } = await import('../../config/index.js');
  return yoti;
}

describe('Yoti Config', () => {
  const INITIAL_ENV = process.env;

  beforeEach(async () => {
    vi.resetModules();
    process.env = { ...INITIAL_ENV };
  });

  afterEach(() => {
    process.env = INITIAL_ENV;
  });

  describe('connectApi', () => {
    it('should default to production API URL', async () => {
      const config = await getYotiConfig();
      expect(config.connectApi).toBe('https://api.yoti.com/api/v1');
    });

    it('should use YOTI_CONNECT_API environment variable', async () => {
      process.env.YOTI_CONNECT_API = 'some-api-url';
      const config = await getYotiConfig();
      expect(config.connectApi).toBe('some-api-url');
    });

    it('should use YOTI_API_URL environment variable', async () => {
      process.env.YOTI_API_URL = 'some-other-api-url';
      const config = await getYotiConfig();
      expect(config.connectApi).toBe('some-other-api-url');
    });
  });

  describe('idvApi', () => {
    it('should default to production IDV API URL', async () => {
      const config = await getYotiConfig();
      expect(config.idvApi).toBe('https://api.yoti.com/idverify/v1');
    });

    it('should use YOTI_IDV_API environment variable', async () => {
      process.env.YOTI_IDV_API = 'some-idv-url';
      const config = await getYotiConfig();
      expect(config.idvApi).toBe('some-idv-url');
    });

    it('should use YOTI_IDV_API_URL environment variable', async () => {
      process.env.YOTI_IDV_API_URL = 'some-other-idv-url';
      const config = await getYotiConfig();
      expect(config.idvApi).toBe('some-other-idv-url');
    });
  });
});
