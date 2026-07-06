import logoWhite from '../assets/images/logo/logo-white.svg';
import logoBlack from '../assets/images/logo/logo-black.svg';
import heroDesktop from '../assets/images/hero/hero-desktop.jpg';
import heroMobile from '../assets/images/hero/hero-mobile.jpg';
import showcase1 from '../assets/images/showcase/1.jpg';
import showcase2 from '../assets/images/showcase/2.jpg';
import showcase3 from '../assets/images/showcase/3.jpg';
import showcase4 from '../assets/images/showcase/4.jpg';
import showcase5 from '../assets/images/showcase/5.jpg';
import showcase6 from '../assets/images/showcase/6.jpg';
import showcase7 from '../assets/images/showcase/7.jpg';
import showcase8 from '../assets/images/showcase/8.jpg';
import showcase9 from '../assets/images/showcase/9.jpg';
import showcase10 from '../assets/images/showcase/10.jpg';
import showcase11 from '../assets/images/showcase/11.jpg';
import showcase12 from '../assets/images/showcase/12.jpg';
import maxPhoto from '../assets/images/people/max-bratsun.jpg';
import gerdaPhoto from '../assets/images/people/gerda-mi.jpg';
import jilPhoto from '../assets/images/people/jil.jpg';

import type { SiteContent } from './types';

export const siteContent: SiteContent = {
  nav: {
    logoLight: logoWhite,
    logoDark: logoBlack,
    links: [
      { label: 'Get food', href: 'https://bali.foodbank.co/', external: true },
      { label: 'Kenya →', href: 'http://kenya.foodbank.co/', external: true },
      { label: 'Contact', href: 'mailto:namaste@foodbank.co' },
    ],
    donateHref: '#donate',
    donateLabel: 'Donate',
  },

  hero: {
    headline: 'Bali needs you',
    body: "US$25 feed a family of four for up to two weeks here in Bali. We turn your money into food for the poorest with zero commission. Share some love! ♥︎",
    ctaDonateLabel: 'Donate',
    ctaGetFoodLabel: 'Get food',
    getFoodHref: 'https://bali.foodbank.co/',
    shareLabel: 'Share on socials',
    bgImageDesktop: heroDesktop,
    bgImageMobile: heroMobile,
  },

  mission: {
    heading: "We're the best bank in the world",
    paragraphs: [
      'We deliver rice, food provisions, water filters, medical insurances, and other urgent necessities to Balinese families, elders, differently abled individuals and orphans affected by food insecurity here in Bali.',
      "We have partnered with other initiatives and charity organizations run by locals and foreigners to coordinate our efforts and amplify each other. We don't get paid, all we do is deliver the goodness to the doors of people in need, with your help.",
    ],
    smallNote: "It's time to give back",
  },

  awards: {
    items: [
      '"Best National Food Poverty Initiative 2023 - Indonesia" by APAC Insider / South East Asia Business Awards 2023.',
      '"Best Hunger Alleviation Initiative 2022 ― Indonesia" by LuxLife Magazine.',
    ],
  },

  impactStats: {
    heading: '16 tons of love in 2024 and 6200+ families since 2020',
    body: 'Make it count. We delivered 10500kg of rice in 2023, and 15970kg in 2024 to poor families, elders, orphans and differently abled individuals in the East and North Bali with the help of our friends Anggie / Rice for Bali and Better Giving. Thank you! We wouldn\'t do without you.',
    stats: [
      { value: '10500kg', label: 'of rice delivered in 2023' },
      { value: '15970kg', label: 'of rice delivered in 2024' },
    ],
    instaLabel: 'Follow our progress on Insta →',
    instaHref: 'https://www.instagram.com/foodbankco/',
  },

  photoShowcase: {
    images: [
      showcase1,
      showcase2,
      showcase3,
      showcase4,
      showcase5,
      showcase6,
      showcase7,
      showcase8,
      showcase9,
      showcase10,
      showcase11,
      showcase12,
    ],
  },

  howItWorks: {
    heading: 'How FoodBank donations work:',
    note: 'Zero management fees. All your donations are converted into food.',
    steps: [
      {
        index: 1,
        title: 'Share your donation in form of money or non-perishable food',
        body: 'Please note, Foodbank accepts Visa, MasterCard, Apple Pay, GooglePay, PayPal, handful of Cryptos and food donations.',
        callout: {
          title: 'Typical food package (might vary slightly)',
          items: [
            '10kg of rice',
            '30 eggs',
            '2l of cooking oil',
            '10 pieces of tempe',
            'Fresh vegetables',
            'Cookies for kids',
            'Soap and sanitary goods',
          ],
        },
      },
      {
        index: 2,
        title: 'We stock up at the local market and order rice directly from farmers',
        body: 'We are real professionals in scouting lowest prices and smoothing local logistics, thanks to our Balinese volunteers and supporters. Rice is like gold in Bali, it can be exchanged to petrol, food, milk for babies, water, or medicine.',
      },
      {
        index: 3,
        title: 'We pick the families in utmost need and deliver rice straight to their doors',
        body: 'We prioritize elders, differently abled, and incomplete families. We do extensive social profiling and data verification making sure your help is well targeted and applied proportionally on fair bases.',
      },
    ],
    ctaRow: [
      { label: 'Donate money', href: '#donate' },
      { label: 'Donate food', href: '#donate' },
      { label: 'Share on socials', href: '#' },
    ],
  },

  supporters: {
    heading: "Who's on board?",
    subheading: 'Get to know who supports Bali FoodBank financially and emotionally.',
    testimonials: [
      {
        name: 'Gerda Mi',
        website: { label: 'makarawear.com', href: 'https://makarawear.com' },
        role: 'Founder of Makara Wear',
        quote:
          "I live in Bali for many years, and frankly it's devastating to see the consequences of C19 at my home. I used to fight plastic, now I'm on a mission to fight hunger too. I started Makara Wear here in Bali. It's a swimsuit and apparel brand geared towards independent and adventurous women. And now I feel I have to support Balinese people who supported my success in business and life. Join me!",
        photo: gerdaPhoto,
        donateLabel: 'Donate now',
        donateHref: '#donate',
      },
      {
        name: 'Max Hanuman',
        website: { label: 'foodbank.co', href: 'https://foodbank.co' },
        role: 'Founder of FoodBank.co',
        quote:
          "I discovered Bali in 2019 and fell in love with the island at the first sight. I've been all around the world but I never felt so much at home as here. If you're reading this, might be you have the same feeling. I believe we have no right to let people starve if we have more than we need for ourselves. I pledge US$6000 to FoodBank, and I ask you to join me in my fight against hunger.",
        photo: maxPhoto,
        donateLabel: 'Donate now',
        donateHref: '#donate',
      },
      {
        name: 'Jil Wong',
        website: { label: 'savonstella.com', href: 'https://savonstella.com' },
        role: 'Founder of Savon Stella',
        quote:
          'I am grateful to call Bali my second home and thankful for how much the Island has changed my life. Now with the world in disarray, I want to help make a small change in the lives of the local people of Bali who have been struggling with the effects of C19. I pledge $5 of each sale towards the FoodBank, and ask of you to join me in my fight against hunger.',
        photo: jilPhoto,
        donateLabel: 'Donate now',
        donateHref: '#donate',
      },
    ],
  },

  repeatCta: {
    body: 'US$25 feed a family of four for up to two weeks. We fed 6231 families, and we have many more to feed. We have zero commisions, forever.',
    ctaLabel: 'Donate now',
    ctaHref: '#donate',
  },

  paymentMethods: {
    cards: {
      heading: 'Credit Cards & Crypto',
      body: 'Monthly subscriptions and one-off donations are powered by Better.giving, our long term partner. Your donation is securely processed and tax deductible. Receive an immediate tax receipt.',
    },
    paypal: {
      heading: 'PayPal',
      href: 'https://www.paypal.com/cgi-bin/webscr?cmd=_donations&business=bratsun@gmail.com&item_name=FoodBank.co&item_number=Donation%20for%20Balinese%20families&no_shipping=1&no_note=1&tax=0&currency_code=USD&lc=US&bn=PP_DonationsBF',
      note: '* Monthly subscription available',
    },
  },

  footer: {
    logo: logoWhite,
    tagline: 'Love everyone. Feed everyone.',
    contactLabel: 'Contact us',
    contactHref: 'mailto:namaste@foodbank.co',
    instagramHref: 'https://www.instagram.com/foodbankco/',
    facebookHref: 'https://www.facebook.com/FoodBank.co/',
  },
};
