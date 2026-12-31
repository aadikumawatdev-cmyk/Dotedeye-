import { createElement as h } from 'react'
import dotedeyeLogo from '../assets/dotedeye-logo.png'
import './Footer.css'

const COMPANY_LINKS = [
  { label: 'About Us', href: '#about' },
  { label: 'Our Team', href: '#team' },
  { label: 'Contact Us', href: '#contact' },
]

const CONTACT_INFO = {
  addressLine1: 'DotedEye Web Technology, Office No. 450, Sunny Mart, New Aatish Market, Mansarovar, Jaipur, Rajasthan 302020',
  // addressLine2: '',
  email: 'info@dotedeye.com',
}

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/dotedeyewebtechnology/',
    icon: () =>
      h(
        'svg',
        {
          width: 15,
          height: 15,
          viewBox: '0 0 24 24',
          fill: 'currentColor',
          'aria-hidden': 'true',
        },
        h('path', {
          d: 'M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z',
        }),
      ),
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@dotedeye',
    icon: () =>
      h(
        'svg',
        {
          width: 16,
          height: 16,
          viewBox: '0 0 24 24',
          fill: 'currentColor',
          'aria-hidden': 'true',
        },
        h('path', {
          d: 'M21.58 7.19a2.51 2.51 0 0 0-1.77-1.78C18.25 5 12 5 12 5s-6.25 0-7.81.41A2.51 2.51 0 0 0 2.42 7.2 26.2 26.2 0 0 0 2 12a26.2 26.2 0 0 0 .42 4.81 2.51 2.51 0 0 0 1.77 1.78C5.75 19 12 19 12 19s6.25 0 7.81-.41a2.51 2.51 0 0 0 1.77-1.78A26.2 26.2 0 0 0 22 12a26.2 26.2 0 0 0-.42-4.81zM10 15V9l5.2 3-5.2 3z',
        }),
      ),
  },
  {
    name: 'WhatsApp',
    href: 'https://api.whatsapp.com/send/?phone=%2B919549865124&text&type=phone_number&app_absent=0',
    icon: () =>
      h(
        'svg',
        {
          width: 15,
          height: 15,
          viewBox: '0 0 24 24',
          fill: 'currentColor',
          'aria-hidden': 'true',
        },
        h('path', {
          d: 'M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.31 20.62C8.76 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.16 12.04 20.16C10.56 20.16 9.11 19.76 7.85 19L7.55 18.82L4.43 19.64L5.26 16.6L5.06 16.29C4.24 14.98 3.8 13.46 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67ZM8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7.01 8.49 7.01 9.7C7.01 10.91 7.89 12.08 8.01 12.24C8.14 12.4 9.73 14.87 12.17 15.92C14.21 16.8 14.63 16.62 15.07 16.58C15.51 16.54 16.49 16 16.69 15.43C16.89 14.87 16.89 14.38 16.83 14.28C16.77 14.18 16.6 14.12 16.35 14C16.1 13.87 14.89 13.28 14.66 13.2C14.43 13.11 14.27 13.07 14.11 13.32C13.94 13.57 13.47 14.12 13.33 14.28C13.19 14.45 13.04 14.47 12.79 14.34C12.54 14.22 11.74 13.95 10.79 13.11C10.05 12.45 9.55 11.63 9.41 11.38C9.27 11.13 9.4 11 9.52 10.88C9.63 10.77 9.77 10.59 9.89 10.44C10.01 10.3 10.06 10.19 10.14 10.03C10.22 9.86 10.18 9.72 10.12 9.6C10.06 9.47 9.56 8.26 9.36 7.77C9.16 7.29 8.95 7.35 8.8 7.34C8.66 7.33 8.53 7.33 8.53 7.33Z',
        }),
      ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/dotedeyewebtechnology/',
    icon: () =>
      h(
        'svg',
        {
          width: 15,
          height: 15,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 2,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        h('rect', { x: 3, y: 3, width: 18, height: 18, rx: 5, ry: 5 }),
        h('path', { d: 'M16 11.37a4 4 0 1 1-7.75 1.26 4 4 0 0 1 7.75-1.26z' }),
        h('line', { x1: 17.5, y1: 6.5, x2: 17.51, y2: 6.5 }),
      ),
  },
]

function ArrowRightIcon() {
  return h(
    'svg',
    {
      className: 'dotedeye-footer__arrow',
      width: 16,
      height: 16,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.75,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    },
    h('path', { d: 'M5 12h14' }),
    h('path', { d: 'M13 6l6 6-6 6' }),
  )
}

function ArrowUpIcon() {
  return h(
    'svg',
    {
      width: 18,
      height: 18,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.8,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    },
    h('path', { d: 'M12 19V5' }),
    h('path', { d: 'M6 11l6-6 6 6' }),
  )
}

function FooterBackgroundWaves() {
  return h(
    'svg',
    {
      className: 'dotedeye-footer__waves',
      viewBox: '0 0 1440 460',
      preserveAspectRatio: 'xMidYMid slice',
      'aria-hidden': 'true',
    },
    h(
      'defs',
      null,
      h(
        'linearGradient',
        { id: 'de-ribbon-1', x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
        h('stop', { offset: '0%', stopColor: '#ffffff', stopOpacity: 0 }),
        h('stop', { offset: '42%', stopColor: '#d9d9d9', stopOpacity: 0.14 }),
        h('stop', { offset: '70%', stopColor: '#9c9c9c', stopOpacity: 0.08 }),
        h('stop', { offset: '100%', stopColor: '#000000', stopOpacity: 0 }),
      ),
      h(
        'linearGradient',
        { id: 'de-ribbon-2', x1: '10%', y1: '0%', x2: '90%', y2: '100%' },
        h('stop', { offset: '0%', stopColor: '#ffffff', stopOpacity: 0 }),
        h('stop', { offset: '50%', stopColor: '#ffffff', stopOpacity: 0.09 }),
        h('stop', { offset: '100%', stopColor: '#000000', stopOpacity: 0 }),
      ),
      h(
        'linearGradient',
        { id: 'de-ribbon-3', x1: '0%', y1: '30%', x2: '100%', y2: '80%' },
        h('stop', { offset: '0%', stopColor: '#ffffff', stopOpacity: 0 }),
        h('stop', { offset: '45%', stopColor: '#e5e5e5', stopOpacity: 0.07 }),
        h('stop', { offset: '100%', stopColor: '#000000', stopOpacity: 0 }),
      ),
      h(
        'filter',
        { id: 'de-soft-blur', x: '-10%', y: '-10%', width: '120%', height: '120%' },
        h('feGaussianBlur', { stdDeviation: 7 }),
      ),
    ),
    h(
      'g',
      { filter: 'url(#de-soft-blur)' },
      h('path', {
        d: 'M-60,30 C160,-40 330,110 470,220 C610,330 760,440 990,480',
        fill: 'none',
        stroke: 'url(#de-ribbon-3)',
        strokeWidth: 42,
      }),
      h('path', {
        d: 'M430,-40 C490,90 540,210 640,330 C710,415 800,455 920,490',
        fill: 'none',
        stroke: 'url(#de-ribbon-1)',
        strokeWidth: 34,
      }),
      h('path', {
        d: 'M495,-50 C540,85 595,215 695,330 C765,410 855,455 975,495',
        fill: 'none',
        stroke: 'url(#de-ribbon-2)',
        strokeWidth: 16,
      }),
      h('path', {
        d: 'M555,-50 C600,90 660,220 770,335 C840,410 925,455 1045,495',
        fill: 'none',
        stroke: 'url(#de-ribbon-1)',
        strokeWidth: 26,
      }),
      h('path', {
        d: 'M625,-40 C670,95 735,235 865,345 C935,405 1020,455 1130,495',
        fill: 'none',
        stroke: 'url(#de-ribbon-2)',
        strokeWidth: 10,
      }),
      h('path', {
        d: 'M715,-35 C765,115 820,235 940,350 C1020,425 1105,460 1205,495',
        fill: 'none',
        stroke: 'url(#de-ribbon-3)',
        strokeWidth: 40,
      }),
      h('path', {
        d: 'M85,15 C270,50 385,165 495,280 C590,380 695,450 840,490',
        fill: 'none',
        stroke: 'url(#de-ribbon-2)',
        strokeWidth: 18,
      }),
    ),
  )
}

function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return h(
    'footer',
    { className: 'dotedeye-footer' },
    h(FooterBackgroundWaves, null),
    h('div', { className: 'dotedeye-footer__sphere', 'aria-hidden': 'true' }),

    h(
      'div',
      { className: 'dotedeye-footer__container' },
      h(
        'div',
        { className: 'dotedeye-footer__grid' },

        /* Brand Column */
        h(
          'div',
          { className: 'dotedeye-footer__brand' },
          h(
            'a',
            {
              href: '#home',
              className: 'dotedeye-footer__logo-link',
              'aria-label': 'Dotedeye Web Technology Pvt Ltd Home',
            },
            h('img', {
              src: dotedeyeLogo,
              alt: 'Dotedeye Web Technology Pvt Ltd',
              width: 312,
              height: 86,
              loading: 'lazy',
              decoding: 'async',
              className: 'dotedeye-footer__logo',
            }),
          ),
          h(
            'p',
            { className: 'dotedeye-footer__tagline' },
            'Helping Marketing Sales and Growing Business',
          ),
          h(
            'div',
            { className: 'dotedeye-footer__socials' },
            SOCIAL_LINKS.map((social) =>
              h(
                'a',
                {
                  key: social.name,
                  href: social.href,
                  className: 'dotedeye-footer__social-btn',
                  'aria-label': social.name,
                  'data-tooltip': social.name,
                  target: '_blank',
                  rel: 'noreferrer',
                },
                social.icon(),
              ),
            ),
          ),
        ),

        /* Company Column */
        h(
          'nav',
          { className: 'dotedeye-footer__column', 'aria-label': 'Company links' },
          h('h2', { className: 'dotedeye-footer__heading' }, 'Company'),
          h(
            'ul',
            { className: 'dotedeye-footer__links' },
            COMPANY_LINKS.map((link) =>
              h(
                'li',
                { key: link.label, className: 'dotedeye-footer__link-item' },
                h(
                  'a',
                  { href: link.href, className: 'dotedeye-footer__link' },
                  h('span', null, link.label),
                  h(ArrowRightIcon, null),
                ),
              ),
            ),
          ),
        ),

        /* Contact Us Column */
        h(
          'div',
          { className: 'dotedeye-footer__column' },
          h('h2', { className: 'dotedeye-footer__heading' }, 'Contact Us'),
          h(
            'address',
            { className: 'dotedeye-footer__address' },
            h(
              'div',
              { className: 'dotedeye-footer__contact-group' },
              h('p', { className: 'dotedeye-footer__contact-label' }, 'Our Address'),
              h(
                'p',
                { className: 'dotedeye-footer__contact-value' },
                CONTACT_INFO.addressLine1,
                h('br', null),
                CONTACT_INFO.addressLine2,
              ),
            ),
            h(
              'div',
              { className: 'dotedeye-footer__contact-group' },
              h('p', { className: 'dotedeye-footer__contact-label' }, 'Send E-Mail'),
              h(
                'a',
                {
                  href: `mailto:${CONTACT_INFO.email}`,
                  className: 'dotedeye-footer__contact-email',
                },
                CONTACT_INFO.email,
              ),
            ),
          ),
        ),
      ),

      /* Bottom Divider & Copyright */
      h(
        'div',
        { className: 'dotedeye-footer__bottom' },
        h(
          'p',
          { className: 'dotedeye-footer__copyright' },
          '\u00A9 Dotedeye 2026 . All rights reserved by Dotedeye Web Technology Pvt Ltd',
        ),
      ),
    ),

    /* Scroll to Top Button */
    h(
      'button',
      {
        type: 'button',
        className: 'dotedeye-footer__scroll-top',
        onClick: handleScrollToTop,
        'aria-label': 'Scroll to top',
      },
      h(ArrowUpIcon, null),
    ),
  )
}

export default Footer
