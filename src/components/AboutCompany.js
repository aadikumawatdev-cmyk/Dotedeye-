import { createElement as h, useEffect, useRef, useState } from 'react'
import coilImg from '../assets/about-coil.png'
import curlyArrowImg from '../assets/about-curly-arrow.png'
import flutedHandImg from '../assets/about-fluted-hand.jpg'
import teamPortraitImg from '../assets/about-creative-director.jpg'
import './AboutCompany.css'

const EXPERIENCE_TARGET = 30
const COUNTER_DURATION_MS = 1600

const FEATURES = [
  {
    id: 'design-solutions',
    titleLine1: 'Freelance Design',
    titleLine2: 'Solutions',
    icon: TrophySparkleIcon,
  },
  {
    id: 'growth-solutions',
    titleLine1: 'Innovative Growth',
    titleLine2: 'Solutions',
    icon: LightbulbGlowIcon,
  },
]

function SparkAsteriskIcon() {
  return h(
    'svg',
    {
      className: 'about-company__eyebrow-icon',
      width: 16,
      height: 16,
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

function BadgeRaysIcon() {
  return h(
    'svg',
    {
      className: 'about-company__badge-rays',
      viewBox: '0 0 28 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 2.1,
      strokeLinecap: 'round',
      'aria-hidden': 'true',
    },
    h('path', { d: 'M5 17L7 4' }),
    h('path', { d: 'M11 19L19 8' }),
    h('path', { d: 'M14 21L25 17' }),
  )
}

function TrophySparkleIcon() {
  return h(
    'svg',
    {
      className: 'about-company__feature-icon',
      viewBox: '0 0 48 48',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.9,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    },
    /* Trophy outline */
    h('path', { d: 'M18 11h12v10a6 6 0 0 1-12 0V11z' }),
    h('path', { d: 'M18 14h-4a3 3 0 0 0 0 6h4' }),
    h('path', { d: 'M30 14h4a3 3 0 0 1 0 6h-4' }),
    h('path', { d: 'M24 27v8' }),
    h('path', { d: 'M17 39h14' }),
    h('path', { d: 'M19 35h10v4H19z' }),
    /* Star sparkle top-left & right */
    h('path', { d: 'M11 8l1 2.5L14.5 11.5 12 12.5 11 15l-1-2.5L7.5 11.5 10 10.5 11 8z' }),
    h('path', { d: 'M39 24v4M37 26h4' }),
    h('path', { d: 'M14 29l2-2M34 29l-2-2' }),
  )
}

function LightbulbGlowIcon() {
  return h(
    'svg',
    {
      className: 'about-company__feature-icon',
      viewBox: '0 0 48 48',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.9,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    },
    /* Bulb dome & base */
    h('path', {
      d: 'M18 28c-2.6-2-4.2-5-4.2-8.4a10.2 10.2 0 1 1 20.4 0c0 3.4-1.6 6.4-4.2 8.4-.9.7-1.4 1.8-1.4 3H19.4c0-1.2-.5-2.3-1.4-3z',
    }),
    h('path', { d: 'M19 34.5h10' }),
    h('path', { d: 'M20.5 38h7' }),
    /* Filament glow */
    h('path', { d: 'M21 21l3 3 3-3' }),
    h('path', { d: 'M24 24v6.5' }),
    /* Rays */
    h('path', { d: 'M24 4v3.5' }),
    h('path', { d: 'M12.5 9.5l2.5 2.5' }),
    h('path', { d: 'M35.5 9.5L33 12' }),
    h('path', { d: 'M6.5 20H10' }),
    h('path', { d: 'M38 20h3.5' }),
    h('path', { d: 'M10 30l2.5-2' }),
    h('path', { d: 'M38 30l-2.5-2' }),
  )
}

function DotsClusterIcon() {
  return h(
    'svg',
    {
      width: 14,
      height: 14,
      viewBox: '0 0 16 16',
      fill: 'currentColor',
      'aria-hidden': 'true',
    },
    h('circle', { cx: 6, cy: 4.5, r: 1.4 }),
    h('circle', { cx: 10.8, cy: 8, r: 1.4 }),
    h('circle', { cx: 6, cy: 11.5, r: 1.4 }),
  )
}

function AboutCompany() {
  const [experienceNode, setExperienceNode] = useState(null)
  const hasAnimatedRef = useRef(false)
  const [experienceCount, setExperienceCount] = useState(0)

  useEffect(() => {
    const node = experienceNode
    if (!node) return undefined

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      hasAnimatedRef.current = true
      const id = window.requestAnimationFrame(() =>
        setExperienceCount(EXPERIENCE_TARGET),
      )
      return () => window.cancelAnimationFrame(id)
    }

    let rafId = 0

    const startCounter = () => {
      if (hasAnimatedRef.current) return
      hasAnimatedRef.current = true

      const startTime = performance.now()
      const step = (now) => {
        const elapsed = now - startTime
        const progress = Math.min(elapsed / COUNTER_DURATION_MS, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setExperienceCount(Math.round(eased * EXPERIENCE_TARGET))

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step)
        }
      }

      rafId = window.requestAnimationFrame(step)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startCounter()
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )

    observer.observe(node)

    return () => {
      observer.disconnect()
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [experienceNode])

  return h(
    'section',
    {
      id: 'about-company',
      className: 'about-company',
      'aria-labelledby': 'about-company-title',
    },

    /* Top-right gently floating 3D metallic coil */
    h('img', {
      src: coilImg,
      alt: '',
      'aria-hidden': 'true',
      width: 186,
      height: 233,
      loading: 'lazy',
      decoding: 'async',
      className: 'about-company__coil',
    }),

    h(
      'div',
      { className: 'about-company__container' },
      h(
        'div',
        { className: 'about-company__grid' },

        /* Left Column: Split Half-Circle Collage + 30+ Years Experience */
        h(
          'div',
          { className: 'about-company__media' },
          h(
            'div',
            { className: 'about-company__collage' },

            /* Left Column: Yellow Crescent Photo + 30+ Years Experience Counter */
            h(
              'div',
              { className: 'about-company__left-col' },
              h('div', { className: 'about-company__glow', 'aria-hidden': 'true' }),
              h(
                'div',
                { className: 'about-company__left-half' },
                h('span', {
                  className: 'about-company__left-arc',
                  'aria-hidden': 'true',
                }),
                h(
                  'figure',
                  { className: 'about-company__left-frame' },
                  h('img', {
                    src: flutedHandImg,
                    alt: 'Hand silhouetted behind warm golden fluted glass representing creative vision',
                    width: 600,
                    height: 800,
                    loading: 'lazy',
                    decoding: 'async',
                    className: 'about-company__photo about-company__photo--glass',
                  }),
                ),
              ),

              /* Floating curly yellow loop arrow + animated 30+ Years of Experience */
              h(
                'div',
                {
                  ref: setExperienceNode,
                  className: 'about-company__experience',
                },
                h('img', {
                  src: curlyArrowImg,
                  alt: '',
                  'aria-hidden': 'true',
                  width: 81,
                  height: 79,
                  loading: 'lazy',
                  decoding: 'async',
                  className: 'about-company__curly-arrow',
                }),
                h(
                  'p',
                  {
                    className: 'about-company__exp-number',
                    'aria-label': `${EXPERIENCE_TARGET}+`,
                  },
                  h('span', { 'aria-hidden': 'true' }, `${experienceCount}+`),
                ),
                h(
                  'p',
                  { className: 'about-company__exp-label' },
                  'Years of',
                  h('br', null),
                  'Experience',
                ),
              ),
            ),

            /* Right Column: Audience Growth badge + Right Half-Circle photo */
            h(
              'div',
              { className: 'about-company__right-col' },
              h(
                'div',
                { className: 'about-company__badge-wrap' },
                h('span', { className: 'about-company__badge' }, 'Audience Growth'),
                h(BadgeRaysIcon, null),
              ),
              h(
                'div',
                { className: 'about-company__right-half' },
                h('span', {
                  className: 'about-company__right-arc',
                  'aria-hidden': 'true',
                }),
                h(
                  'figure',
                  { className: 'about-company__right-frame' },
                  h('img', {
                    src: teamPortraitImg,
                    alt: 'Creative strategist discussing digital growth plans at a modern workspace',
                    width: 600,
                    height: 800,
                    loading: 'lazy',
                    decoding: 'async',
                    className: 'about-company__photo about-company__photo--team',
                  }),
                ),
              ),
            ),
          ),
        ),

        /* Right Column: About Company Copy, Features & CTA */
        h(
          'div',
          { className: 'about-company__content' },
          h(
            'p',
            { className: 'about-company__eyebrow' },
            h(SparkAsteriskIcon, null),
            h('span', null, 'About Company'),
          ),
          h(
            'h2',
            { id: 'about-company-title', className: 'about-company__title' },
            'Creating Work That Speaks Loudly — And Performs Even Louder',
          ),
          h(
            'p',
            { className: 'about-company__description' },
            'Dotedeye adopts a client-centric approach, focusing on understanding every business’s unique goals and challenges. By leveraging analytics and the latest digital tools, our team crafts strategies built for measurable growth.',
          ),
          h(
            'div',
            { className: 'about-company__features' },
            FEATURES.map((feature) =>
              h(
                'div',
                { key: feature.id, className: 'about-company__feature' },
                h(feature.icon, null),
                h(
                  'h3',
                  { className: 'about-company__feature-title' },
                  feature.titleLine1,
                  h('br', null),
                  feature.titleLine2,
                ),
              ),
            ),
          ),
          h(
            'a',
            { href: '#contact', className: 'about-company__cta' },
            h('span', null, 'More About Us'),
            h(
              'span',
              { className: 'about-company__cta-dot-circle', 'aria-hidden': 'true' },
              h(DotsClusterIcon, null),
            ),
          ),
        ),
      ),
    ),
  )
}

export default AboutCompany
