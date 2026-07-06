import type { CSSProperties } from 'react';
import type { HeroContent } from '../../../content/types';
import styles from './Hero.module.css';

export default function Hero({ content }: { content: HeroContent }) {
  const heroStyle = {
    '--hero-bg-desktop': `url(${content.bgImageDesktop})`,
    '--hero-bg-mobile': `url(${content.bgImageMobile})`,
  } as CSSProperties;

  return (
    <header className={styles.hero} style={heroStyle}>
      <div className={styles.scrim} />
      <div className={styles.content}>
        <h1 className={styles.headline}>
          {content.headline}
          <span className={styles.emberDot}>.</span>
        </h1>
        <p className={styles.body}>{content.body}</p>
        <div className={styles.ctaRow}>
          <a className={styles.filledButton} href="#donate">
            {content.ctaDonateLabel}
          </a>
          <a
            className={styles.ghostButton}
            href={content.getFoodHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            {content.ctaGetFoodLabel}
          </a>
        </div>
        <a className={styles.shareLink} href="#">
          {content.shareLabel}
        </a>
      </div>
    </header>
  );
}
