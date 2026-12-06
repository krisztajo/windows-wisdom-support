import { describe, expect, it } from 'vitest';
import { phone, address } from '@/components/site/content';
describe('DigiSegéd contact details', () => {
  it('uses the supplied telephone number', () => { expect(phone).toBe('+36301111111'); });
  it('preserves the supplied street address', () => { expect(address).toBe('1118 Budapest, Fehérvári út 125.'); });
});
