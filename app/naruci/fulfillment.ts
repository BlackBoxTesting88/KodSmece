import { menu, type Venue } from './menu';
import type { CartLine } from './cart-model';

export const mixedVenuesMessage = 'Jela iz tvoje korpe pripremaju se na dve različite lokacije. Za ovu porudžbinu lično preuzimanje nije moguće.';

export function getCartVenues(cart: readonly CartLine[]): Venue[] {
  const venues = new Set<Venue>();
  for (const line of cart) {
    if (line.quantity <= 0) continue;
    const item = menu.find(product => product.id === line.productId);
    if (!item) continue;
    const itemVenues: readonly Venue[] = item.venues ?? [item.category === 'palacinke' ? 'crepes' : 'savory'];
    for (const venue of itemVenues) venues.add(venue);
  }
  return (['savory', 'crepes'] as const).filter(venue => venues.has(venue));
}
