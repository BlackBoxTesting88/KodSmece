'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { assetPath } from '../asset-path';
import { money, useCart } from '../naruci/cart';
import { promoCombo } from '../naruci/menu';
import styles from './combo-promo.module.css';

export default function ComboPromo({ triggerId, variant = 'savory' }: { triggerId: string; variant?: 'savory' | 'sweet' }) {
  const sweet = variant === 'sweet';
  const dialogRef = useRef<HTMLDialogElement>(null);
  const shown = useRef(false);
  const [open, setOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const { ready, add } = useCart();

  useEffect(() => {
    const target = document.getElementById(triggerId);
    if (!target) return;

    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting) || shown.current) return;
      shown.current = true;
      observer.disconnect();
      setOpen(true);
    }, { rootMargin: '0px 0px -20% 0px', threshold: 0 });

    observer.observe(target);
    return () => observer.disconnect();
  }, [triggerId]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;

    dialog.showModal();
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [open]);

  function addCombo() {
    if (!ready || added) return;
    add(promoCombo.id);
    setAdded(true);
  }

  return <dialog
    ref={dialogRef}
    className={`${styles.dialog}${sweet ? ` ${styles.sweet}` : ''}`}
    aria-labelledby="combo-promo-title"
    aria-describedby="combo-promo-description"
    onCancel={() => setOpen(false)}
    onClose={() => setOpen(false)}
    onClick={event => { if (event.target === event.currentTarget) setOpen(false); }}
  >
    <div className={styles.card}>
      <button className={styles.close} type="button" autoFocus aria-label="Zatvori promo ponudu" onClick={() => setOpen(false)}><svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3 3 10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg></button>
      <div className={styles.visual} aria-hidden="true">
        <span className={styles.visualLabel}>ŠMECIN KOMBO</span>
        <span className={styles.orbit} />
        <img className={styles.gyros} src={assetPath('/assets/gyros-hero.png')} alt="" width="1000" height="1500" loading="lazy" />
        <img className={styles.pancake} src={assetPath('/assets/pancake-plate.webp')} alt="" width="1200" height="1200" loading="lazy" />
        <span className={styles.can}><span>COLA</span><small>0,33 l</small></span>
        <span className={styles.seal}>{sweet ? 'Najbolje iz' : 'Slano + slatko'}<br /><b>{sweet ? 'oba sveta.' : 'pun pogodak.'}</b></span>
      </div>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>{sweet ? 'MALO SLATKO. MALO SLANO. BAŠ TVOJE.' : 'DOBAR APETIT. JOŠ BOLJA CENA.'}</p>
        <h2 id="combo-promo-title">{sweet ? 'Slatko si izabrao.' : 'Prvo giros.'}<br /><em>{sweet ? 'A nešto slano?' : 'Onda uživanje.'}</em></h2>
        <p id="combo-promo-description" className={styles.description}>{sweet ? <>Uz omiljenu palačinku ide i vrhunski giros.<br />Sve zajedno po jednoj dobroj ceni.</> : <>Ne moraš da biraš između slanog i slatkog.<br />Kod Šmece ide i jedno i drugo.</>}</p>
        <ul className={styles.includes}>
          {promoCombo.ingredients.map(ingredient => <li key={ingredient}>{ingredient}</li>)}
        </ul>
        <div className={styles.priceRow}><span>Ceo kombo za</span><strong>{money(promoCombo.price)}</strong></div>
        {added ? <Link className={styles.primary} href="/naruci/porudzbina/">Idi u korpu <span aria-hidden="true">↗</span></Link> : <button className={styles.primary} type="button" disabled={!ready} onClick={addCombo}>{sweet ? 'Hoću slatko + slano' : 'Hoću ovaj kombo'} <span aria-hidden="true">↗</span></button>}
        <p className={styles.feedback} role="status">{added ? 'Kombo je u korpi. Dobar izbor!' : sweet ? 'Slatko + slano. Najbolje iz oba sveta.' : 'Tri favorita. Jedna dobra odluka.'}</p>
        <button className={styles.dismiss} type="button" onClick={() => setOpen(false)}>Nastavi razgledanje</button>
      </div>
    </div>
  </dialog>;
}
