'use client';

import Link from 'next/link';
import { useState } from 'react';
import { mixedVenuesMessage } from './fulfillment';
import styles from './mixed-venues-notice.module.css';

export default function MixedVenuesNotice() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return <aside className={styles.notice} aria-label="Informacija o preuzimanju">
    <div role="status">
      <strong>Dva lokala. Samo dostava.</strong>
      <p>{mixedVenuesMessage}</p>
    </div>
    <Link href="/naruci/porudzbina/">Pogledaj porudžbinu <span aria-hidden="true">↗</span></Link>
    <button type="button" onClick={() => setDismissed(true)} aria-label="Zatvori obaveštenje o preuzimanju">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m2 2 8 8M10 2l-8 8" /></svg>
    </button>
  </aside>;
}
