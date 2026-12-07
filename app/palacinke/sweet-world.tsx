'use client';
import Link from 'next/link';
import { useState } from 'react';
import { assetPath } from '../asset-path';
import BrandLogo from '../components/brand-logo';
import SocialIcons from '../components/social-icons';
import HoursStatus from '../components/hours-status';
import MenuPhoto from '../components/menu-photo';
import ComboPromo from '../components/combo-promo';
import BajaderaFeature from './bajadera-feature';
import MealCustomizer from '../naruci/meal-customizer';
import { canCustomize } from '../naruci/modifiers';
import { crepesSections } from '../naruci/crepes-menu';
import '../naruci/customizer.css';
import { money, useCart } from '../naruci/cart';
import { menu, type MenuItem } from '../naruci/menu';
import styles from './sweet-world.module.css';
import { LegalFooterLink } from '../legal/legal-links';

const crepes = menu.filter(item => item.menuGroup);
const pancakeFilters = [
  { id: 'sve', label: 'Sve' },
  { id: 'slatko', label: 'Slatko' },
  { id: 'slano', label: 'Slano' },
  { id: 'dorucak', label: 'Doručak' },
  { id: 'pice', label: 'Piće' },
] as const;
type PancakeFilter = typeof pancakeFilters[number]['id'];

export default function SweetWorld() {
  const { ready, count, total, cart, add } = useCart();
  const [pancakeFilter, setPancakeFilter] = useState<PancakeFilter>('sve');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const menuHeading = {
    sve: { eyebrow: 'ZA SVAKI UKUS.', title: 'Baš tvoj', description: 'Slatko, slano, doručak i piće na jednom mestu.' },
    slatko: { eyebrow: 'VREME JE ZA NEŠTO SLATKO.', title: 'Tvoj slatki', description: 'Od klasičnih palačinki do naših slatkih specijala.' },
    slano: { eyebrow: 'VREME JE ZA NEŠTO SLANO.', title: 'Tvoj slani', description: 'Slane palačinke, tortilje i italijanski sendviči.' },
    dorucak: { eyebrow: 'DOBAR DAN POČINJE DOBRIM ZALOGAJEM.', title: 'Za dobro', description: 'Prženice, jaja i omleti. Doručak do 13 h.' },
    pice: { eyebrow: 'VREME JE ZA OSVEŽENJE.', title: 'Tvoj omiljeni', description: 'Kafe sa ukusima, smoothie, šejkovi i ceđeni sokovi.' },
  }[pancakeFilter];
  const visibleSections = crepesSections.filter(section => pancakeFilter === 'sve' || section.course === pancakeFilter);

  function chooseItem(item: MenuItem) {
    if (canCustomize(item)) setSelectedItem(item);
    else add(item.id);
  }

  return <div className={styles.page}>
    <a className="skip" href="#ponuda">Preskoči na palačinke</a>
    <header className={styles.header}>
      <Link className={styles.logo} href="/" aria-label="Kod Šmece — izaberi slatki ili slani svet"><BrandLogo sweet /></Link>
      <nav aria-label="Slatki svet">
        <a href="#ponuda">Palačinke <span aria-hidden="true">↓</span></a>
        <Link href="/giros/#vrh">Slani svet <span aria-hidden="true">↗</span></Link>
      </nav>
      <Link className={styles.cartLink} href="/naruci/porudzbina/">Korpa <span data-cart-count>{count}</span></Link>
    </header>
    <main>
      <section className={styles.hero} aria-labelledby="sweet-hero-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>KOD ŠMECE / CRÊPES & COFFEE</p>
          <h1 id="sweet-hero-title">Slatko.<br /><em>Baš tvoje.</em></h1>
          <p className={styles.heroText}>Malo krema. Malo keksa.<br />Mnogo razloga za još jedan zalogaj.</p>
          <a href="#ponuda" className={styles.primary}>Izaberi palačinku <span aria-hidden="true">↗</span></a>
        </div>
        <div className={styles.heroVisual}>
          <span className={styles.halo} aria-hidden="true" />
          <span className={styles.heroNote} aria-hidden="true">Ovde je<br /><b>slatko.</b></span>
          <img className={styles.heroPlate} src={assetPath('/assets/pancake-plate.webp')} width="1200" height="1200" alt="Šmecina palačinka sa čokoladnim i belim prelivom, keksom i mrvicama" fetchPriority="high" />
          <span className={styles.handwritten} aria-hidden="true">ljubav na<br />prvi zalogaj ↗</span>
        </div>
        <div className={styles.heroBottom}><span>SLATKI SVET / VALJEVO</span><a href="#ponuda">Spusti se po nešto slatko <span aria-hidden="true">↓</span></a><Link href="/giros/#vrh">Ili si ipak za giros? ↗</Link></div>
      </section>
      <div className={styles.ribbon} aria-hidden="true"><span>Palačinke.</span><i>✳</i><span>Još jedan zalogaj.</span><i>✳</i><span>Palačinke.</span><i>✳</i><span>Još jedan zalogaj.</span></div>
      <section className={styles.menu} id="ponuda" aria-labelledby="pancakes-title">
        <div className={styles.menuInner}>
          <div className={styles.menuHeading}>
            <div>
              <p className={styles.eyebrow}>{menuHeading.eyebrow}</p>
              <h2 id="pancakes-title">{menuHeading.title}<br /><em>{pancakeFilter === 'dorucak' ? 'jutro.' : 'izbor.'}</em></h2>
            </div>
            <p>{menuHeading.description}</p>
          </div>
          <div className={styles.menuFilters} role="group" aria-label="Vrsta ponude">
            {pancakeFilters.map(filter => (
              <button
                type="button"
                key={filter.id}
                aria-pressed={pancakeFilter === filter.id}
                aria-controls="pancake-products"
                onClick={() => setPancakeFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <div id="pancake-products" className={styles.menuCatalog}>
            {visibleSections.map(section => <section className={styles.menuGroup} key={section.id} aria-labelledby={`group-${section.id}`}>
              <header className={styles.groupHeading}>
                <h3 id={`group-${section.id}`}>{section.title}</h3>
                {section.note && <p>{section.note}</p>}
              </header>
              <div className={styles.products}>
                {crepes.filter(item => item.menuGroup === section.id).map(item => {
                  const quantity = cart.filter(line => line.productId === item.id).reduce((sum, line) => sum + line.quantity, 0);
                  const customizable = canCustomize(item);
                  return <article className={`${styles.product}${item.photo ? ` ${styles.productWithPhoto}` : ''}`} key={item.id} data-menu-item={item.id}>
                    <span className={styles.productWatermark} aria-hidden="true">KŠ</span>
                    {item.photo && <img className={styles.productBackdrop} src={assetPath(`/assets/${item.photo}`)} alt="" aria-hidden="true" width="585" height="780" loading="lazy" />}
                    {customizable ? <button className={`${styles.productPhoto} ${styles.photoButton}`} type="button" disabled={!ready} onClick={() => chooseItem(item)} aria-label={`Pogledaj i prilagodi: ${item.name}`}><MenuPhoto item={item} /></button>
                      : <div className={styles.productPhoto}><MenuPhoto item={item} /></div>}
                    <div className={styles.productDetails}>
                      <div className={styles.productTitle}>
                        <h4>{customizable ? <button className={styles.nameButton} type="button" disabled={!ready} onClick={() => chooseItem(item)}>{item.name}</button> : item.name}</h4>
                        <strong>{money(item.price)}</strong>
                      </div>
                      <p className={styles.ingredients}>{item.ingredients.join(' · ') || item.description}</p>
                      {item.fasting && <span className={styles.fasting}>Posno</span>}
                      <div className={styles.productActions}>
                        {quantity > 0 && <span className={styles.quantity}>{quantity} u korpi</span>}
                        <button type="button" disabled={!ready} onClick={() => chooseItem(item)} className={styles.add} aria-label={`${customizable ? 'Prilagodi i dodaj' : 'Dodaj u korpu'}: ${item.name}`}>
                          <span>{customizable ? item.category === 'pice' ? 'Izaberi verziju' : 'Izaberi dodatke' : quantity > 0 ? 'Dodaj još' : 'Dodaj'}</span><span className={styles.addIcon} aria-hidden="true">+</span>
                        </button>
                      </div>
                    </div>
                  </article>;
                })}
              </div>
            </section>)}
          </div>
          <Link className={styles.textLink} href="/naruci/">Zaviri i među girose i burgere <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
      <BajaderaFeature />
      <section className={styles.together} id="slani-svet" aria-labelledby="together-title">
        <div className={styles.togetherInner}>
          <div className={styles.worldBridge}>
            <p className={styles.eyebrow}>SLATKO + SLANO / ISTA EKIPA</p>
            <span aria-hidden="true"><i /> SLATKO <b>→</b> SLANO <i /></span>
          </div>
          <div className={styles.togetherCopy}>
            <h2 id="together-title">Različiti ukusi.<br /><em>Jedna korpa.</em></h2>
            <p>Ti palačinku. Neko giros.<br />Sve stiže u jednoj porudžbini.</p>
            <Link className={styles.savoryButton} href="/giros/#vrh">Zaviri u slani svet <span aria-hidden="true">↗</span></Link>
          </div>
          <div className={styles.togetherPhoto}>
            <span className={styles.gyrosWord} aria-hidden="true">GIROS.</span>
            <img src={assetPath('/assets/gyros-hero.png')} alt="Giros u Šmecinom papiru" width="1000" height="1500" loading="lazy" />
            <span className={styles.gyrosStamp} aria-hidden="true">THE KING<br />OF GYROS.</span>
          </div>
        </div>
      </section>
    </main>
    <footer className={styles.footer}>
      <div className={styles.footerBrand}><Link href="/" aria-label="Kod Šmece — izbor sveta"><BrandLogo sweet /></Link><SocialIcons /></div>
      <div><span className={styles.footerLabel}>VIDIMO SE KOD ŠMECE</span><address><a href="https://www.google.com/maps/search/?api=1&query=Kara%C4%91or%C4%91eva+145+Valjevo">Karađorđeva 145, Valjevo ↗</a></address><HoursStatus /></div>
      <div className={styles.footerLinks}><a href="tel:+381649334933">064 9334 933</a><Link href="/giros/#vrh">Slani svet ↗</Link><Link href="/naruci/">Ceo meni ↗</Link><a href="#vrh">Na početak ↑</a><LegalFooterLink /></div>
    </footer>
    <ComboPromo triggerId="ponuda" variant="sweet" />
    {selectedItem && <MealCustomizer item={selectedItem} onClose={() => setSelectedItem(null)} onSave={(selection, quantity) => { add(selectedItem.id, selection, quantity); setSelectedItem(null); }} />}
    {count > 0 && <Link href="/naruci/porudzbina/" className={styles.basket}><span>Korpa <b>{count}</b></span><strong>{money(total)} <span aria-hidden="true">↗</span></strong></Link>}
  </div>;
}
