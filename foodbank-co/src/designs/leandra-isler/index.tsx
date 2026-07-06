import './theme.css';
import { siteContent } from '../../content/content';
import Nav from './sections/Nav';
import Hero from './sections/Hero';
import Mission from './sections/Mission';
import AwardsBanner from './sections/AwardsBanner';
import ImpactStats from './sections/ImpactStats';
import PhotoShowcase from './sections/PhotoShowcase';
import HowItWorks from './sections/HowItWorks';
import Supporters from './sections/Supporters';
import RepeatCta from './sections/RepeatCta';
import PaymentMethods from './sections/PaymentMethods';
import Footer from './sections/Footer';

export default function LeandraIslerDesignPage() {
  return (
    <div className="leandraIslerRoot">
      <Nav content={siteContent.nav} />
      <Hero content={siteContent.hero} />
      <Mission content={siteContent.mission} />
      <AwardsBanner content={siteContent.awards} />
      <ImpactStats content={siteContent.impactStats} />
      <PhotoShowcase content={siteContent.photoShowcase} />
      <HowItWorks content={siteContent.howItWorks} />
      <Supporters content={siteContent.supporters} />
      <RepeatCta content={siteContent.repeatCta} />
      <PaymentMethods content={siteContent.paymentMethods} />
      <Footer content={siteContent.footer} />
    </div>
  );
}
