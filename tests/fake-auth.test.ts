import { createStoredSessionValue, hashCredential } from '@/lib/fake-auth';

describe('fake auth helpers', () => {
  it('creates a stable stored session marker', async () => {
    await expect(createStoredSessionValue()).resolves.toMatch(/^v1\./);
  });

  it('hashes credentials consistently', async () => {
    await expect(hashCredential('Avarrephil', 'concorde')).resolves.toHaveLength(64);
  });
});
