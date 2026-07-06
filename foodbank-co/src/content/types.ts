export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface NavContent {
  logoLight: string;
  logoDark: string;
  links: NavLink[];
  donateHref: string;
  donateLabel: string;
}

export interface HeroContent {
  headline: string;
  body: string;
  ctaDonateLabel: string;
  ctaGetFoodLabel: string;
  getFoodHref: string;
  shareLabel: string;
  bgImageDesktop: string;
  bgImageMobile: string;
}

export interface MissionContent {
  heading: string;
  paragraphs: string[];
  smallNote: string;
}

export interface AwardsContent {
  items: string[];
}

export interface ImpactStatsContent {
  heading: string;
  body: string;
  stats: { value: string; label: string }[];
  instaLabel: string;
  instaHref: string;
}

export interface PhotoShowcaseContent {
  images: string[];
}

export interface HowItWorksStep {
  index: number;
  title: string;
  body: string;
  callout?: { title: string; items: string[] };
}

export interface HowItWorksContent {
  heading: string;
  note: string;
  steps: HowItWorksStep[];
  ctaRow: { label: string; href: string }[];
}

export interface Testimonial {
  name: string;
  website: { label: string; href: string };
  role: string;
  quote: string;
  photo: string;
  donateLabel: string;
  donateHref: string;
}

export interface SupportersContent {
  heading: string;
  subheading: string;
  testimonials: Testimonial[];
}

export interface RepeatCtaContent {
  body: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface PaymentMethodsContent {
  cards: { heading: string; body: string };
  paypal: { heading: string; href: string; note: string };
}

export interface FooterContent {
  logo: string;
  tagline: string;
  contactLabel: string;
  contactHref: string;
  instagramHref: string;
  facebookHref: string;
}

export interface SiteContent {
  nav: NavContent;
  hero: HeroContent;
  mission: MissionContent;
  awards: AwardsContent;
  impactStats: ImpactStatsContent;
  photoShowcase: PhotoShowcaseContent;
  howItWorks: HowItWorksContent;
  supporters: SupportersContent;
  repeatCta: RepeatCtaContent;
  paymentMethods: PaymentMethodsContent;
  footer: FooterContent;
}
