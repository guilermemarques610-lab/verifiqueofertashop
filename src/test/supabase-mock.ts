import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
/** Typed client facade for focused query-chain test doubles; no network request is allowed. */
export function testSupabaseClient(overrides: object) {
  const client = createClient<Database>('https://unit-test.invalid', 'unit-test-public-key', {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: () => Promise.reject(new Error('Unexpected network request in unit test.')) },
  });
  return new Proxy(client, {
    get(target, property, receiver) {
      if (Object.prototype.hasOwnProperty.call(overrides, property)) return Reflect.get(overrides, property);
      return Reflect.get(target, property, receiver);
    },
  });
}
