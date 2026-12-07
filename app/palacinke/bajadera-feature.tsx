'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { assetPath } from '../asset-path';
import { cardFlipMotion } from './card-flip-motion';
import styles from './sweet-world.module.css';

export default function BajaderaFeature() {
  const storyRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const faceRef = useRef(false);
  const [coffeeSide, setCoffeeSide] = useState(false);

  const paint = useCallback((progress: number) => {
    const story = storyRef.current;
    if (!story) return;
    const pose = cardFlipMotion(progress);
    story.style.setProperty('--card-turn', `${pose.angle.toFixed(3)}deg`);
    story.style.setProperty('--card-tilt', `${pose.tilt.toFixed(3)}deg`);
    if (faceRef.current !== pose.coffee) {
      faceRef.current = pose.coffee;
      setCoffeeSide(pose.coffee);
    }
  }, []);

  useEffect(() => {
    const story = storyRef.current;
    const stage = stageRef.current;
    if (!story || !stage) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const shortScreen = matchMedia('(max-height: 600px)');
    let frame = 0;
    let nearby = true;
    function update() {
      frame = 0;
      if (!story || !stage) return;
      if (motion.matches || shortScreen.matches) {
        paint(faceRef.current ? 1 : 0);
        return;
      }
      const travel = story.offsetHeight - stage.offsetHeight;
      paint(-story.getBoundingClientRect().top / Math.max(1, travel));
    }
    function schedule() { if (nearby && !frame) frame = requestAnimationFrame(update); }
    const observer = new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting;
      if (nearby) schedule();
    }, { rootMargin: '100% 0px' });
    observer.observe(story);
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    motion.addEventListener('change', update);
    shortScreen.addEventListener('change', update);
    update();
    return () => {
      observer.disconnect();
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
      motion.removeEventListener('change', update);
      shortScreen.removeEventListener('change', update);
      cancelAnimationFrame(frame);
    };
  }, [paint]);

  function turnCard() {
    const story = storyRef.current;
    const stage = stageRef.current;
    if (!story || !stage) return;
    if (matchMedia('(prefers-reduced-motion: reduce), (max-height: 600px)').matches) {
      paint(faceRef.current ? 0 : 1);
      return;
    }
    const travel = story.offsetHeight - stage.offsetHeight;
    const start = scrollY + story.getBoundingClientRect().top;
    scrollTo({ top: start + travel * (faceRef.current ? .08 : .92), behavior: 'smooth' });
  }

  return <section className={styles.bajadera} id="bajadera" ref={storyRef} data-card-face={coffeeSide ? 'coffee' : 'bajadera'} aria-labelledby="bajadera-title">
    <div className={styles.bajaderaStage} ref={stageRef}>
      <div className={styles.bajaderaCopy}>
        <p className={styles.eyebrow}>IZ ŠMECINOG SLATKOG SVETA</p>
        <h2 id="bajadera-title">{coffeeSide ? 'Kafa.' : 'Bajadera.'}<br /><em>{coffeeSide ? 'Baš tvoja.' : 'Za pamćenje.'}</em></h2>
        <p>{coffeeSide ? <>Omiljeni ukus kafe.<br />Uz još jedan slatki zalogaj.</> : <>Neke palačinke zaslužuju<br />posebno mesto.</>}</p>
        <a className={styles.lightButton} href="#ponuda">Pronađi svoj izbor <span aria-hidden="true">↗</span></a>
        <button className={styles.bajaderaFlipButton} type="button" onClick={turnCard} aria-pressed={coffeeSide} aria-controls="bajadera-card">
          <span>{coffeeSide ? 'Vrati Bajaderu' : 'Otkrij kafu'}</span><span aria-hidden="true">↻</span>
        </button>
        <span className={styles.bajaderaStamp} aria-hidden="true">{coffeeSide ? <>Još samo<br />jedan gutljaj.</> : <>Još samo<br />jedan griz.</>}</span>
      </div>
      <div className={styles.bajaderaVisual}>
        <span className={styles.bajaderaNote} aria-hidden="true">{coffeeSide ? <>Kafa po<br />tvom ukusu.</> : <>Slatki<br />specijal.</>}</span>
        <div className={styles.bajaderaTurn} id="bajadera-card" role="img" aria-label={coffeeSide ? 'Pistachio Dream Latte sa pistać prelivom i šlagom' : 'Šmecin poster Bajadera palačinke sa prelivom i lešnicima'}>
          <figure className={`${styles.bajaderaPhoto} ${styles.bajaderaFront}`} aria-hidden="true">
            <img src={assetPath('/assets/bajadera-poster.webp')} alt="" width="900" height="1600" loading="lazy" />
          </figure>
          <figure className={`${styles.bajaderaPhoto} ${styles.bajaderaBack}`} aria-hidden="true">
            <img src={assetPath('/assets/pistachio-latte-card.webp')} alt="" width="941" height="1672" loading="lazy" />
            <figcaption className={styles.coffeeCardCopy}>
              <span>KAFE SA UKUSIMA</span>
              <h3>Pistachio<br /><em>Dream Latte.</em></h3>
              <p>Topla ili ledena.</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  </section>;
}
