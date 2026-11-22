'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { useCart } from '../cart';
import CartReceipt from '../cart-receipt';
import ShopFooter from '../shop-footer';
import { PrivacyNotice, CheckoutTerms } from '../../legal/legal-links';
import BrandLogo from '../../components/brand-logo';
import { mixedVenuesMessage } from '../fulfillment';

export default function Checkout() {
  const { ready, count, total, cart, venues, deliveryOnly } = useCart();
  const [delivery, setDelivery] = useState(false);
  const needsDeliveryChoice = deliveryOnly && !delivery;
  const needsAddress = delivery || deliveryOnly;
  const [payment, setPayment] = useState<'card' | 'cash'>('card');
  const cartSnapshot = JSON.stringify(cart);
  const [confirmation, setConfirmation] = useState<{ total: number; delivery: boolean; payment: 'card' | 'cash'; cartSnapshot: string } | null>(null);
  const confirmed = !needsDeliveryChoice && confirmation?.total === total && confirmation?.delivery === delivery && confirmation?.payment === payment && confirmation?.cartSnapshot === cartSnapshot && count > 0;
  const paymentDescription = payment === 'cash'
    ? needsAddress ? 'Plaćaš gotovinom dostavljaču prilikom isporuke.' : 'Plaćaš gotovinom u lokalu pri preuzimanju.'
    : 'Plaćanje karticom online, nakon pregleda porudžbine.';

  function reviewOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (ready && count && !needsDeliveryChoice) setConfirmation({ total, delivery, payment, cartSnapshot });
  }

  return (
    <div className="checkout-page">
      <header className="top shop-top">
        <Link className="logo" href="/" aria-label="Kod Šmece, početna"><BrandLogo /></Link>
        <Link className="checkout-back" href="/naruci/">← Nazad na meni</Link>
      </header>
      <main className="checkout-main">
        <header className="checkout-heading">
          <span className="poster-sticker">PREGLED / KOD ŠMECE</span>
          <h1>Tvoja <em>porudžbina.</em></h1>
        </header>
        <div className="checkout-layout">
          <section className="checkout-details" aria-labelledby="details-title">
            <h2 id="details-title">Kako preuzimaš?</h2>
            {!ready ? <p role="status">Učitavanje korpe…</p> : count === 0 ? (
              <p>Dodaj nešto iz menija da nastaviš. <Link href="/naruci/">Nazad na meni ↗</Link></p>
            ) : (
              <form className="order-form" autoComplete="off" onSubmit={reviewOrder} onInput={() => setConfirmation(null)}>
                <fieldset aria-describedby={deliveryOnly ? 'mixed-venue-info' : undefined}>
                  <legend>Način preuzimanja</legend>
                  <div className="fulfillment-choices">
                    <label><input type="radio" name="fulfillment" value="pickup" checked={!delivery && !deliveryOnly} disabled={deliveryOnly} onChange={() => setDelivery(false)} /> Lično preuzimanje</label>
                    <label><input type="radio" name="fulfillment" value="delivery" checked={delivery} required onChange={() => setDelivery(true)} /> Dostava</label>
                  </div>
                </fieldset>
                {deliveryOnly && <div className="checkout-location-note" id="mixed-venue-info">
                  <strong>Lično preuzimanje nije dostupno</strong>
                  <p>{mixedVenuesMessage} Dostava je dostupna za celu porudžbinu.</p>
                  {needsDeliveryChoice && <button type="button" className="choose-delivery" onClick={() => { setDelivery(true); setConfirmation(null); }}>Pređi na dostavu <span aria-hidden="true">→</span></button>}
                </div>}
                {!needsAddress && <p data-pickup>{venues[0] === 'crepes' ? 'Preuzimanje u palačinkarnici Kod Šmece.' : 'Karađorđeva 145, Valjevo'}</p>}
                <PrivacyNotice />
                <div className="checkout-fields">
                  <label>Ime i prezime<input name="name" required maxLength={100} /></label>
                  <label>Telefon<input name="phone" type="tel" required maxLength={30} /></label>
                  <label className="delivery-address" hidden={!needsAddress}>Adresa za dostavu u Valjevu<input name="address" maxLength={180} required={needsAddress} disabled={!needsAddress} /></label>
                  <label className="order-note">Napomena <small>(opciono)</small><textarea name="note" rows={3} maxLength={300} /></label>
                </div>
                <fieldset aria-describedby="payment-help">
                  <legend>Način plaćanja</legend>
                  <div className="fulfillment-choices payment-choices">
                    <label><input type="radio" name="payment" value="card" checked={payment === 'card'} onChange={() => setPayment('card')} /> Kartica</label>
                    <label><input type="radio" name="payment" value="cash" checked={payment === 'cash'} onChange={() => setPayment('cash')} /> Gotovina</label>
                  </div>
                </fieldset>
                <div className="payment-note" aria-live="polite">
                  <svg className="payment-symbol" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <rect x="2" y="5" width="20" height="14" rx="3" />
                    {payment === 'cash' ? <><circle cx="12" cy="12" r="3" /><path d="M5 12h1m12 0h1" /></> : <><path d="M2 10h20M6 15h4" /></>}
                  </svg>
                  <div><strong>{payment === 'cash' ? 'Gotovina pri preuzimanju' : 'Plaćanje karticom'}</strong><p id="payment-help">{paymentDescription}</p></div>
                </div>
                <CheckoutTerms />
                <button className="shop-primary" type="submit" disabled={needsDeliveryChoice}>Pregledaj porudžbinu <span aria-hidden="true">↗</span></button>
                {confirmed && <p className="checkout-confirmation" role="status">Pregled porudžbine je spreman · {delivery ? 'dostava' : 'lično preuzimanje'} · {payment === 'cash' ? 'gotovina pri preuzimanju' : 'kartica online'}.</p>}
              </form>
            )}
          </section>
          <CartReceipt delivery={delivery} payment={payment} />
        </div>
      </main>
      <ShopFooter />
    </div>
  );
}
