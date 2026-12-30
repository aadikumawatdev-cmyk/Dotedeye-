import { createElement as h, useState } from 'react'
import ribbedBallImg from '../assets/services-ribbed-ball.png'
import servicesPillImg from '../assets/services-pill.jpg'
import serviceSeoImg from '../assets/service-1-seo.jpg'
import serviceStrategyImg from '../assets/service-2-strategy.jpg'
import serviceWebDevImg from '../assets/service-3-webdev.jpg'
import serviceDesignImg from '../assets/service-4-design.jpg'
import './ServicesSection.css'

const SERVICES = [
  {
    id: 'seo-visibility',
    title: 'SEO & Search Visibility',
    alt: 'Dotedeye SEO specialists planning organic search visibility campaigns',
    image: serviceSeoImg,
    icon: ShieldCheckBadgeIcon,
  },
  {
    id: 'growth-consulting',
    title: 'Growth Strategy & Consulting',
    alt: 'Digital strategists collaborating on a website growth roadmap',
    image: serviceStrategyImg,
    icon: PlanNotepadBadgeIcon,
  },
  {
    id: 'web-development',
    title: 'Custom Web Development',
    alt: 'Developers and designers building responsive SEO-friendly websites',
    image: serviceWebDevImg,
    icon: LayeredUiBadgeIcon,
  },
  {
    id: 'brand-ui-design',
    title: 'Brand & UI/UX Design',
    alt: 'Creative designers crafting conversion-focused user interfaces',
    image: serviceDesignImg,
    icon: MegaphoneBadgeIcon,
  },
]

function SparkAsteriskIcon() {
  return h(
    'svg',
    {
      className: 'services-section__eyebrow-icon',
      width: 15,
      height: 15,
      viewBox: '0 0 24 24',
      fill: 'currentColor',
      'aria-hidden': 'true',
    },
    h('rect', { x: 9.6, y: 1.5, width: 4.8, height: 21, rx: 0.6 }),
    h('rect', {
      x: 9.6,
      y: 1.5,
      width: 4.8,
      height: 21,
      rx: 0.6,
      transform: 'rotate(60 12 12)',
    }),
    h('rect', {
      x: 9.6,
      y: 1.5,
      width: 4.8,
      height: 21,
      rx: 0.6,
      transform: 'rotate(120 12 12)',
    }),
  )
}

function DotsClusterIcon() {
  return h(
    'svg',
    {
      width: 13,
      height: 13,
      viewBox: '0 0 16 16',
      fill: 'currentColor',
      'aria-hidden': 'true',
    },
    h('circle', { cx: 6, cy: 4.5, r: 1.4 }),
    h('circle', { cx: 10.8, cy: 8, r: 1.4 }),
    h('circle', { cx: 6, cy: 11.5, r: 1.4 }),
  )
}

function WireframePolyhedron() {
  return h(
    'svg',
    {
      className: 'services-section__wireframe',
      viewBox: '0 0 220 180',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1,
      'aria-hidden': 'true',
    },
    h('polygon', { points: '85,-10 175,8 228,74 196,158 106,166 42,102 52,22' }),
    h('line', { x1: 85, y1: -10, x2: 126, y2: 74 }),
    h('line', { x1: 175, y1: 8, x2: 126, y2: 74 }),
    h('line', { x1: 228, y1: 74, x2: 126, y2: 74 }),
    h('line', { x1: 196, y1: 158, x2: 126, y2: 74 }),
    h('line', { x1: 106, y1: 166, x2: 126, y2: 74 }),
    h('line', { x1: 42, y1: 102, x2: 126, y2: 74 }),
    h('line', { x1: 52, y1: 22, x2: 126, y2: 74 }),
    h('line', { x1: 52, y1: 22, x2: 175, y2: 8 }),
    h('line', { x1: 42, y1: 102, x2: 196, y2: 158 }),
  )
}

function ShieldCheckBadgeIcon() {
  return h(
    'svg',
    { width: 34, height: 34, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true' },
    h('path', {
      d: 'M12 2.5L4.5 5.6v5.7c0 4.8 3.2 9.1 7.5 10.2 4.3-1.1 7.5-5.4 7.5-10.2V5.6L12 2.5z',
      fill: '#48b874',
    }),
    h('path', {
      d: 'M12 4.4l-5.7 2.4v4.5c0 3.7 2.4 7.1 5.7 8.1 3.3-1 5.7-4.4 5.7-8.1V6.8L12 4.4z',
      fill: '#fcdb67',
      opacity: 0.9,
    }),
    h('path', {
      d: 'M9 12l2 2 4.2-4.2',
      stroke: '#163822',
      strokeWidth: 2,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
    }),
  )
}

function PlanNotepadBadgeIcon() {
  return h(
    'svg',
    { width: 34, height: 34, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true' },
    h('rect', { x: 4, y: 5, width: 16, height: 15.5, rx: 2.5, fill: '#f4f4f6' }),
    h('path', {
      d: 'M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5V9.5H4V7.5z',
      fill: '#fcdb67',
    }),
    h('rect', { x: 7.5, y: 2.8, width: 2, height: 4, rx: 1, fill: '#f59e0b' }),
    h('rect', { x: 14.5, y: 2.8, width: 2, height: 4, rx: 1, fill: '#f59e0b' }),
    h('path', {
      d: 'M7.5 13h9M7.5 16.5h6',
      stroke: '#64748b',
      strokeWidth: 1.6,
      strokeLinecap: 'round',
    }),
  )
}

function LayeredUiBadgeIcon() {
  return h(
    'svg',
    { width: 34, height: 34, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true' },
    h('rect', { x: 4, y: 4, width: 9, height: 16, rx: 2, fill: '#7c5cfc' }),
    h('rect', { x: 14.5, y: 4, width: 5.5, height: 7.5, rx: 1.8, fill: '#38bdf8' }),
    h('rect', { x: 14.5, y: 13, width: 5.5, height: 7, rx: 1.8, fill: '#fcdb67' }),
  )
}

function MegaphoneBadgeIcon() {
  return h(
    'svg',
    { width: 34, height: 34, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true' },
    h('path', {
      d: 'M4 10.5h3.5l8.5-4.5v12l-8.5-4.5H4a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1z',
      fill: '#f4f4f6',
    }),
    h('path', { d: 'M16 6l2.5-1v14L16 18V6z', fill: '#f97316' }),
    h('path', {
      d: 'M6.5 13.5l1.4 4.8a1.2 1.2 0 0 0 2.3-.7l-.9-3.6',
      fill: '#fb923c',
    }),
    h('path', {
      d: 'M19.8 9.2l1.6-1M20.2 12h1.8M19.8 14.8l1.6 1',
      stroke: '#fcdb67',
      strokeWidth: 1.6,
      strokeLinecap: 'round',
    }),
  )
}

function ServicesSection({
  eyebrow = 'Our Services',
  ctaLabel = 'Explore Services',
  ctaHref = '#contact',
}) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [dragStartX, setDragStartX] = useState(null)

  // Unique SEO cards followed by aria-hidden trailing clones so all 4 columns stay filled when sliding
  const carouselSlides = [
    ...SERVICES.map((service, idx) => ({ service, idx, isClone: false })),
    ...SERVICES.slice(0, 3).map((service, idx) => ({
      service,
      idx,
      isClone: true,
    })),
  ]

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % SERVICES.length)
  }

  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + SERVICES.length) % SERVICES.length)
  }

  const handlePointerDown = (event) => {
    setDragStartX(event.clientX)
  }

  const handlePointerUp = (event) => {
    if (dragStartX === null) return
    const deltaX = event.clientX - dragStartX
    setDragStartX(null)
    if (deltaX < -45) goToNext()
    else if (deltaX > 45) goToPrev()
  }

  const handlePointerCancel = () => {
    setDragStartX(null)
  }

  return h(
    'section',
    {
      id: 'services',
      className: 'services-section',
      'aria-labelledby': 'services-heading',
    },

    /* Rotating 3D ribbed sphere PNG straddling viewport left edge & panel corner */
    h('img', {
      src: ribbedBallImg,
      alt: '',
      'aria-hidden': 'true',
      width: 333,
      height: 320,
      loading: 'lazy',
      decoding: 'async',
      className: 'services-section__sphere',
    }),

    h(
      'div',
      { className: 'services-section__panel' },

      /* Subtle geometric wireframe polyhedron top-right */
      h(WireframePolyhedron, null),

      h(
        'div',
        { className: 'services-section__inner' },

        /* Header Row */
        h(
          'header',
          { className: 'services-section__header' },
          h(
            'div',
            null,
            h(
              'p',
              { className: 'services-section__eyebrow' },
              h(SparkAsteriskIcon, null),
              h('span', null, eyebrow),
            ),
            h(
              'h2',
              { id: 'services-heading', className: 'services-section__title' },
              'Digital Solutions That',
              h('br', null),
              h(
                'span',
                { className: 'services-section__title-row' },
                h('span', null, 'Scale'),
                h('img', {
                  src: servicesPillImg,
                  alt: '',
                  'aria-hidden': 'true',
                  width: 136,
                  height: 44,
                  loading: 'lazy',
                  decoding: 'async',
                  className: 'services-section__title-pill',
                }),
                h('span', null, 'Your Business'),
              ),
            ),
          ),

          h(
            'div',
            { className: 'services-section__header-right' },
            h(
              'p',
              { className: 'services-section__subtitle' },
              'Search-ready websites, technical SEO, and data-driven marketing crafted for lasting organic growth.',
            ),
            h(
              'a',
              { href: ctaHref, className: 'services-section__cta' },
              h('span', null, ctaLabel),
              h(
                'span',
                {
                  className: 'services-section__cta-dot-circle',
                  'aria-hidden': 'true',
                },
                h(DotsClusterIcon, null),
              ),
            ),
          ),
        ),

        /* Smooth Sliding Services Swiper */
        h(
          'div',
          {
            className: 'services-section__grid',
            style: { '--svc-active': activeIndex },
            onPointerDown: handlePointerDown,
            onPointerUp: handlePointerUp,
            onPointerCancel: handlePointerCancel,
          },
          h(
            'div',
            { className: 'services-section__track' },
            carouselSlides.map(({ service, idx, isClone }) =>
              h(
                isClone ? 'div' : 'article',
                {
                  key: `${service.id}${isClone ? '-clone' : ''}`,
                  'aria-hidden': isClone ? 'true' : undefined,
                  className: `services-card${!isClone && activeIndex === idx ? ' services-card--active' : ''}`,
                },
                h(
                  'figure',
                  { className: 'services-card__media' },
                  h(
                    'div',
                    { className: 'services-card__img-wrap' },
                    h('img', {
                      src: service.image,
                      alt: isClone ? '' : service.alt,
                      width: 268,
                      height: 268,
                      loading: 'lazy',
                      decoding: 'async',
                      draggable: false,
                      className: 'services-card__img',
                    }),
                  ),
                  h(
                    'span',
                    {
                      className: 'services-card__icon-badge',
                      'aria-hidden': 'true',
                    },
                    h(service.icon, null),
                  ),
                ),
                h(
                  isClone ? 'p' : 'h3',
                  { className: 'services-card__title' },
                  service.title,
                ),
              ),
            ),
          ),
        ),

        /* Pagination Dots */
        h(
          'div',
          {
            className: 'services-section__dots',
            role: 'group',
            'aria-label': 'Rotate services carousel',
          },
          SERVICES.map((service, idx) =>
            h('button', {
              key: service.id,
              type: 'button',
              className: `services-section__dot${activeIndex === idx ? ' services-section__dot--active' : ''}`,
              'aria-label': `Show ${service.title} first`,
              'aria-pressed': activeIndex === idx,
              onClick: () => setActiveIndex(idx),
            }),
          ),
        ),
      ),
    ),
  )
}

export default ServicesSection
