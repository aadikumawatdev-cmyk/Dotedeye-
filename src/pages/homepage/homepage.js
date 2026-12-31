import React, { useEffect, useRef, useState } from 'react'
import Hero from '../../components/Hero'
import brandDagster from '../../assets/brand-dagster.png'
import brandAirbnb from '../../assets/brand-airbnb.png'
import brandSimpligo from '../../assets/brand-simpligo.png'
import brandGitlab from '../../assets/brand-gitlab.png'
import brandDarkhorse from '../../assets/brand-darkhorse.png'
import aboutDirector from '../../assets/about-director.png'
import awardWreath from '../../assets/award-wreath.png'
import processCoil from '../../assets/process-coil.png'
import processGlow from '../../assets/process-glow.png'
import testimonialQuote from '../../assets/testimonial-quote.png'
import './homepage.css'

const h = React.createElement

const BRAND_LOGOS = [
  { src: brandDarkhorse, alt: 'Dark Horse' },
  { src: brandDagster, alt: 'Dagster+' },
  { src: brandAirbnb, alt: 'Airbnb' },
  { src: brandSimpligo, alt: 'SimpliGO' },
  { src: brandGitlab, alt: 'GitLab' },
]

const TESTIMONIALS = [
  {
    rating: '5',
    text: 'At Dotedeye, they did not just run SEO campaigns—they built our organic authority and doubled qualified leads in six months. Their team makes growth measurable and predictable.',
    name: 'David T. Alex',
    role: 'MARKETING DIRECTOR — FINTECH CO',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  {
    rating: '4.5',
    stars: 4.5,
    text: 'Our search rankings jumped to page one for 40+ high-intent keywords. Dotedeye combines technical SEO precision with conversion-focused content that actually drives revenue.',
    name: 'Elena Rostova',
    role: 'FOUNDER — CLOUDFLOW SAAS',
    avatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
  },
  {
    rating: '5',
    text: 'From paid search to full-funnel analytics, Dotedeye transformed our digital acquisition cost. Transparent reporting, fast execution, and real ROI every single month.',
    name: 'Marcus Vance',
    role: 'VP GROWTH — RETAILHUB',
    avatar:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80',
  },
]

const PROCESS_STEPS = [
  {
    step: 'Step 01',
    title: 'SEO Audit & Discovery',
    desc: 'Deep technical crawl, competitor benchmarking, and high-intent keyword mapping.',
    icon: 'audit',
  },
  {
    step: 'Step 02',
    title: 'Planning & Strategy',
    desc: 'Custom organic & paid growth roadmap tailored to your revenue goals.',
    icon: 'strategy',
  },
  {
    step: 'Step 03',
    title: 'Content & Campaigns',
    desc: 'High-converting SEO content, authority backlinks, and targeted ad execution.',
    icon: 'content',
    active: true,
  },
  {
    step: 'Step 04',
    title: 'Tracking & Scaling',
    desc: 'Live ROI dashboards, conversion optimization, and continuous ranking growth.',
    icon: 'delivery',
  },
]

function ProcessIcon({ type }) {
  if (type === 'audit') {
    return h(
      'svg',
      { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '1.8', 'aria-hidden': 'true' },
      h('rect', { x: '4', y: '3', width: '16', height: '18', rx: '2' }),
      h('path', { d: 'M8 8h8M8 12h5M8 16h3' }),
      h('circle', { cx: '16', cy: '15', r: '2.5' })
    )
  }
  if (type === 'strategy') {
    return h(
      'svg',
      { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '1.8', 'aria-hidden': 'true' },
      h('circle', { cx: '12', cy: '12', r: '8' }),
      h('path', { d: 'M4 12h16M12 4a12 12 0 0 1 0 16M12 4a12 12 0 0 0 0 16' })
    )
  }
  if (type === 'content') {
    return h(
      'svg',
      { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '1.8', 'aria-hidden': 'true' },
      h('path', { d: 'M12 19l7-7 3 3-7 7-3-3z' }),
      h('path', { d: 'M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z' }),
      h('circle', { cx: '11', cy: '11', r: '2' })
    )
  }
  return h(
    'svg',
    { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '1.8', 'aria-hidden': 'true' },
    h('circle', { cx: '12', cy: '8', r: '4' }),
    h('path', { d: 'M5 20a7 7 0 0 1 14 0' }),
    h('path', { d: 'M12 2v2M19 8h2M3 8h2' })
  )
}

const EXPERTS = [
  {
    name: 'Anjelina Watson',
    role: 'Digital Marketer',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'David T. Larner',
    role: 'SEO Specialist',
    image:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Sophia Chen',
    role: 'Performance Lead',
    image:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Marcus Vance',
    role: 'Technical SEO Head',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
  },
]

const SERVICES = [
  {
    num: '01',
    title: 'SEO & Organic Growth Strategy',
    icon: 'megaphone',
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
  },
  {
    num: '02',
    title: 'Performance & Paid Media Solutions',
    icon: 'bulb',
    image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
  },
  {
    num: '03',
    title: 'Digital Consulting & Brand Scaling',
    icon: 'rocket',
    image:
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
  },
  {
    num: '04',
    title: 'Content & Conversion Optimization',
    icon: 'megaphone',
    image:
      'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80',
  },
  {
    num: '05',
    title: 'Social Media & Audience Growth',
    icon: 'bulb',
    image:
      'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80',
  },
  {
    num: '06',
    title: 'Marketing Automation & Analytics',
    icon: 'rocket',
    image:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
  },
]

function EyebrowAsterisk() {
  return h(
    'svg',
    {
      className: 'services-eyebrow-icon',
      viewBox: '0 0 24 24',
      fill: 'none',
      'aria-hidden': 'true',
    },
    h('path', {
      d: 'M12 1V23M1 12H23M4.22 4.22L19.78 19.78M19.78 4.22L4.22 19.78',
      stroke: '#F8D568',
      strokeWidth: '2.4',
      strokeLinecap: 'round',
    })
  )
}

function ServiceIcon({ type }) {
  if (type === 'megaphone') {
    return h(
      'svg',
      {
        className: 'service-card-icon',
        xmlns: 'http://www.w3.org/2000/svg',
        width: '66',
        height: '72',
        viewBox: '0 0 66 72',
        fill: 'none',
        'aria-hidden': 'true',
      },
      h('path', {
        d: 'M36.7314 52.7212V43.2561V43.2386V43.2211V31.7947V31.7772V31.7597V22.2982C36.7314 20.8476 35.55 19.6662 34.0995 19.6662C32.6489 19.6662 31.4675 20.8476 31.4675 22.2982V52.7318C31.4675 54.1824 32.6489 55.3637 34.0995 55.3637C35.55 55.3637 36.7314 54.1717 36.7314 52.7212Z',
        fill: 'white',
      }),
      h('path', {
        d: 'M8.25939 31.2464C7.28425 31.5051 6.29854 31.6764 5.35132 31.8371L4.63479 31.963C1.9854 32.4383 -0.0104281 34.8186 4.09954e-05 37.503C0.0105262 40.1769 2.00285 42.5501 4.64526 43.0151L5.16255 43.1059C6.0224 43.2597 6.90668 43.41 7.79449 43.6617C10.8983 44.546 14.0126 45.5422 17.0359 46.6152C21.2687 48.1112 25.4735 49.7994 29.563 51.6624V23.3852C26.0817 25.0594 22.5025 26.5799 18.8881 27.9046C15.4173 29.1804 11.8386 30.3097 8.25939 31.2464Z',
        fill: 'white',
      }),
      h('path', {
        d: 'M12.1769 47.0068C10.5481 46.479 8.90175 45.9792 7.26599 45.5038C6.48654 45.2801 5.68265 45.1473 4.83323 44.9935L4.30545 44.9026C4.00136 44.8502 3.71474 44.7698 3.42114 44.6789L7.81474 60.5722C8.10135 61.5998 9.01358 62.3163 10.0343 62.3163C11.3136 62.3163 12.3516 61.2328 12.3516 59.9011L12.3481 47.2479C12.3481 47.1395 12.2747 47.0417 12.1769 47.0068Z',
        fill: 'white',
      }),
      h('path', {
        d: 'M38.6438 32.8332V42.1936C40.8179 41.7462 42.4641 39.8133 42.4641 37.5134C42.4641 35.203 40.8283 33.2701 38.6438 32.8332Z',
        fill: 'white',
      }),
      h('path', {
        d: 'M65.9627 27.3629C65.8194 26.8526 65.2916 26.559 64.7918 26.6918L55.69 29.2154C54.4002 25.0561 52.1563 21.2776 49.2202 18.1567L53.4984 14.0148C53.8759 13.6478 53.8829 13.0397 53.5159 12.6621C53.1488 12.2846 52.5407 12.2777 52.1632 12.6447L47.8675 16.804C44.7183 13.868 40.9224 11.6415 36.7354 10.3692L39.5281 1.2325C39.6819 0.732683 39.3953 0.194367 38.892 0.0441321C38.3817 -0.116653 37.8538 0.176954 37.7036 0.680274L34.8934 9.87962C33.6211 9.58602 32.3174 9.3798 30.9927 9.27144C28.0567 9.03027 25.1486 9.25396 22.3594 9.89011L20.7236 4.08443C20.5803 3.57413 20.0525 3.28052 19.5422 3.42383C19.0319 3.56714 18.7383 4.09492 18.8816 4.60522L20.4999 10.3759C16.3196 11.6202 12.4573 13.8293 9.21752 16.8806L2.90155 10.0158C2.54503 9.63136 1.93687 9.6034 1.54889 9.96341C1.16441 10.3199 1.13645 10.9281 1.49646 11.3161L8.47655 18.8939C8.48703 18.9044 8.48703 18.9044 8.49402 18.9044C8.50451 18.9148 8.50451 18.9148 8.50451 18.9218C8.55694 18.9743 8.63033 19.0127 8.69325 19.0477C8.73869 19.0756 8.76316 19.1106 8.8086 19.128C8.90648 19.163 9.00434 19.1805 9.11269 19.191C9.13016 19.191 9.15813 19.2015 9.1756 19.2015C9.20357 19.2015 9.22104 19.191 9.24551 19.191C9.34338 19.1805 9.43425 19.1735 9.53212 19.1385C9.57756 19.1211 9.60202 19.0931 9.64747 19.0686C9.71038 19.0337 9.77329 19.0057 9.82573 18.9533C9.83621 18.9428 9.83621 18.9428 9.83621 18.9358C9.8467 18.9253 9.8467 18.9253 9.85369 18.9253C15.3482 13.3679 22.9892 10.5401 30.8356 11.1938C43.4602 12.2214 53.8139 22.5111 54.9252 35.1187C55.6312 43.1089 52.7407 50.6514 47.4907 56.0309C47.4802 56.0413 47.4733 56.0413 47.4628 56.0483C47.4523 56.0588 47.4453 56.0763 47.4348 56.0938C44.2121 59.3689 40.1157 61.819 35.4008 63.0634C35.3903 63.0634 35.3903 63.0739 35.3833 63.0739H35.3553C35.3029 63.0914 35.2575 63.1263 35.2015 63.1543C35.1491 63.1822 35.0862 63.2067 35.0408 63.2451C34.9953 63.2801 34.9604 63.336 34.9149 63.3885C34.88 63.4339 34.8345 63.4793 34.7996 63.5318C34.7716 63.5842 34.7541 63.6471 34.7367 63.703C34.7192 63.7659 34.6912 63.8184 34.6842 63.8813C34.6738 63.9442 34.6947 64.0071 34.6947 64.077C34.7052 64.1295 34.6842 64.1854 34.7052 64.2378C34.7052 64.2483 34.7157 64.2553 34.7157 64.2553V64.2728L36.7744 70.8055C36.9003 71.2179 37.2743 71.4765 37.6867 71.4765C37.7845 71.4765 37.8754 71.4591 37.9733 71.4311C38.4731 71.2703 38.7597 70.7321 38.5989 70.2323L36.8373 64.6398C41.1679 63.3326 44.9883 61.0607 48.1027 58.1002L54.3558 64.5769C54.5445 64.7727 54.7927 64.8705 55.0443 64.8705C55.2855 64.8705 55.5267 64.7796 55.7049 64.6014C56.0824 64.2344 56.0999 63.6262 55.7329 63.2487L49.4414 56.7441C52.3041 53.6297 54.4537 49.8898 55.6945 45.7936L61.4408 47.1708C61.5107 47.1883 61.5946 47.1987 61.6645 47.1987C62.0944 47.1987 62.4894 46.9051 62.5942 46.4647C62.7201 45.9544 62.3985 45.4372 61.8882 45.3113L56.1979 43.9516C56.8585 41.0785 57.0927 38.0551 56.8235 34.9688C56.7082 33.6545 56.4915 32.3543 56.1979 31.0961L65.2997 28.5725C65.8135 28.4012 66.1071 27.8734 65.9638 27.3631L65.9627 27.3629Z',
        fill: '#FCDB66',
      })
    )
  }

  if (type === 'bulb') {
    return h(
      'svg',
      {
        className: 'service-card-icon',
        xmlns: 'http://www.w3.org/2000/svg',
        width: '66',
        height: '72',
        viewBox: '0 0 66 72',
        fill: 'none',
        'aria-hidden': 'true',
      },
      h('path', {
        d: 'M30.9111 72H34.1593C35.5655 72 36.7934 70.8578 36.7934 69.455H28.277C28.3627 70.8579 29.5049 72 30.9111 72Z',
        fill: '#FCDB66',
      }),
      h('path', {
        d: 'M40.4804 59.7071C40.4804 59.004 39.8665 58.39 39.1633 58.39H25.9925C25.2894 58.39 24.6754 59.004 24.6754 59.7071C24.6754 60.4102 25.2894 61.0242 25.9925 61.0242H39.2494C39.9525 61.0242 40.4804 60.4102 40.4804 59.7071Z',
        fill: '#FCDB66',
      }),
      h('path', {
        d: 'M1.75611 34.3333H7.99172C8.95898 34.3333 9.74783 33.5444 9.74783 32.5772C9.74783 31.6099 8.95895 30.8211 7.99172 30.8211H1.75611C0.788846 30.8211 0 31.61 0 32.5772C0 33.5411 0.792305 34.3333 1.75611 34.3333Z',
        fill: '#FCDB66',
      }),
      h('path', {
        d: 'M55.407 32.5772C55.407 33.5445 56.1959 34.3333 57.1631 34.3333H63.3987C64.366 34.3333 65.1548 33.5444 65.1548 32.5772C65.1548 31.6099 64.3659 30.8211 63.3987 30.8211H57.1631C56.1958 30.8211 55.407 31.61 55.407 32.5772Z',
        fill: '#FCDB66',
      }),
      h('path', {
        d: 'M34.3338 7.99169V1.75611C34.3338 0.788843 33.5449 0 32.5776 0C31.6104 0 30.8215 0.788878 30.8215 1.75611V7.99169C30.8215 8.95895 31.6104 9.7478 32.5776 9.7478C33.5449 9.7478 34.3338 8.95549 34.3338 7.99169Z',
        fill: '#FCDB66',
      }),
      h('path', {
        d: 'M12.0329 9.56868C11.3297 8.86555 10.2768 8.86555 9.57361 9.56868C8.87048 10.2718 8.87048 11.3248 9.57361 12.0279L13.9639 16.4182C14.3137 16.7681 14.7528 16.9464 15.1918 16.9464C15.6308 16.9464 16.0698 16.7715 16.4196 16.4182C17.1228 15.7151 17.1228 14.6621 16.4196 13.9589L12.0329 9.56868Z',
        fill: '#FCDB66',
      }),
      h('path', {
        d: 'M48.7323 48.7317C48.0292 49.4348 48.0292 50.4878 48.7323 51.191L53.1226 55.5812C53.4724 55.9311 53.9115 56.1094 54.3505 56.1094C54.7895 56.1094 55.2285 55.9345 55.5783 55.5812C56.2815 54.8781 56.2815 53.8251 55.5783 53.122L51.188 48.7317C50.4884 48.0286 49.3497 48.0286 48.7323 48.7317Z',
        fill: '#FCDB66',
      }),
      h('path', {
        d: 'M55.582 9.56868C54.8788 8.86555 53.8259 8.86555 53.1227 9.56868L48.7324 13.9589C48.0293 14.6621 48.0293 15.7151 48.7324 16.4182C49.0823 16.7681 49.5213 16.9464 49.9603 16.9464C50.3993 16.9464 50.8384 16.7715 51.1882 16.4182L55.5785 12.0279C56.285 11.3248 56.2851 10.186 55.582 9.56868Z',
        fill: '#FCDB66',
      }),
      h('path', {
        d: 'M9.57352 55.5812C9.92337 55.9311 10.3624 56.1094 10.8014 56.1094C11.2404 56.1094 11.6794 55.9345 12.0293 55.5812L16.4195 51.191C17.1227 50.4878 17.1227 49.4349 16.4195 48.7317C15.7164 48.0286 14.6634 48.0286 13.9603 48.7317L9.57001 53.122C8.8703 53.8251 8.87038 54.9673 9.57352 55.5812Z',
        fill: '#FCDB66',
      }),
      h('path', {
        d: 'M14.9269 31.081C14.2238 37.0524 16.5938 42.4957 20.5451 46.1826C23.1793 48.5527 24.6713 51.9792 24.6713 55.5769H28.1835C28.0943 55.402 28.0943 55.2271 28.0943 55.0487L28.0977 38.1945C27.5695 38.4586 26.9556 38.6335 26.2524 38.6335C23.7932 38.6335 21.7729 36.6133 21.7729 34.154C21.7729 31.6948 23.7932 29.6746 26.2524 29.6746C28.7117 29.6746 30.7319 31.6948 30.7319 34.154C30.7319 34.4181 30.7319 34.6822 30.6427 34.9429H34.4191C34.3299 34.6788 34.3299 34.4147 34.3299 34.154C34.3299 31.6948 36.3501 29.6746 38.8094 29.6746C41.2687 29.6746 43.2889 31.6948 43.2889 34.154C43.2889 36.6133 41.2687 38.6335 38.8128 38.6335C38.1989 38.6335 37.5849 38.4586 36.9675 38.1945V55.0522C36.9675 55.2271 36.9675 55.4021 36.8783 55.5804H40.3905C40.3905 51.979 41.9717 48.556 44.6059 46.0966C48.1181 42.8485 50.3133 38.1941 50.3133 33.1005C50.3133 22.6534 41.2684 14.2224 30.557 15.4499C22.3904 16.3314 15.8048 22.9168 14.9267 31.0801L14.9269 31.081Z',
        fill: 'white',
      }),
      h('path', {
        d: 'M30.7322 37.5812H34.3336V53.7357H30.7322V37.5812Z',
        fill: 'white',
      }),
      h('path', {
        d: 'M28.1876 34.1541C28.1876 36.6134 24.5005 36.6134 24.5005 34.1541C24.5005 31.6983 28.1876 31.6983 28.1876 34.1541Z',
        fill: 'white',
      }),
      h('path', {
        d: 'M40.6548 34.1541C40.6548 36.6134 36.9677 36.6134 36.9677 34.1541C36.9677 31.6983 40.6548 31.6983 40.6548 34.1541Z',
        fill: 'white',
      })
    )
  }

  return h(
    'svg',
    {
      className: 'service-card-icon',
      xmlns: 'http://www.w3.org/2000/svg',
      width: '66',
      height: '66',
      viewBox: '0 0 66 66',
      fill: 'none',
      'aria-hidden': 'true',
    },
    h('path', {
      d: 'M53.9893 1.01618C53.5635 1.11443 53.1705 1.17993 52.7448 1.29455L64.191 12.7406C64.3057 12.3149 64.3712 11.9219 64.4694 11.4962C65.239 7.72991 65.5666 3.88192 65.4519 0.017581C61.6038 -0.0806676 57.756 0.230195 53.9893 1.01618Z',
      fill: 'white',
    }),
    h('path', {
      d: 'M34.437 56.5265L35.5177 65.4998L47.8485 53.055L48.2906 42.6735C42.7068 48.29 36.3035 54.6432 34.437 56.5265Z',
      fill: 'white',
    }),
    h('path', {
      d: 'M22.8272 17.1943L12.4618 17.6364L0 29.9827L8.97352 31.0634C10.8567 29.1967 17.2103 22.7941 22.8272 17.1943Z',
      fill: 'white',
    }),
    h('path', {
      d: 'M35.4696 51.1227L14.3785 30.032C13.2978 31.1291 12.3644 32.0461 11.7094 32.7011L32.8004 53.7918C33.4554 53.1368 34.3724 52.2035 35.4696 51.1227Z',
      fill: '#FCDB66',
    }),
    h('path', {
      d: 'M9.20312 41.527L23.9569 56.2974L25.9874 51.3358L14.1649 39.5135L9.20312 41.527Z',
      fill: '#FCDB66',
    }),
    h('path', {
      d: 'M12.4627 53.0386C11.8568 52.4327 10.8743 52.4327 10.2684 53.0386L2.39203 60.9148C1.78615 61.5207 1.78615 62.5031 2.39203 63.1091C2.68678 63.4038 3.09616 63.5676 3.48918 63.5676C3.8822 63.5676 4.27518 63.4202 4.58633 63.1091L12.4627 55.2328C13.0686 54.627 13.0686 53.6445 12.4627 53.0386Z',
      fill: '#FCDB66',
    }),
    h('path', {
      d: 'M6.07615 48.8465L2.40814 52.5144C1.80227 53.1203 1.80227 54.1027 2.40814 54.7087C2.70289 55.0034 3.11227 55.1672 3.50529 55.1672C3.89831 55.1672 4.29129 55.0198 4.60245 54.7087L8.27046 51.0407C8.87633 50.4349 8.87633 49.4524 8.27046 48.8465C7.66458 48.2405 6.6821 48.2406 6.07615 48.8465Z',
      fill: '#FCDB66',
    }),
    h('path', {
      d: 'M14.4598 57.2307L10.7918 60.8986C10.1859 61.5045 10.1859 62.487 10.7918 63.0929C11.0866 63.3876 11.4959 63.5514 11.889 63.5514C12.282 63.5514 12.675 63.404 12.9861 63.0929L16.6541 59.425C17.26 58.8191 17.26 57.8366 16.6541 57.2307C16.0483 56.6247 15.0658 56.6248 14.4598 57.2307Z',
      fill: '#FCDB66',
    }),
    h('path', {
      d: 'M38.4978 7.10711C35.1736 9.21943 32.2752 12.1014 29.4751 14.9015L28.6891 15.7039C24.9884 19.3882 20.2559 24.1369 16.5553 27.8374L37.6464 48.9281C41.3471 45.2275 46.0959 40.4951 49.7801 36.7946L50.5989 36.0249C53.399 33.2248 56.2974 30.3265 58.3934 27.0024C60.4239 23.7602 62.0778 20.1087 63.2896 16.2113L49.305 2.227C45.3914 3.42233 41.7394 5.07674 38.4978 7.10711ZM48.0935 31.4235C46.1612 33.3558 43.6231 34.3382 41.085 34.3382C38.5468 34.3382 36.0086 33.3557 34.0764 31.4235C30.2119 27.5591 30.2119 21.2712 34.0764 17.4067C37.941 13.5423 44.229 13.5423 48.0935 17.4067C51.958 21.2712 51.9743 27.5591 48.0935 31.4235Z',
      fill: 'white',
    }),
    h('path', {
      d: 'M41.0856 17.587C39.3334 17.587 37.5813 18.2583 36.2549 19.5846C33.5858 22.2538 33.5858 26.5767 36.2549 29.2458C38.9241 31.9149 43.2471 31.9149 45.9162 29.2458C48.5854 26.5767 48.5854 22.2538 45.9162 19.5846C44.5899 18.2583 42.8377 17.587 41.0856 17.587Z',
      fill: 'white',
    })
  )
}

function getCardsPerView() {
  if (typeof window === 'undefined') return 3
  if (window.innerWidth <= 680) return 1
  if (window.innerWidth <= 1024) return 2
  return 3
}

function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [cardsPerView, setCardsPerView] = useState(getCardsPerView)

  useEffect(() => {
    const handleResize = () => setCardsPerView(getCardsPerView())
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const totalSlides = 3
  const maxOffset = Math.max(0, SERVICES.length - cardsPerView)
  const safeSlide = Math.min(activeSlide, maxOffset)
  const brandsRef = useRef(null)
  const dragState = useRef({ isDown: false, startX: 0, scrollLeft: 0 })
  const expertsRef = useRef(null)
  const expertsDragState = useRef({ isDown: false, startX: 0, scrollLeft: 0 })
  const testimonialsRef = useRef(null)
  const testimonialsDragState = useRef({ isDown: false, startX: 0, scrollLeft: 0 })

  const handleTestimonialsMouseDown = (e) => {
    const el = testimonialsRef.current
    if (!el) return
    testimonialsDragState.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
    }
    el.classList.add('dragging')
  }

  const handleTestimonialsMouseUpOrLeave = () => {
    testimonialsDragState.current.isDown = false
    if (testimonialsRef.current) testimonialsRef.current.classList.remove('dragging')
  }

  const handleTestimonialsMouseMove = (e) => {
    const el = testimonialsRef.current
    if (!testimonialsDragState.current.isDown || !el) return
    e.preventDefault()
    const x = e.pageX - el.offsetLeft
    const walk = (x - testimonialsDragState.current.startX) * 1.4
    el.scrollLeft = testimonialsDragState.current.scrollLeft - walk
  }
  const countersRef = useRef(null)
  const [counts, setCounts] = useState({ projects: 0, brands: 0 })
  const hasAnimatedCounts = useRef(false)

  useEffect(() => {
    const el = countersRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimatedCounts.current) {
          hasAnimatedCounts.current = true
          const duration = 1500
          const start = performance.now()
          const step = (now) => {
            const progress = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCounts({
              projects: Math.round(160 * eased),
              brands: Math.round(110 * eased),
            })
            if (progress < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const handleExpertsMouseDown = (e) => {
    const el = expertsRef.current
    if (!el) return
    expertsDragState.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
    }
    el.classList.add('dragging')
  }

  const handleExpertsMouseUpOrLeave = () => {
    expertsDragState.current.isDown = false
    if (expertsRef.current) expertsRef.current.classList.remove('dragging')
  }

  const handleExpertsMouseMove = (e) => {
    const el = expertsRef.current
    if (!expertsDragState.current.isDown || !el) return
    e.preventDefault()
    const x = e.pageX - el.offsetLeft
    const walk = (x - expertsDragState.current.startX) * 1.4
    el.scrollLeft = expertsDragState.current.scrollLeft - walk
  }

  const handleBrandsMouseDown = (e) => {
    const el = brandsRef.current
    if (!el) return
    dragState.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
    }
    el.classList.add('dragging')
  }

  const handleBrandsMouseUpOrLeave = () => {
    dragState.current.isDown = false
    if (brandsRef.current) brandsRef.current.classList.remove('dragging')
  }

  const handleBrandsMouseMove = (e) => {
    const el = brandsRef.current
    if (!dragState.current.isDown || !el) return
    e.preventDefault()
    const x = e.pageX - el.offsetLeft
    const walk = (x - dragState.current.startX) * 1.5
    el.scrollLeft = dragState.current.scrollLeft - walk
  }

  const visibleServices = SERVICES.slice(safeSlide, safeSlide + cardsPerView)

  return h(
    'div',
    { className: 'homepage' },
    h(Hero),
    h(
      'section',
      { className: 'services-section', id: 'services' },
      h(
        'div',
        { className: 'services-container' },
        h(
          'div',
          { className: 'services-header' },
          h(
            'div',
            { className: 'services-eyebrow' },
            h(EyebrowAsterisk),
            h('span', null, 'Dotedeye Services')
          ),
          h(
            'h2',
            { className: 'services-heading' },
            'Your All-in-One Digital',
            h('br'),
            'Marketing Partner'
          )
        ),
        h(
          'div',
          { className: 'services-viewport' },
          h(
            'div',
            {
              className: 'services-track',
              style: {
                transform: `translateX(calc(-${safeSlide} * (100% + 28px) / ${cardsPerView}))`,
              },
            },
            SERVICES.map((service) =>
              h(
                'article',
                { key: service.num, className: 'service-card' },
                h(
                  'div',
                  { className: 'service-card-top' },
                  h(ServiceIcon, { type: service.icon }),
                  h('span', { className: 'service-card-num' }, service.num)
                ),
                h('h3', { className: 'service-card-title' }, service.title),
                h(
                  'div',
                  { className: 'service-card-img-wrap' },
                  h('img', {
                    src: service.image,
                    alt: service.title,
                    className: 'service-card-img',
                  })
                )
              )
            )
          )
        ),
        h(
          'div',
          { className: 'services-dots', role: 'tablist', 'aria-label': 'Service slides' },
          Array.from({ length: totalSlides }).map((_, idx) => {
            const targetSlide = Math.round((idx / (totalSlides - 1)) * maxOffset)
            const isActive =
              idx === 0
                ? safeSlide === 0
                : idx === totalSlides - 1
                  ? safeSlide === maxOffset
                  : safeSlide > 0 && safeSlide < maxOffset
            return h('button', {
              key: idx,
              type: 'button',
              role: 'tab',
              'aria-selected': isActive,
              'aria-label': `Slide ${idx + 1}`,
              className: `services-dot ${isActive ? 'active' : ''}`,
              onClick: () => setActiveSlide(targetSlide),
            })
          })
        )
      )
    ),
    h(
      'section',
      { className: 'home-about-section', id: 'about' },
      h(
        'div',
        { className: 'home-about-container' },
        h(
          'div',
          { className: 'home-about-grid' },
          h(
            'div',
            { className: 'home-about-left' },
            h(
              'div',
              { className: 'services-eyebrow' },
              h(EyebrowAsterisk),
              h('span', null, 'About Us')
            ),
            h(
              'h2',
              { className: 'home-about-heading' },
              'Driving Growth With ',
              // h('br'),
              'Data-Backed SEO'
            ),
            h(
              'p',
              { className: 'home-about-desc' },
              'At Dotedeye Web Technology, we turn search visibility into predictable revenue—combining technical SEO, authority link building, and high-converting digital campaigns.'
            ),
            h(
              'div',
              { className: 'home-about-features' },
              h(
                'div',
                { className: 'home-about-feature' },
                h(
                  'div',
                  { className: 'home-about-feature-icon' },
                  h(ServiceIcon, { type: 'bulb' })
                ),
                h('span', { className: 'home-about-feature-text' }, '12+ Years in Search & Growth')
              ),
              h('div', { className: 'home-about-divider' }),
              h(
                'div',
                { className: 'home-about-feature' },
                h(
                  'div',
                  { className: 'home-about-feature-icon' },
                  h(ServiceIcon, { type: 'rocket' })
                ),
                h('span', { className: 'home-about-feature-text' }, 'Trusted by 320+ Global Brands')
              )
            )
          ),
          h(
            'div',
            { className: 'home-about-center' },
            h(
              'div',
              { className: 'home-about-arch' },
              h('img', {
                src: aboutDirector,
                alt: 'Digital Marketing Director',
                className: 'home-about-portrait',
              })
            )
          ),
          h(
            'div',
            { className: 'home-about-right' },
            h(
              'div',
              { className: 'home-about-team-wrap' },
              h('img', {
                src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=80',
                alt: 'Marketing strategy team',
                className: 'home-about-team-img',
              })
            ),
            h(
              'div',
              { className: 'home-about-progress-list' },
              h(
                'div',
                { className: 'home-about-progress-item' },
                h(
                  'div',
                  { className: 'home-about-progress-head' },
                  h('span', null, 'Organic Traffic & Rankings'),
                  h('span', { className: 'home-about-progress-pct' }, '95%')
                ),
                h(
                  'div',
                  { className: 'home-about-progress-track' },
                  h('div', { className: 'home-about-progress-fill', style: { width: '95%' } })
                )
              ),
              h(
                'div',
                { className: 'home-about-progress-item' },
                h(
                  'div',
                  { className: 'home-about-progress-head' },
                  h('span', null, 'ROI-Focused Ad Campaigns'),
                  h('span', { className: 'home-about-progress-pct' }, '92%')
                ),
                h(
                  'div',
                  { className: 'home-about-progress-track' },
                  h('div', { className: 'home-about-progress-fill', style: { width: '92%' } })
                )
              )
            ),
            h(
              'p',
              { className: 'home-about-desc' },
              'From first-page keyword dominance to full-funnel conversion optimization, every strategy is built for measurable, long-term ROI.'
            ),
            h(
              'a',
              { href: '#contact', className: 'hero-learn-btn' },
              h('span', null, 'Get In Touch'),
              h(
                'span',
                { className: 'hero-learn-dots', 'aria-hidden': 'true' },
                h('span'),
                h('span'),
                h('span')
              )
            )
          )
        ),
        h(
          'div',
          {
            ref: brandsRef,
            className: 'home-about-brands',
            'aria-label': 'Trusted by global brands',
            onMouseDown: handleBrandsMouseDown,
            onMouseUp: handleBrandsMouseUpOrLeave,
            onMouseLeave: handleBrandsMouseUpOrLeave,
            onMouseMove: handleBrandsMouseMove,
          },
          h(
            'div',
            { className: 'home-about-brands-track' },
            [...BRAND_LOGOS, ...BRAND_LOGOS, ...BRAND_LOGOS, ...BRAND_LOGOS].map((brand, idx) =>
              h(
                'div',
                { key: idx, className: 'home-about-brand-item' },
                h('img', {
                  src: brand.src,
                  alt: brand.alt,
                  className: 'home-about-brand-img',
                })
              )
            )
          )
        )
      )
    ),
    h(
      'section',
      { className: 'statement-section' },
      h(
        'div',
        { className: 'statement-container' },
        h(
          'h2',
          { className: 'statement-heading' },
          h(
            'span',
            { className: 'statement-line' },
            h('span', { className: 'statement-word' }, 'BUILDING'),
            ' ',
            h('span', { className: 'statement-word' }, 'FUTURES')
          ),
          h(
            'span',
            { className: 'statement-line' },
            h('span', { className: 'statement-word' }, 'THROUGH'),
            ' ',
            h('span', { className: 'statement-word' }, 'INNOVATION')
          ),
          h(
            'span',
            { className: 'statement-line' },
            h('span', { className: 'statement-word' }, 'AND'),
            ' ',
            h('span', { className: 'statement-word' }, 'TEAMWORK')
          )
        )
      )
    ),
    h(
      'section',
      { className: 'experts-section', id: 'experts' },
      h(
        'div',
        { className: 'experts-container' },
        h(
          'div',
          { className: 'experts-left' },
          h(
            'div',
            { className: 'services-eyebrow' },
            h(EyebrowAsterisk),
            h('span', null, 'Our Experts')
          ),
          h(
            'h2',
            { className: 'experts-heading' },
            'Creative Minds Who Make',
            h('br'),
            'Growth Happen'
          ),
          h(
            'p',
            { className: 'experts-desc' },
            'Behind every campaign is a dedicated team of SEO strategists, performance marketers, and creative thinkers turning search intent into measurable revenue.'
          ),
          h(
            'div',
            { ref: countersRef, className: 'experts-counters' },
            h(
              'div',
              { className: 'experts-counter-item' },
              h('p', { className: 'experts-counter-value' }, `${counts.projects}k+`),
              h('p', { className: 'experts-counter-label' }, 'Successful Project')
            ),
            h(
              'div',
              { className: 'experts-counter-item' },
              h('p', { className: 'experts-counter-value' }, `${counts.brands}k+`),
              h('p', { className: 'experts-counter-label' }, 'Brand Globality')
            )
          )
        ),
        h(
          'div',
          {
            ref: expertsRef,
            className: 'experts-slider',
            'aria-label': 'Our experts slider',
            onMouseDown: handleExpertsMouseDown,
            onMouseUp: handleExpertsMouseUpOrLeave,
            onMouseLeave: handleExpertsMouseUpOrLeave,
            onMouseMove: handleExpertsMouseMove,
          },
          h(
            'div',
            { className: 'experts-track' },
            EXPERTS.map((expert) =>
              h(
                'article',
                { key: expert.name, className: 'expert-card' },
                h(
                  'div',
                  { className: 'expert-card-img-wrap' },
                  h('img', {
                    src: expert.image,
                    alt: expert.name,
                    className: 'expert-card-img',
                    draggable: false,
                  }),
                  h(
                    'div',
                    { className: 'expert-social-stack' },
                    h(
                      'a',
                      { href: '#facebook', className: 'expert-social-link', 'aria-label': 'Facebook' },
                      h(
                        'svg',
                        { viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': 'true' },
                        h('path', {
                          d: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z',
                        })
                      )
                    ),
                    h(
                      'a',
                      { href: '#twitter', className: 'expert-social-link', 'aria-label': 'Twitter' },
                      h(
                        'svg',
                        { viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': 'true' },
                        h('path', {
                          d: 'M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z',
                        })
                      )
                    ),
                    h(
                      'a',
                      { href: '#instagram', className: 'expert-social-link', 'aria-label': 'Instagram' },
                      h(
                        'svg',
                        {
                          viewBox: '0 0 24 24',
                          fill: 'none',
                          stroke: 'currentColor',
                          strokeWidth: '2',
                          'aria-hidden': 'true',
                        },
                        h('rect', { x: '2', y: '2', width: '20', height: '20', rx: '5', ry: '5' }),
                        h('path', { d: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z' }),
                        h('line', { x1: '17.5', y1: '6.5', x2: '17.51', y2: '6.5' })
                      )
                    )
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'expert-share-btn',
                      'aria-label': `Share ${expert.name} profile`,
                    },
                    h(
                      'svg',
                      { viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true' },
                      h('circle', { cx: '18', cy: '5', r: '3', fill: '#111111' }),
                      h('circle', { cx: '6', cy: '12', r: '3', fill: '#111111' }),
                      h('circle', { cx: '18', cy: '19', r: '3', fill: '#111111' }),
                      h('path', {
                        d: 'M8.59 13.51L15.42 17.49M15.41 6.51L8.59 10.49',
                        stroke: '#111111',
                        strokeWidth: '2',
                      })
                    )
                  )
                ),
                h(
                  'div',
                  { className: 'expert-card-body' },
                  h('h3', { className: 'expert-card-name' }, expert.name),
                  h(
                    'p',
                    { className: 'expert-card-role' },
                    h('span', { className: 'expert-role-line' }),
                    expert.role
                  )
                )
              )
            )
          )
        )
      )
    ),
    h(
      'section',
      { className: 'quality-section', id: 'quality' },
      h('img', {
        src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80',
        alt: 'Digital marketing team collaborating on strategy',
        className: 'quality-bg-img',
      }),
      h('div', { className: 'quality-bg-overlay', 'aria-hidden': 'true' }),
      h(
        'div',
        { className: 'quality-container' },
        h(
          'div',
          { className: 'quality-card' },
          h(
            'div',
            { className: 'quality-card-top' },
            h(
              'div',
              { className: 'quality-award-left' },
              h('span', { className: 'quality-w-mark' }, 'W.'),
              h(
                'div',
                { className: 'quality-award-text' },
                h('span', null, 'BEST AWARD WINNER'),
                h('span', null, 'DIGITAL AGENCY')
              )
            ),
            h('img', {
              src: awardWreath,
              alt: 'Award winner laurel wreath',
              className: 'quality-wreath-icon',
            })
          ),
          h(
            'h2',
            { className: 'quality-card-heading' },
            'We Believe In Quality,',
            h('br'),
            'Not Quantity'
          ),
          h(
            'ul',
            { className: 'quality-card-list' },
            h('li', null, '+ Data-Driven SEO'),
            h('li', null, '+ Client Focused'),
            h('li', null, '+ Award Winning')
          ),
          h(
            'a',
            { href: '#services', className: 'quality-discover-wrap' },
            h('span', { className: 'quality-discover-btn' }, 'Discover More'),
            h(
              'span',
              { className: 'quality-discover-arrow', 'aria-hidden': 'true' },
              h(
                'svg',
                { viewBox: '0 0 16 16', fill: 'none' },
                h('path', {
                  d: 'M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5',
                  stroke: 'currentColor',
                  strokeWidth: '2',
                })
              )
            )
          )
        )
      )
    ),
    h(
      'section',
      { className: 'process-section', id: 'process' },
      h('img', {
        src: processGlow,
        alt: '',
        className: 'process-glow-img',
        'aria-hidden': 'true',
      }),
      h('img', {
        src: processCoil,
        alt: '',
        className: 'process-coil-img',
        'aria-hidden': 'true',
      }),
      h(
        'div',
        { className: 'process-container' },
        h(
          'div',
          { className: 'process-header' },
          h(
            'div',
            { className: 'services-eyebrow' },
            h(EyebrowAsterisk),
            h('span', null, 'How It Work')
          ),
          h(
            'h2',
            { className: 'process-heading' },
            'Our standard Working',
            h('br'),
            'Thinking Process'
          )
        ),
        h(
          'div',
          { className: 'process-grid' },
          PROCESS_STEPS.map((item) =>
            h(
              'div',
              {
                key: item.step,
                className: `process-step-col ${item.active ? 'active' : ''}`,
              },
              h('span', { className: 'process-step-label' }, item.step),
              h(
                'div',
                { className: 'process-timeline-row' },
                h('span', { className: 'process-timeline-dot' })
              ),
              h(
                'article',
                { className: 'process-card' },
                h(
                  'div',
                  { className: 'process-card-icon' },
                  h(ProcessIcon, { type: item.icon })
                ),
                h('h3', { className: 'process-card-title' }, item.title),
                h('p', { className: 'process-card-desc' }, item.desc)
              )
            )
          )
        )
      )
    ),
    h(
      'section',
      { className: 'testimonials-section', id: 'testimonials' },
      h(
        'div',
        { className: 'testimonials-container' },
        h(
          'div',
          { className: 'testimonials-header' },
          h(
            'div',
            null,
            h(
              'div',
              { className: 'services-eyebrow' },
              h(EyebrowAsterisk),
              h('span', null, 'Client Testimonials')
            ),
            h(
              'h2',
              { className: 'testimonials-heading' },
              'See Why Our Clients Keep',
              h('br'),
              'Coming Back'
            )
          ),
          h(
            'a',
            { href: '#contact', className: 'hero-learn-btn' },
            h('span', null, 'View More'),
            h(
              'span',
              { className: 'hero-learn-dots', 'aria-hidden': 'true' },
              h('span'),
              h('span'),
              h('span')
            )
          )
        ),
        h(
          'div',
          {
            ref: testimonialsRef,
            className: 'testimonials-slider',
            'aria-label': 'Client testimonials slider',
            onMouseDown: handleTestimonialsMouseDown,
            onMouseUp: handleTestimonialsMouseUpOrLeave,
            onMouseLeave: handleTestimonialsMouseUpOrLeave,
            onMouseMove: handleTestimonialsMouseMove,
          },
          h(
            'div',
            { className: 'testimonials-track' },
            TESTIMONIALS.map((item) =>
              h(
                'article',
                { key: item.name, className: 'testimonial-card' },
                h(
                  'div',
                  { className: 'testimonial-rating' },
                  // h('span', { className: 'testimonial-rating-num' }, item.rating),
                  h(
                    'div',
                    { className: 'testimonial-stars', 'aria-label': `${item.rating} out of 5 stars` },
                    Array.from({ length: 5 }).map((_, idx) => {
                      const isHalf = item.stars && idx === Math.floor(item.stars)
                      if (isHalf) {
                        return h(
                          'svg',
                          { key: idx, viewBox: '0 0 20 20', 'aria-hidden': 'true' },
                          h(
                            'defs',
                            null,
                            h(
                              'linearGradient',
                              { id: `half-star-${item.name.replace(/\s+/g, '-')}` },
                              h('stop', { offset: '50%', stopColor: '#f8d568' }),
                              h('stop', { offset: '50%', stopColor: 'rgba(255,255,255,0.2)' })
                            )
                          ),
                          h('path', {
                            d: 'M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.51L10 14.1l-4.94 2.62.94-5.51-4-3.9 5.53-.8L10 1.5z',
                            fill: `url(#half-star-${item.name.replace(/\s+/g, '-')})`,
                          })
                        )
                      }
                      return h(
                        'svg',
                        { key: idx, viewBox: '0 0 20 20', fill: '#f8d568', 'aria-hidden': 'true' },
                        h('path', {
                          d: 'M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.51L10 14.1l-4.94 2.62.94-5.51-4-3.9 5.53-.8L10 1.5z',
                        })
                      )
                    })
                  )
                ),
                h('p', { className: 'testimonial-text' }, item.text),
                h('div', { className: 'testimonial-divider' }),
                h(
                  'div',
                  { className: 'testimonial-footer' },
                  h(
                    'div',
                    { className: 'testimonial-author' },
                    h('img', {
                      src: item.avatar,
                      alt: item.name,
                      className: 'testimonial-avatar',
                      draggable: false,
                    }),
                    h(
                      'div',
                      null,
                      h('h3', { className: 'testimonial-name' }, item.name),
                      h('p', { className: 'testimonial-role' }, item.role)
                    )
                  ),
                  h('img', {
                    src: testimonialQuote,
                    alt: '',
                    className: 'testimonial-quote-icon',
                    'aria-hidden': 'true',
                  })
                )
              )
            )
          )
        )
      )
    )
  )
}

export default HomePage
