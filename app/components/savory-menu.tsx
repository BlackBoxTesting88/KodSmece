'use client';

import Link from 'next/link';
import { useState } from 'react';
import { assetPath } from '../asset-path';
import MenuPhoto from './menu-photo';
import MealCustomizer from '../naruci/meal-customizer';
import { money, useCart } from '../naruci/cart';
import { menu, type MenuItem } from '../naruci/menu';
import '../naruci/customizer.css';
import styles from './savory-menu.module.css';

const groups = [
  { id: 'giros', title: 'Girosi', note: 'Grčki klasik, složen po tvom ukusu.' },
  { id: 'burgeri', title: 'Burgeri', note: 'Tvoj favorit između dve zemičke.' },
] as const;

const savoryItems = menu.filter(item => !item.isBundle && (item.category === 'giros' || item.category === 'burgeri'));

export default function SavoryMenu() {
  const { ready, count, total, cart, add } = useCart();
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  return <>
    <section className={styles.menu} id="meni" aria-labelledby="savory-menu-title">
      <div className={styles.inner}>
        <header className={styles.heading}>
          <div>
            <p className={styles.eyebrow}>KOD ŠMECE / THE KING OF GYROS</p>
            <h2 id="savory-menu-title">Tvoj slani <em>izbor.</em></h2>
          </div>
          <div className={styles.signature}>
            <svg className={styles.seal} viewBox="0 0 240 240" aria-hidden="true" focusable="false">
              <circle className={styles.sealRing} cx="120" cy="120" r="113" />
              <circle className={styles.sealDashes} cx="120" cy="120" r="103" />
              <path className={styles.sealCrown} d="M86 79 81 56 103 69 120 47 137 69 159 56 154 79ZM90 88h60" />
              <text className={styles.sealWords} x="120" y="132" textAnchor="middle">SLOŽI<tspan x="120" y="173">PO SVOM.</tspan></text>
              <text className={styles.sealTag} x="120" y="199" textAnchor="middle">THE KING OF GYROS</text>
            </svg>
            <p>Prvo izaberi omiljeno jelo.<br />Priloge i dodatke složi po svom.</p>
          </div>
        </header>
        <nav className={styles.shortcuts} aria-label="Slana ponuda">
          <a href="#giros">Girosi <span aria-hidden="true">↓</span></a>
          <a href="#burgeri">Burgeri <span aria-hidden="true">↓</span></a>
        </nav>
        {groups.map(group => <section className={styles.group} id={group.id} key={group.id} aria-labelledby={`savory-${group.id}-title`}>
          <header className={styles.groupHeading}>
            <h3 id={`savory-${group.id}-title`}>{group.title}</h3>
            <p>{group.note}</p>
          </header>
          <div className={styles.products}>
            {savoryItems.filter(item => item.category === group.id).map(item => {
              const quantity = cart.filter(line => line.productId === item.id).reduce((sum, line) => sum + line.quantity, 0);
              return <article className={`${styles.product}${item.photo ? ` ${styles.productWithPhoto}` : ''}`} key={item.id} data-menu-item={item.id}>
                {item.photo && <img className={styles.productBackdrop} src={assetPath(`/assets/${item.photo}`)} alt="" aria-hidden="true" width="585" height="780" loading="lazy" />}
                <button className={styles.photo} type="button" disabled={!ready} onClick={() => setSelectedItem(item)} aria-label={`Pogledaj i prilagodi: ${item.name}`}>
                  <MenuPhoto item={item} />
                </button>
                <div className={styles.details}>
                  <div className={styles.title}>
                    <h4><button type="button" disabled={!ready} onClick={() => setSelectedItem(item)}>{item.name}</button></h4>
                    <strong>{money(item.price)}</strong>
                  </div>
                  <p className={styles.ingredients}>{item.ingredients.join(' · ')}</p>
                  <div className={styles.actions}>
                    {quantity > 0 && <span className={styles.quantity}>{quantity} u korpi</span>}
                    <button className={styles.add} type="button" disabled={!ready} onClick={() => setSelectedItem(item)} aria-label={`Prilagodi i dodaj: ${item.name}`}>
                      <span>Izaberi dodatke</span><span className={styles.addIcon} aria-hidden="true">+</span>
                    </button>
                  </div>
                </div>
              </article>;
            })}
          </div>
        </section>)}
      </div>
    </section>
    {selectedItem && <MealCustomizer item={selectedItem} onClose={() => setSelectedItem(null)} onSave={(selection, quantity) => { add(selectedItem.id, selection, quantity); setSelectedItem(null); }} />}
    {count > 0 && <Link className={styles.basket} href="/naruci/porudzbina/"><span>Korpa <b>{count}</b></span><strong>{money(total)} <span aria-hidden="true">↗</span></strong></Link>}
  </>;
}
