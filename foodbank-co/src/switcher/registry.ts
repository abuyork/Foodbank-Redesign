import type { ComponentType } from 'react';
import HomeDesignPage from '../designs/home';
import LeandraIslerDesignPage from '../designs/leandra-isler';
import OevraDesignPage from '../designs/oevra';
import TheLeapDesignPage from '../designs/the-leap';
import WorthAgencyDesignPage from '../designs/worth-agency';

// Each design folder under src/designs/<slug>/ implements the same 11 shared
// sections (Nav, Hero, Mission, AwardsBanner, ImpactStats, PhotoShowcase,
// HowItWorks, Supporters, RepeatCta, PaymentMethods, Footer) against the same
// shared content (src/content/content.ts) — only layout/CSS/markup differ per
// that design's spec in /Designs/*.md. Add one entry here per new design.
export interface DesignEntry {
  key: string;
  label: string;
  Component: ComponentType;
}

export const designRegistry: DesignEntry[] = [
  { key: 'home', label: 'Home — Editorial Atelier', Component: HomeDesignPage },
  { key: 'leandra-isler', label: 'Leandra-Isler — Pressed Vellum', Component: LeandraIslerDesignPage },
  { key: 'oevra', label: 'Oevra — Sage Greenhouse', Component: OevraDesignPage },
  { key: 'the-leap', label: 'The Leap — Creator Cream', Component: TheLeapDesignPage },
  { key: 'worth-agency', label: 'Worth Agency — Blush Gallery', Component: WorthAgencyDesignPage },
];

export const defaultDesignKey = designRegistry[0].key;
