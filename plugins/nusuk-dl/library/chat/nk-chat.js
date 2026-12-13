/* NusukChat v2.0 — code port of Figma "💬 Chat UI" (file b2JRq5iuFo8rvl354ggpjR).
   Depends on: React 18, NDL (tokens.css, components/bundle.css, components/bundle.js).
   Every component carries data-figma="<node id>" so QA can trace it back to Figma. */
(function () {
  var h = React.createElement, F = React.Fragment, N = window.NDL;
  if (!N) { console.error('NusukChat: load NDL (components/bundle.js) first'); return; }

  /* ---------- Exact SVGs exported from the Figma file (Hugeicons via 🎨 Icons) ---------- */
  var SVG = {
    copy: '<svg viewBox="0 0 17.916 17.915" fill="none" aria-hidden="true"><path fill="currentColor" d="M11.46 0.00585994C12.7248 0.00693403 13.75 1.03294 13.75 2.29785V5.83594L15.626 5.83789C16.891 5.83878 17.916 6.8649 17.916 8.12988V15.623C17.916 16.8886 16.8905 17.9149 15.625 17.915H8.125C6.85935 17.915 5.83301 16.8887 5.83301 15.623V13.748H2.29102C1.02557 13.7479 9.97168e-05 12.7225 0 11.457V2.29102C0.000176895 1.02489 1.0268 -0.000882645 2.29297 5.69924e-07L11.46 0.00585994ZM8.125 7.08301C7.5496 7.08282 7.08301 7.54955 7.08301 8.125V15.623C7.08301 16.1983 7.5497 16.665 8.125 16.665H15.625C16.2001 16.6649 16.666 16.1982 16.666 15.623V8.12988C16.666 7.55491 16.2 7.0883 15.625 7.08789L8.125 7.08301ZM2.29199 1.25C1.71656 1.24964 1.25018 1.71561 1.25 2.29102V11.457C1.2501 12.0321 1.71593 12.4979 2.29102 12.498H5.83301V8.125C5.83301 6.85882 6.85984 5.83229 8.12598 5.83301L12.5 5.83496V2.29785C12.5 1.72292 12.0339 1.2564 11.459 1.25586L2.29199 1.25Z"/></svg>',
    up: '<svg viewBox="0 0 17.9162 15.416" fill="none" aria-hidden="true"><path fill="currentColor" d="M10.5547 0C10.7217 5.39338e-05 10.8817 0.0667434 10.999 0.185547L11.0586 0.245117C12.4439 1.64739 12.8312 3.76554 12.0371 5.57422L11.9229 5.83301H15.6436C17.2181 5.83313 18.2996 7.40068 17.7881 8.87988L16.0596 13.8799C15.7426 14.7963 14.8841 15.416 13.9141 15.416H1.45801C0.652599 15.416 7.83738e-06 14.7634 0 13.958V7.29102C0.000175916 6.48575 0.652701 5.83301 1.45801 5.83301H4.53027L10.1104 0.185547C10.2278 0.0668031 10.3877 -3.47526e-07 10.5547 0ZM1.45801 7.08301C1.34306 7.08301 1.25018 7.17611 1.25 7.29102V13.958C1.25001 14.0731 1.34295 14.166 1.45801 14.166H4.16602V7.08301H1.45801ZM5.41602 6.71484V14.166H13.9141C14.3434 14.166 14.7326 13.8911 14.8779 13.4707L16.6064 8.4707C16.8442 7.78282 16.3373 7.08313 15.6436 7.08301H10.9658C10.7549 7.0829 10.5577 6.97644 10.4424 6.7998C10.3271 6.62322 10.3089 6.40014 10.3936 6.20703L10.8926 5.07129C11.4064 3.90053 11.2516 2.55655 10.5244 1.54492L5.41602 6.71484Z"/></svg>',
    down: '<svg viewBox="0 0 17.9162 15.416" fill="none" aria-hidden="true"><path fill="currentColor" d="M13.9141 0C14.8841 0 15.7426 0.619695 16.0596 1.53613L17.7881 6.53613C18.2996 8.01534 17.2181 9.58289 15.6436 9.58301H11.9229L12.0371 9.8418C12.8312 11.6505 12.4439 13.7686 11.0586 15.1709L10.999 15.2305C10.8817 15.3493 10.7217 15.416 10.5547 15.416C10.3877 15.416 10.2278 15.3492 10.1104 15.2305L4.53027 9.58301H1.45801C0.652701 9.58301 0.000176045 8.93026 0 8.125V1.45801C7.65485e-06 0.652602 0.652599 3.22857e-06 1.45801 0H13.9141ZM5.41602 8.70117L10.5244 13.8711C11.2516 12.8595 11.4064 11.5155 10.8926 10.3447L10.3936 9.20898C10.3089 9.01587 10.3271 8.79279 10.4424 8.61621C10.5577 8.43958 10.7549 8.33311 10.9658 8.33301H15.6436C16.3373 8.33289 16.8442 7.63319 16.6064 6.94531L14.8779 1.94531C14.7326 1.52493 14.3434 1.25 13.9141 1.25H5.41602V8.70117ZM1.45801 1.25C1.34295 1.25 1.25001 1.34295 1.25 1.45801V8.125C1.25018 8.23991 1.34306 8.33301 1.45801 8.33301H4.16602V1.25H1.45801Z"/></svg>',
    edit: '<svg viewBox="0 0 14.334 14.0575" fill="none" aria-hidden="true"><path fill="currentColor" d="M13.834 13.0576C14.11 13.0578 14.334 13.2816 14.334 13.5576C14.3338 13.8335 14.1098 14.0574 13.834 14.0576H8.5C8.22414 14.0574 8.00022 13.8335 8 13.5576C8 13.2816 8.22401 13.0578 8.5 13.0576H13.834ZM9.00781 0.341797C9.46342 -0.113841 10.2026 -0.113825 10.6582 0.341797L13.7148 3.39844C14.1705 3.85405 14.1705 4.59322 13.7148 5.04883L4.85352 13.9111C4.75983 14.0048 4.63245 14.0566 4.5 14.0566H0.5C0.224007 14.0565 0 13.8327 0 13.5566V9.55664C0.000121471 9.4242 0.0528316 9.29678 0.146484 9.20313L9.00781 0.341797ZM1 9.76465V13.0566H4.29297L10.459 6.88965L7.16602 3.59668L1 9.76465ZM9.95117 1.04883C9.88608 0.983739 9.77993 0.983737 9.71484 1.04883L7.87305 2.88965L11.166 6.18262L13.0078 4.3418C13.0729 4.27671 13.0729 4.17056 13.0078 4.10547L9.95117 1.04883Z"/></svg>',
    user: '<svg viewBox="0 0 9.23633 10.292" fill="none" aria-hidden="true"><path fill="currentColor" d="M5.14648 5.80566C7.40527 5.80578 9.23615 7.63673 9.23633 9.89551C9.23633 10.1141 9.05938 10.2919 8.84082 10.292H0.396484C0.177872 10.292 0 10.1141 0 9.89551C0.000176095 7.63666 1.83193 5.80566 4.09082 5.80566H5.14648ZM4.09082 6.59766C2.40301 6.59766 1.01098 7.86485 0.81543 9.5H8.4209C8.22533 7.86495 6.83418 6.59776 5.14648 6.59766H4.09082ZM4.61816 0C6.00268 0 7.12494 1.12234 7.125 2.50684C7.125 3.89138 6.00271 5.01367 4.61816 5.01367C3.23377 5.0135 2.11133 3.89127 2.11133 2.50684C2.11139 1.12245 3.2338 0.000175909 4.61816 0ZM4.61816 0.791992C3.67103 0.792168 2.90338 1.55967 2.90332 2.50684C2.90332 3.45405 3.67099 4.22248 4.61816 4.22266C5.56549 4.22266 6.33398 3.45416 6.33398 2.50684C6.33393 1.55956 5.56545 0.791992 4.61816 0.791992Z"/></svg>',
    chipArrow: '<svg viewBox="0 0 11.667 7.66594" fill="none" aria-hidden="true"><path fill="currentColor" d="M3.47949 0.146484C3.67476 -0.048777 3.99126 -0.0487785 4.18652 0.146484C4.38172 0.341753 4.38176 0.658276 4.18652 0.853516L1.70703 3.33301H11.167C11.4429 3.33326 11.6669 3.5571 11.667 3.83301C11.667 4.109 11.4429 4.33276 11.167 4.33301H1.70703L4.18652 6.8125C4.38176 7.00774 4.3817 7.32426 4.18652 7.51953C3.99126 7.71479 3.67475 7.71479 3.47949 7.51953L0.146484 4.18652C-0.0487757 3.99126 -0.048778 3.67475 0.146484 3.47949L3.47949 0.146484Z"/></svg>',
  };
  /* Bilal — the Nusuk companion character (renamed 13 Dec 2026). DL source: 🧑‍🚀 Nusuk Companion (YGxfKOOJZt2WjLGE0AaAnZ) › Bilal 72465:49 and Bilal Messages 72526:538.
     Code names stay Bot / BotNote for compatibility; NusukChat.Bilal and NusukChat.BilalNote are the same components. */
  var CHARACTER = { en: 'Bilal', ar: 'بلال', file: 'YGxfKOOJZt2WjLGE0AaAnZ', set: '72465:49', messages: '72526:538', eyes: '72465:56', eye: '72492:65', bg: '72494:1237' };
  var C_LOC = { value: 'makkah' };  /* app-wide default: set NusukChat.setLocation('madinah') when the pilgrim is in Madinah */
  function Svg(k, cls) { return h('span', { className: cls || 'nkc-svg', style: { display: 'inline-grid', placeItems: 'center' }, dangerouslySetInnerHTML: { __html: SVG[k] } }); }
  function Ic(name, size) { return h(N.Icon, { name: name, size: size }); }
  var LANG = { v: 'ar' };
  function tl(ar, en) { return LANG.v === 'en' ? en : ar; }
  function now() { return tl('02:22 م', '2:22 PM'); }

  /* ---------- Atoms ---------- */
  /* ---------- Nusuk Bot (Figma component set 80559:28819) ----------
     location: 'makkah' (gold hexagon, 80559:28820) | 'madinah' (green dome, 80559:28823)
     Eyes: _Eyes component set 80559:28826, 7 frames. Prototype (read from Figma reactions):
       frame 1 --AFTER_TIMEOUT 300ms--> 2 --ON_CLICK--> 3 --> 4 --> 5 --> 6 --> 7 (end). Transitions: instant.
     motion: 'live' (default since v2.3.0: follows the pointer, idle glances + blinks; see EyeEngine) | 'prototype' (exactly as Figma) | 'sequence' (AI Generated: auto-plays 1→7 at the same 300ms) | 'static' */
  var EYES = [
    [30, 'M4 12.0864C4 18.3976 5.99223 23.5138 8.44978 23.5138C10.9073 23.5138 12.8996 18.3976 12.8996 12.0864C12.8996 5.77518 10.9073 0.658936 8.44978 0.658936C5.99223 0.658936 4 5.77518 4 12.0864Z', 'M22.7308 17.9136C22.7308 24.2248 26.0967 29.3411 30.2488 29.3411C34.4008 29.3411 37.7667 24.2248 37.7667 17.9136C37.7667 11.6024 34.4008 6.48617 30.2488 6.48617C26.0967 6.48617 22.7308 11.6024 22.7308 17.9136Z'],
    [30, 'M4 13.6844C4 15.7192 6.68392 17.3687 9.9947 17.3687C13.3055 17.3687 15.9894 15.7192 15.9894 13.6844C15.9894 11.6495 13.3055 10 9.9947 10C6.68392 10 4 11.6495 4 13.6844Z', 'M28.7308 15.5633C28.7308 17.5981 32.0967 19.2476 36.2488 19.2476C40.4008 19.2476 43.7667 17.5981 43.7667 15.5633C43.7667 13.5285 40.4008 11.8789 36.2488 11.8789C32.0967 11.8789 28.7308 13.5285 28.7308 15.5633Z'],
    [29, 'M4 14.2757C4 14.4279 6.68392 14.5514 9.9947 14.5514C13.3055 14.5514 15.9894 14.4279 15.9894 14.2757C15.9894 14.1234 13.3055 14 9.9947 14C6.68392 14 4 14.1234 4 14.2757Z', 'M28.7308 14.4163C28.7308 14.5685 32.0967 14.692 36.2488 14.692C40.4008 14.692 43.7667 14.5685 43.7667 14.4163C43.7667 14.264 40.4008 14.1406 36.2488 14.1406C32.0967 14.1406 28.7308 14.264 28.7308 14.4163Z'],
    [29, 'M45.9459 14.4274C45.9459 20.7387 49.3118 25.8549 53.4638 25.8549C57.6159 25.8549 60.9818 20.7387 60.9818 14.4274C60.9818 8.11624 57.6159 3 53.4638 3C49.3118 3 45.9459 8.11624 45.9459 14.4274Z', 'M19.0183 14.4274C19.0183 20.7387 22.3842 25.8549 26.5363 25.8549C30.6883 25.8549 34.0542 20.7387 34.0542 14.4274C34.0542 8.11624 30.6883 3 26.5363 3C22.3842 3 19.0183 8.11624 19.0183 14.4274Z'],
    [29, 'M75.9999 14.2757C75.9999 14.4279 73.316 14.5514 70.0052 14.5514C66.6944 14.5514 64.0105 14.4279 64.0105 14.2757C64.0105 14.1234 66.6944 14 70.0052 14C73.316 14 75.9999 14.1234 75.9999 14.2757Z', 'M51.2691 14.4163C51.2691 14.5685 47.9032 14.692 43.7511 14.692C39.5991 14.692 36.2332 14.5685 36.2332 14.4163C36.2332 14.264 39.5991 14.1406 43.7511 14.1406C47.9032 14.1406 51.2691 14.264 51.2691 14.4163Z'],
    [30, 'M75.9999 13.6844C75.9999 15.7192 73.316 17.3687 70.0052 17.3687C66.6944 17.3687 64.0105 15.7192 64.0105 13.6844C64.0105 11.6495 66.6944 10 70.0052 10C73.316 10 75.9999 11.6495 75.9999 13.6844Z', 'M51.2691 15.5633C51.2691 17.5981 47.9032 19.2476 43.7511 19.2476C39.5991 19.2476 36.2332 17.5981 36.2332 15.5633C36.2332 13.5285 39.5991 11.8789 43.7511 11.8789C47.9032 11.8789 51.2691 13.5285 51.2691 15.5633Z'],
    [29, 'M76 11.4274C76 17.7387 74.0078 22.8549 71.5502 22.8549C69.0927 22.8549 67.1005 17.7387 67.1005 11.4274C67.1005 5.11624 69.0927 0 71.5502 0C74.0078 0 76 5.11624 76 11.4274Z', 'M57.2692 17.2547C57.2692 23.5659 53.9033 28.6821 49.7512 28.6821C45.5992 28.6821 42.2333 23.5659 42.2333 17.2547C42.2333 10.9435 45.5992 5.82723 49.7512 5.82723C53.9033 5.82723 57.2692 10.9435 57.2692 17.2547Z']
  ];
  var EYE_NODES = ['80559:28827', '80559:28829', '80559:28831', '80559:28833', '80559:28835', '80559:28837', '80559:28839'];
  var BODY = {
    makkah: { node: '80559:28820', vb: '0 0 80 92', box: { top: '-1.11%', height: '102.22%' }, eyes: { top: '41.11%', left: '-1.25%', w: '100%', h: '33.33%' },
      path: 'M40 0L0 23V69L40 92L80 69V23L40 0Z', grad: function (id) { return '<linearGradient id="' + id + '" x1="-18.2608" y1="10.3173" x2="39.6839" y2="92.484" gradientUnits="userSpaceOnUse"><stop offset="0.329613" style="stop-color:var(--nkc-bot-makkah-a)"/><stop offset="1" style="stop-color:var(--nkc-bot-makkah-b);stop-opacity:0"/></linearGradient>'; } },
    madinah: { node: '80559:28823', vb: '0 0 80 82', box: { top: '2.46%', height: '90.99%' }, eyes: { top: '39.6%', left: '-0.03%', w: '100%', h: '33.34%' },
      path: 'M42.9746 1.40572C41.4344 -0.468562 38.5656 -0.468561 37.0254 1.40572C34.8344 4.07201 32.0469 6.18547 28.8881 7.57531L22.0989 10.5625C8.66939 16.4714 0 29.7573 0 44.4293V65.2859L20.3896 76.755C32.5661 83.6043 47.4339 83.6043 59.6105 76.755L80 65.2859V44.4293C80 29.7573 71.3306 16.4714 57.9011 10.5625L51.1119 7.57531C47.9531 6.18547 45.1656 4.07201 42.9746 1.40572Z',
      grad: function (id) { return '<radialGradient id="' + id + '" cx="0" cy="0" r="1" gradientTransform="matrix(12.4306 85.1574 87.4055 -12.1109 27.57 2.62852)" gradientUnits="userSpaceOnUse"><stop offset="0.161435" style="stop-color:var(--nkc-bot-madinah-a)"/><stop offset="0.86903" style="stop-color:var(--nkc-bot-madinah-b);stop-opacity:0"/></radialGradient>'; } },
    /* Type=Muslim (Nusuk Companion 72465:97, Figma 6 Dec 2026): 8-point star, corner 4, inner radius 0.77, 91.66 square centred on the 80x90 frame; Surface/Longing (Court Fabrics lavender) linear gradient to 0 */
    muslim: { node: '72465:97', vb: '0 0 89.2214 89.2235', box: { top: '0.12%', height: '99.13%', left: '-5.76%', width: '111.53%' }, eyes: { top: '39.6%', left: '0%', w: '100%', h: '33.33%' },
      path: 'M41.8117 1.5232C43.3669 0 45.8545 0 47.4096 1.5232L56.9658 10.8833C57.7032 11.6055 58.6912 12.0148 59.7233 12.0255L73.099 12.1643C75.2757 12.1869 77.0347 13.9459 77.0573 16.1226L77.1961 29.4988C77.2068 30.5309 77.616 31.5188 78.3382 32.2562L87.6984 41.8128C89.2214 43.3679 89.2214 45.8555 87.6984 47.4106L78.3382 56.9672C77.616 57.7045 77.2068 58.6925 77.1961 59.7245L77.0573 73.1008C77.0347 75.2774 75.2757 77.0364 73.099 77.059L59.7233 77.1979C58.6912 77.2086 57.7032 77.6178 56.9658 78.3405L47.4096 87.7005C45.8545 89.2235 43.3669 89.2235 41.8117 87.7005L32.2555 78.3405C31.5182 77.6178 30.5302 77.2086 29.4981 77.1979L16.1224 77.059C13.9457 77.0364 12.1867 75.2774 12.1641 73.1008L12.0253 59.7245C12.0146 58.6925 11.6053 57.7045 10.8832 56.9672L1.5231 47.4106C0 45.8555 0 43.3679 1.5231 41.8128L10.8832 32.2562C11.6053 31.5188 12.0146 30.5309 12.0253 29.4988L12.1641 16.1226C12.1867 13.9459 13.9457 12.1869 16.1224 12.1643L29.4981 12.0255C30.5302 12.0148 31.5182 11.6055 32.2555 10.8833L41.8117 1.5232Z',
      grad: function (id) { return '<linearGradient id="' + id + '" x1="102.418" y1="9.061" x2="44.609" y2="90.701" gradientUnits="userSpaceOnUse"><stop offset="0.329613" style="stop-color:var(--nkc-bot-muslim-a)"/><stop offset="1" style="stop-color:var(--nkc-bot-muslim-b);stop-opacity:0"/></linearGradient>'; } }
  };
  /* Companion expressions — 🧑‍🚀 Nusuk Companion › _Eyes (YGxfKOOJZt2WjLGE0AaAnZ, 72465:56), in the 80×30 eye box; static, set with Bot expression */
  var EXPR = {
    'neutral-left': ['72465:57', 'M41.22 16.84C41.22 23.15 37.85 28.26 33.7 28.26C29.55 28.26 26.18 23.15 26.18 16.84C26.18 10.52 29.55 5.41 33.7 5.41C37.85 5.41 41.22 10.52 41.22 16.84Z', 'M18.08 10.93C18.08 17.24 16.09 22.35 13.63 22.35C11.17 22.35 9.18 17.24 9.18 10.93C9.18 4.62 11.17 -0.5 13.63 -0.5C16.09 -0.5 18.08 4.62 18.08 10.93Z'],
    'neutral-front': ['72493:285', 'M33.54 12C33.54 18.31 30.17 23.42 26.02 23.42C21.87 23.42 18.5 18.31 18.5 12C18.5 5.69 21.87 0.57 26.02 0.57C30.17 0.57 33.54 5.69 33.54 12Z', 'M59.54 12C59.54 18.31 56.17 23.42 52.02 23.42C47.87 23.42 44.5 18.31 44.5 12C44.5 5.69 47.87 0.57 52.02 0.57C56.17 0.57 59.54 5.69 59.54 12Z'],
    'neutral-right': ['72493:280', 'M54.21 16.84C54.21 23.15 50.85 28.26 46.7 28.26C42.54 28.26 39.18 23.15 39.18 16.84C39.18 10.52 42.54 5.41 46.7 5.41C50.85 5.41 54.21 10.52 54.21 16.84Z', 'M71.08 10.93C71.08 17.24 69.09 22.35 66.63 22.35C64.17 22.35 62.18 17.24 62.18 10.93C62.18 4.62 64.17 -0.5 66.63 -0.5C69.09 -0.5 71.08 4.62 71.08 10.93Z'],
    'smile-left': ['72494:1384', 'M39.6 12.57C41 12.57 42.17 11.41 41.82 10.06C41.37 8.35 40.48 6.77 39.21 5.5C37.34 3.62 34.79 2.57 32.14 2.57C29.49 2.57 26.94 3.62 25.07 5.5C23.8 6.77 22.9 8.35 22.46 10.06C22.11 11.41 23.28 12.57 24.68 12.57C26.08 12.57 27.17 11.36 27.86 10.14C28.08 9.76 28.35 9.4 28.66 9.09C29.58 8.17 30.83 7.65 32.14 7.65C33.44 7.65 34.7 8.17 35.62 9.09C35.93 9.4 36.2 9.76 36.42 10.14C37.11 11.36 38.2 12.57 39.6 12.57Z', 'M14.33 12.57C15.05 12.57 15.65 11.41 15.47 10.06C15.24 8.35 14.78 6.77 14.13 5.5C13.16 3.62 11.86 2.57 10.5 2.57C9.14 2.57 7.83 3.62 6.87 5.5C6.22 6.77 5.76 8.35 5.53 10.06C5.35 11.41 5.95 12.57 6.67 12.57C7.39 12.57 7.95 11.36 8.3 10.14C8.41 9.76 8.55 9.4 8.71 9.09C9.19 8.17 9.83 7.65 10.5 7.65C11.17 7.65 11.81 8.17 12.28 9.09C12.44 9.4 12.58 9.76 12.69 10.14C13.05 11.36 13.61 12.57 14.33 12.57Z'],
    'smile-front': ['72493:474', 'M33.72 10.57C35.12 10.57 36.29 9.41 35.94 8.06C35.5 6.35 34.6 4.77 33.33 3.5C31.46 1.62 28.91 0.57 26.26 0.57C23.61 0.57 21.06 1.62 19.19 3.5C17.92 4.77 17.03 6.35 16.58 8.06C16.23 9.41 17.4 10.57 18.8 10.57C20.2 10.57 21.29 9.36 21.98 8.14C22.2 7.76 22.47 7.4 22.78 7.09C23.7 6.17 24.96 5.65 26.26 5.65C27.57 5.65 28.82 6.17 29.74 7.09C30.05 7.4 30.32 7.76 30.54 8.14C31.23 9.36 32.32 10.57 33.72 10.57Z', 'M61.21 10.57C62.61 10.57 63.78 9.41 63.42 8.06C62.98 6.35 62.09 4.77 60.82 3.5C58.94 1.62 56.4 0.57 53.75 0.57C51.09 0.57 48.55 1.62 46.67 3.5C45.4 4.77 44.51 6.35 44.07 8.06C43.71 9.41 44.88 10.57 46.29 10.57C47.69 10.57 48.77 9.36 49.47 8.14C49.68 7.76 49.95 7.4 50.27 7.09C51.19 6.17 52.44 5.65 53.75 5.65C55.05 5.65 56.3 6.17 57.22 7.09C57.54 7.4 57.81 7.76 58.02 8.14C58.72 9.36 59.8 10.57 61.21 10.57Z'],
    'smile-right': ['72494:1368', 'M55.72 12.57C57.12 12.57 58.29 11.41 57.94 10.06C57.49 8.35 56.6 6.77 55.33 5.5C53.45 3.62 50.91 2.57 48.26 2.57C45.61 2.57 43.06 3.62 41.19 5.5C39.92 6.77 39.02 8.35 38.58 10.06C38.23 11.41 39.39 12.57 40.8 12.57C42.2 12.57 43.29 11.36 43.98 10.14C44.2 9.76 44.46 9.4 44.78 9.09C45.7 8.17 46.95 7.65 48.26 7.65C49.56 7.65 50.81 8.17 51.74 9.09C52.05 9.4 52.32 9.76 52.54 10.14C53.23 11.36 54.31 12.57 55.72 12.57Z', 'M73.83 12.57C74.55 12.57 75.15 11.41 74.97 10.06C74.74 8.35 74.28 6.77 73.63 5.5C72.67 3.62 71.36 2.57 70 2.57C68.64 2.57 67.33 3.62 66.37 5.5C65.72 6.77 65.26 8.35 65.03 10.06C64.85 11.41 65.45 12.57 66.17 12.57C66.89 12.57 67.45 11.36 67.8 10.14C67.92 9.76 68.05 9.4 68.21 9.09C68.69 8.17 69.33 7.65 70 7.65C70.67 7.65 71.31 8.17 71.79 9.09C71.95 9.4 72.08 9.76 72.2 10.14C72.55 11.36 73.11 12.57 73.83 12.57Z'],
    'calm-front': ['72537:852', 'M33.72 3.57C35.12 3.57 36.29 4.72 35.94 6.08C35.5 7.79 34.6 9.37 33.33 10.64C31.46 12.51 28.91 13.57 26.26 13.57C23.61 13.57 21.06 12.51 19.19 10.64C17.92 9.37 17.03 7.79 16.58 6.08C16.23 4.72 17.4 3.57 18.8 3.57C20.2 3.57 21.29 4.78 21.98 6C22.2 6.38 22.47 6.73 22.78 7.05C23.7 7.97 24.96 8.49 26.26 8.49C27.57 8.49 28.82 7.97 29.74 7.05C30.05 6.73 30.32 6.38 30.54 6C31.23 4.78 32.32 3.57 33.72 3.57Z', 'M61.21 3.57C62.61 3.57 63.78 4.72 63.42 6.08C62.98 7.79 62.09 9.37 60.82 10.64C58.94 12.51 56.4 13.57 53.75 13.57C51.09 13.57 48.55 12.51 46.67 10.64C45.4 9.37 44.51 7.79 44.07 6.08C43.71 4.72 44.88 3.57 46.29 3.57C47.69 3.57 48.77 4.78 49.47 6C49.68 6.38 49.95 6.73 50.27 7.05C51.19 7.97 52.44 8.49 53.75 8.49C55.05 8.49 56.3 7.97 57.22 7.05C57.54 6.73 57.81 6.38 58.02 6C58.72 4.78 59.8 3.57 61.21 3.57Z'],
    'calm-right': ['72537:862', 'M55.72 2.57C57.12 2.57 58.29 3.72 57.94 5.08C57.49 6.79 56.6 8.37 55.33 9.64C53.45 11.51 50.91 12.57 48.26 12.57C45.61 12.57 43.06 11.51 41.19 9.64C39.92 8.37 39.02 6.79 38.58 5.08C38.23 3.72 39.39 2.57 40.8 2.57C42.2 2.57 43.29 3.78 43.98 5C44.2 5.38 44.46 5.73 44.78 6.05C45.7 6.97 46.95 7.49 48.26 7.49C49.56 7.49 50.81 6.97 51.74 6.05C52.05 5.73 52.32 5.38 52.54 5C53.23 3.78 54.31 2.57 55.72 2.57Z', 'M73.83 2.57C74.55 2.57 75.15 3.72 74.97 5.08C74.74 6.79 74.28 8.37 73.63 9.64C72.67 11.51 71.36 12.57 70 12.57C68.64 12.57 67.33 11.51 66.37 9.64C65.72 8.37 65.26 6.79 65.03 5.08C64.85 3.72 65.45 2.57 66.17 2.57C66.89 2.57 67.45 3.78 67.8 5C67.92 5.38 68.05 5.73 68.21 6.05C68.69 6.97 69.33 7.49 70 7.49C70.67 7.49 71.31 6.97 71.79 6.05C71.95 5.73 72.08 5.38 72.2 5C72.55 3.78 73.11 2.57 73.83 2.57Z'],
    'unsure-left': ['72494:1445', 'M34.8 5.22C36.18 7.29 37.04 10.17 37.04 13.35C37.04 19.67 33.67 24.79 29.51 24.79C25.36 24.79 21.99 19.67 21.99 13.35C21.99 11.01 22.45 8.84 23.25 7.03C24.17 7.16 25.12 7.23 26.08 7.23C29.26 7.23 32.24 6.5 34.8 5.22Z', 'M8.32 4.94C9.34 7.03 9.99 10.15 9.99 13.63C9.99 19.95 7.86 25.07 5.24 25.07C2.61 25.06 0.49 19.95 0.49 13.63C0.49 11.3 0.78 9.14 1.27 7.33C3.86 6.98 6.26 6.15 8.32 4.94Z'],
    'unsure-front': ['72493:715', 'M30.29 5.21C31.67 7.28 32.53 10.16 32.53 13.35C32.53 19.66 29.16 24.78 25.01 24.78C20.85 24.78 17.49 19.66 17.49 13.35C17.49 11.01 17.95 8.84 18.74 7.02C19.66 7.16 20.61 7.22 21.58 7.22C24.76 7.22 27.74 6.49 30.29 5.21Z', 'M47.37 4.79C50.23 6.59 53.77 7.65 57.6 7.65C57.86 7.65 58.12 7.64 58.37 7.63C59.11 9.4 59.55 11.51 59.55 13.77C59.55 20.08 56.18 25.2 52.03 25.2C47.87 25.2 44.5 20.08 44.5 13.77C44.5 10.13 45.63 6.88 47.37 4.79Z'],
    'unsure-right': ['72494:1430', 'M56.29 5.22C57.67 7.29 58.53 10.17 58.53 13.35C58.53 19.67 55.16 24.79 51.01 24.79C46.85 24.79 43.49 19.67 43.49 13.35C43.49 11.01 43.95 8.84 44.74 7.03C45.66 7.16 46.61 7.23 47.58 7.23C50.76 7.23 53.74 6.5 56.29 5.22Z', 'M78.34 4.94C79.36 7.03 80.01 10.15 80.01 13.63C80.01 19.95 77.88 25.07 75.25 25.07C72.63 25.06 70.5 19.95 70.5 13.63C70.5 11.3 70.79 9.14 71.29 7.33C73.88 6.98 76.27 6.15 78.34 4.94Z'],
    'expression10': ['72494:1238', 'M38.17 15C38.17 21.31 34.8 26.43 30.65 26.43C26.5 26.43 23.13 21.31 23.13 15C23.13 8.69 26.5 3.57 30.65 3.57C34.8 3.57 38.17 8.69 38.17 15Z', 'M48.2 4.8C51.06 6.59 54.6 7.66 58.42 7.66C58.68 7.66 58.94 7.65 59.19 7.64C59.94 9.41 60.37 11.52 60.37 13.77C60.37 20.08 57 25.2 52.85 25.2C48.7 25.2 45.33 20.08 45.33 13.77C45.33 10.13 46.46 6.89 48.2 4.8Z'],
    'thinking-right': ['72495:1474', 'M54.7 6.36C57.34 6.36 59.62 10.04 60.71 15.37C61.29 18.22 58.95 20.63 56.12 21.26C53.87 21.75 51.75 22.52 49.8 23.5C49 23.91 48 23.38 48 22.48C48 13.58 51 6.36 54.7 6.36Z', 'M68.99 3.64C70.57 3.64 71.93 5.83 72.58 9.01C72.92 10.7 71.53 12.14 69.84 12.52C68.5 12.81 67.23 13.27 66.07 13.86C65.59 14.1 65 13.79 65 13.25C65 7.94 66.79 3.64 68.99 3.64Z'],
    'look-down': ['72493:297', 'M21.5 28C21.5 24.13 24.63 21 28.5 21C32.37 21 35.5 24.13 35.5 28C35.5 31.87 32.37 35 28.5 35C24.63 35 21.5 31.87 21.5 28Z', 'M44.5 28C44.5 24.13 47.63 21 51.5 21C55.37 21 58.5 24.13 58.5 28C58.5 31.87 55.37 35 51.5 35C47.63 35 44.5 31.87 44.5 28Z'],
    'look-up': ['72493:302', 'M21.5 -4C21.5 -7.87 24.63 -11 28.5 -11C32.37 -11 35.5 -7.87 35.5 -4C35.5 -0.13 32.37 3 28.5 3C24.63 3 21.5 -0.13 21.5 -4Z', 'M44.5 -4C44.5 -7.87 47.63 -11 51.5 -11C55.37 -11 58.5 -7.87 58.5 -4C58.5 -0.13 55.37 3 51.5 3C47.63 3 44.5 -0.13 44.5 -4Z'],
    'look-up-right': ['72537:887', 'M34.5 4C34.5 0.13 37.63 -3 41.5 -3C45.37 -3 48.5 0.13 48.5 4C48.5 7.87 45.37 11 41.5 11C37.63 11 34.5 7.87 34.5 4Z', 'M58.5 0C58.5 -3.87 61.63 -7 65.5 -7C69.37 -7 72.5 -3.87 72.5 0C72.5 3.87 69.37 7 65.5 7C61.63 7 58.5 3.87 58.5 0Z']
  };
  /* ---------- Live eyes engine (v2.3.0) ----------
     One shared requestAnimationFrame loop + one passive pointermove listener for every Bot on the page.
     Geometry is interpolated from the Figma _Eyes frames: 1 = look left, 4 = centre, 7 = look right (80×30 eye box).
     - Pointer moved in the last 1.6 s → eyes follow it (screen direction, corrected for mirrored bots).
     - Idle → random, eased glances every 1.2–3.6 s, plus natural blinks every 2.6–6 s (12% double blink).
     - Only bots on screen are animated (IntersectionObserver); the loop sleeps when nothing moves, stops when the tab is hidden.
     - prefers-reduced-motion → eyes hold the centre frame, no loop. */
  var GAZE = { // [cx, cy, rx] for eye A (screen-left) and eye B; ry = 11.43 open
    L: [[8.45, 12.09, 4.45], [30.25, 17.91, 7.52]],
    C: [[26.54, 14.43, 7.52], [53.46, 14.43, 7.52]],
    R: [[49.75, 17.25, 7.52], [71.55, 11.43, 4.45]]
  };
  var RY = 11.43;
  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function eyeAt(i, g, gy) { // g in [-1,1]
    var c = GAZE.C[i], s = g < 0 ? GAZE.L[i] : GAZE.R[i], t = Math.abs(g);
    t = t * t * (3 - 2 * t); // smoothstep: keeps the centre calm, ends match Figma frames 1 / 7 exactly
    return [lerp(c[0], s[0], t), lerp(c[1], s[1], t) + gy * 2.6, lerp(c[2], s[2], t)];
  }
  var EyeEngine = (function () {
    var all = new Set(), vis = new Set(), io = null, raf = 0, sleepT = 0, last = 0, started = false;
    var ptr = { x: 0, y: 0, t: -1e9 };
    function rnd(a, b) { return a + Math.random() * (b - a); }
    function now() { return performance.now(); }
    function newGlance(it, t) {
      var r = Math.random();
      it.tx = r < 0.35 ? rnd(-0.15, 0.15) : rnd(-1, 1);           // centre-weighted
      it.ty = rnd(-0.55, 0.45);
      it.nextGlance = t + rnd(1200, 3600);
    }
    function scheduleBlink(it, t) { it.nextBlink = t + rnd(2600, 6000); }
    function start() {
      if (started) return; started = true;
      var onP = function (e) { ptr.x = e.clientX; ptr.y = e.clientY; ptr.t = now(); kick(); };
      window.addEventListener('pointermove', onP, { passive: true }); window.addEventListener('pointerdown', onP, { passive: true });
      document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else kick(); });
      if ('IntersectionObserver' in window) io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { var it = e.target.__nkcEye; if (!it) return; if (e.isIntersecting) vis.add(it); else vis.delete(it); });
        kick();
      }, { rootMargin: '40px' });
    }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; clearTimeout(sleepT); }
    function kick() { clearTimeout(sleepT); if (!raf && !document.hidden && vis.size) { last = now(); raf = requestAnimationFrame(loop); } }
    function loop(t) {
      raf = 0;
      var dt = Math.min(0.05, (t - last) / 1000); last = t;
      var following = t - ptr.t < 1600, active = false, wake = Infinity;
      // read phase (layout reads before any write)
      if (following) vis.forEach(function (it) { it.rect = it.el.getBoundingClientRect(); });
      vis.forEach(function (it) {
        if (following && it.rect) {
          var cx = it.rect.left + it.rect.width / 2, cy = it.rect.top + it.rect.height * 0.55;
          var dx = clamp((ptr.x - cx) / 240, -1, 1), dy = clamp((ptr.y - cy) / 260, -1, 1);
          it.tx = it.mirror ? -dx : dx; it.ty = dy * 0.8; it.nextGlance = t + rnd(700, 1600);
        } else if (t >= it.nextGlance) newGlance(it, t);
        var k = 1 - Math.exp(-dt * (following ? 11 : 6.5));         // critically damped ease, frame-rate independent
        it.g += (it.tx - it.g) * k; it.gy += (it.ty - it.gy) * k;
        // blink: 170 ms, sin curve
        var open = 1;
        if (it.blinkT0 >= 0) {
          var p = (t - it.blinkT0) / 170;
          if (p >= 1) { it.blinkT0 = -1; if (it.dbl) { it.dbl = false; it.nextBlink = t + 120; } else scheduleBlink(it, t); }
          else open = 1 - 0.94 * Math.sin(Math.PI * p);
        } else if (t >= it.nextBlink) { it.blinkT0 = t; it.dbl = Math.random() < 0.12; }
        var moving = Math.abs(it.tx - it.g) > 0.002 || Math.abs(it.ty - it.gy) > 0.002 || it.blinkT0 >= 0;
        if (moving) active = true; else wake = Math.min(wake, it.nextGlance, it.nextBlink);
        it.open = open;
      });
      // write phase
      vis.forEach(function (it) {
        for (var i = 0; i < 2; i++) {
          var e = eyeAt(i, it.g, it.gy), el = it.ell[i], ry = Math.max(0.35, RY * it.open);
          var key = e[0].toFixed(2) + e[1].toFixed(2) + e[2].toFixed(2) + ry.toFixed(2);
          if (el.__k !== key) { el.__k = key; el.setAttribute('cx', e[0].toFixed(2)); el.setAttribute('cy', e[1].toFixed(2)); el.setAttribute('rx', e[2].toFixed(2)); el.setAttribute('ry', ry.toFixed(2)); }
        }
      });
      if (active || following) raf = requestAnimationFrame(loop);
      else if (wake < Infinity) sleepT = setTimeout(kick, Math.max(16, wake - now()));
    }
    return {
      add: function (el, mirror) {
        start();
        var t = now(), it = { el: el, ell: el.querySelectorAll('ellipse'), mirror: !!mirror, g: 0, gy: 0, tx: 0, ty: 0, open: 1, blinkT0: -1, dbl: false };
        it.nextGlance = t + rnd(300, 1400); it.nextBlink = t + rnd(800, 4000);
        el.__nkcEye = it; all.add(it);
        if (io) io.observe(el); else vis.add(it);
        kick();
        return function () { all.delete(it); vis.delete(it); if (io) io.unobserve(el); el.__nkcEye = null; };
      },
      blink: function (el) { var it = el && el.__nkcEye; if (it && it.blinkT0 < 0) { it.blinkT0 = now(); kick(); } },
      size: function () { return { total: all.size, visible: vis.size, running: !!raf }; }
    };
  })();
  var botSeq = 0;
  function reduced() { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  function Bot(p) {
    p = p || {};
    var lw = (p.location || 'makkah').toLowerCase(), loc = lw === 'madinah' || lw === 'madina' ? 'madinah' : lw === 'muslim' ? 'muslim' : 'makkah';
    var b = BODY[loc], size = p.size || 24, motion = p.expression && EXPR[p.expression] ? 'static' : (p.motion || 'live');
    var idRef = React.useRef(null); if (!idRef.current) idRef.current = 'nkcBot' + (++botSeq);
    var elRef = React.useRef(null);
    var f = React.useState(p.frame || 0), frame = f[0], setFrame = f[1];
    var rm = reduced(), still = motion === 'static' || (rm && motion !== 'live');
    var live = motion === 'live';
    React.useEffect(function () {
      if (!live || rm || !elRef.current) return;
      if (p.eyes === false) return;
      return EyeEngine.add(elRef.current, !!p.mirror);
    }, [live, rm, p.mirror, loc, p.eyes]);
    React.useEffect(function () {
      if (still || live) return;
      if (motion === 'prototype' && frame === 0) { var t = setTimeout(function () { setFrame(1); }, 300); return function () { clearTimeout(t); }; }
      if (motion === 'sequence') { var u = setTimeout(function () { setFrame(frame >= 6 ? 0 : frame + 1); }, frame >= 6 ? 2400 : 300); return function () { clearTimeout(u); }; }
    }, [frame, motion, still]);
    var tap = motion === 'prototype' && frame >= 1 && frame < 6 && !still ? function () { setFrame(frame + 1); } : null;
    var svgBody = '<svg class="nkc-bot-body" viewBox="' + b.vb + '" preserveAspectRatio="none" fill="none" aria-hidden="true" style="position:absolute;left:' + (b.box.left || '0') + ';width:' + (b.box.width || '100%') + ';top:' + b.box.top + ';height:' + b.box.height + '"><defs>' + b.grad(idRef.current) + '</defs><path d="' + b.path + '" fill="url(#' + idRef.current + ')"/></svg>';
    var eyeStyle = 'position:absolute;top:' + b.eyes.top + ';left:' + b.eyes.left + ';width:' + b.eyes.w + ';height:' + b.eyes.h;
    var svgEyes, fi;
    if (p.eyes === false) { svgEyes = ''; fi = 0; } else if (p.expression && EXPR[p.expression]) {
      var x = EXPR[p.expression]; fi = 0;
      svgEyes = '<svg class="nkc-bot-eyes" viewBox="0 0 80 30" preserveAspectRatio="none" fill="none" aria-hidden="true" overflow="visible" data-figma="' + x[0] + '" data-expression="' + p.expression + '" style="' + eyeStyle + ';overflow:visible"><path fill="white" d="' + x[1] + '"/><path fill="white" d="' + x[2] + '"/></svg>';
    } else if (live) {
      fi = 3; var a = eyeAt(0, 0, 0), c = eyeAt(1, 0, 0);
      svgEyes = '<svg class="nkc-bot-eyes" viewBox="0 0 80 30" preserveAspectRatio="none" fill="none" aria-hidden="true" data-figma="80559:28826" style="' + eyeStyle + '"><ellipse fill="white" cx="' + a[0] + '" cy="' + a[1] + '" rx="' + a[2] + '" ry="' + RY + '"/><ellipse fill="white" cx="' + c[0] + '" cy="' + c[1] + '" rx="' + c[2] + '" ry="' + RY + '"/></svg>';
    } else {
      fi = still ? (p.frame || 0) : frame; var e = EYES[fi];
      svgEyes = '<svg class="nkc-bot-eyes" viewBox="0 0 80 ' + e[0] + '" preserveAspectRatio="none" fill="none" aria-hidden="true" data-figma="' + EYE_NODES[fi] + '" style="' + eyeStyle + '"><path fill="white" d="' + e[1] + '"/><path fill="white" d="' + e[2] + '"/></svg>';
    }
    var props = { ref: elRef, className: 'nkc-bot ' + loc + (p.mirror ? ' mirror' : '') + (tap ? ' tappable' : '') + (live ? ' live' : ''), style: { width: size, height: size * 90 / 80, '--nkc-bot-blur': (size >= 48 ? (2 * size / 80).toFixed(2) : '0') + 'px', '--nkc-bot-glow': (11 * size / 80).toFixed(2) + 'px' }, role: 'img', 'aria-label': p.label || tl(CHARACTER.ar, CHARACTER.en), 'data-figma': b.node, 'data-motion': motion, 'data-eyes': p.eyes === false ? 'none' : live ? 'live' : fi + 1, dangerouslySetInnerHTML: { __html: svgBody + svgEyes } };
    if (live && p.eyes !== false) props.onClick = function () { EyeEngine.blink(elRef.current); };
    if (tap) { props.onClick = tap; props.tabIndex = 0; props.onKeyDown = function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); tap(); } }; props.role = 'button'; }
    return h('span', props);
  }
  function Avatar() { return h('span', { className: 'nkc-avatar', role: 'img', 'aria-label': tl('أنت', 'You'), 'data-figma': '_Avatar_Master', dangerouslySetInnerHTML: { __html: SVG.user } }); }
  function Trail(p) { return h('button', { type: 'button', className: 'nkc-trail' + (p.iconOnly ? ' icon' : ''), onClick: p.onClick, 'aria-label': p.ariaLabel, 'data-figma': '66401:290' }, p.icon ? Svg(p.icon) : (p.dlIcon ? Ic(p.dlIcon, 'sm') : null), p.iconOnly ? null : p.children); }
  function EditAnswer(p) { return h('div', { className: 'nkc-edit' }, h(Trail, { icon: 'edit', onClick: p.onEdit }, tl('تعديل الإجابة', 'Edit answer'))); }

  function Actions(p) {
    var s = React.useState(null), vote = s[0], setVote = s[1];
    var c = React.useState(false), copied = c[0], setCopied = c[1];
    function copy() { try { navigator.clipboard && navigator.clipboard.writeText(p.text || ''); } catch (e) {} setCopied(true); setTimeout(function () { setCopied(false); }, 1600); if (p.onCopy) p.onCopy(); }
    return h('div', { className: 'nkc-acts', 'data-figma': 'I80601:9159;80481:3848;80576:3367' },
      h('button', { type: 'button', className: 'nkc-ib', 'aria-label': copied ? tl('نُسخت الإجابة', 'Answer copied') : tl('نسخ الإجابة', 'Copy answer'), onClick: copy, 'aria-pressed': copied }, copied ? Ic('tick-02', 'nr') : Svg('copy')),
      h('button', { type: 'button', className: 'nkc-ib', 'aria-label': tl('إجابة مفيدة', 'Helpful'), 'aria-pressed': vote === 'up', onClick: function () { setVote(vote === 'up' ? null : 'up'); if (p.onVote) p.onVote('up'); } }, Svg('up')),
      h('button', { type: 'button', className: 'nkc-ib', 'aria-label': tl('إجابة غير مفيدة', 'Not helpful'), 'aria-pressed': vote === 'down', onClick: function () { setVote(vote === 'down' ? null : 'down'); if (p.onVote) p.onVote('down'); } }, Svg('down')),
      h('span', { className: 'nkc-sr', 'aria-live': 'polite' }, copied ? tl('نُسخت الإجابة', 'Answer copied') : ''));
  }

  /* ---------- _Chat Container Master ----------
     from: 'nusuk' | 'user'; bg: true (Body) | false (Content No BG); question: header line above the bubble.
     below (Figma 25 Nov 2026, Type=Nusuk/Mixed 80835:28996 · User/Mixed 80835:29699): content outside the bubble.
     Nusuk: Body › Upper Footer (time + actions) › Content No BG. User: Body › Content No BG › Lower Footer. */
  function Message(p) {
    var from = p.from || 'nusuk', bg = p.bg !== false, mixed = p.below != null;
    var figma = p.figma || (mixed ? (from === 'user' ? '80835:29699' : '80835:28996') : from === 'user' ? (bg ? '80451:18765' : '80578:5289') : (bg ? '80451:18764' : '80578:5431'));
    return h('div', { className: 'nkc-msg', 'data-figma': figma, 'data-from': from, 'data-bot': from === 'nusuk' && p.bot === false ? 'none' : undefined },
      (p.question && from === 'user') ? h('div', { className: 'nkc-q' }, h(Bot, { location: p.location || C_LOC.value, mirror: true, size: 12, eyes: false, motion: 'static' }), h('p', { className: 'nkc-q-text', style: { margin: 0 } }, p.question)) : null,
      h('div', { className: 'nkc-row ' + from },
        from === 'nusuk' ? (p.bot === false ? h('span', { className: 'nkc-bot-gap', 'aria-hidden': true, style: { width: 24, flex: 'none' } }) : h(Bot, { location: p.location || C_LOC.value, mirror: true })) : h(Avatar),
        h('div', { className: 'nkc-col' },
          h('div', { className: 'nkc-body' + (bg ? '' : ' nobg') + (p.padEnd === 'md' ? ' padb-md' : '') }, (p.question && from === 'nusuk') ? h('p', { className: 'nkc-title nkc-ask' }, p.question) : null, p.children),
          p.feedback || null,
          mixed && from === 'user' ? h('div', { className: 'nkc-body nobg nkc-below' + (p.belowLead ? ' lead' : '') }, p.below) : null,
          p.footer === false ? null : h('div', { className: 'nkc-foot' + (mixed && from !== 'user' ? ' upper' : '') },
            h('span', { className: 'nkc-time' }, p.time || now()),
            p.actions ? h(Actions, { text: p.copyText }) : null),
          mixed && from !== 'user' ? h('div', { className: 'nkc-body nobg nkc-below' + (p.belowLead ? ' lead' : '') }, p.below) : null)));
  }

  /* Nusuk Bot Messages (80559:28806): variant 'insight' (Default=Makkah 80559:28807, Variant3=Madinah 80559:28810)
     and 'pill' (Variant2=Makkah 80559:28813, Variant4=Madinah 80559:28816). */
  /* The same component lives in the DL file 🧑‍🚀 Nusuk Companion (YGxfKOOJZt2WjLGE0AaAnZ › Nusuk Bot Messages 72526:538); 💬 Chat UI keeps a local copy (80559:*). Type=Muslim has no message variant yet: it uses the Makkah layout. */
  var NOTE_DL = { makkah: { insight: '72526:539', pill: '72526:547' }, madinah: { insight: '72526:543', pill: '72526:551' } };
  var NOTE_NODES = { makkah: { insight: '80559:28807', pill: '80559:28813' }, madinah: { insight: '80559:28810', pill: '80559:28816' } };
  function BotNote(p) {
    /* Nusuk Bot Messages (Companion, Figma 6 Dec 2026): the text sits in an Ivory bubble beside the bot.
       Insight: bot 24, gap 12, bubble 8/12, radius 8 with the bot-side top corner 4, Light Body 2.
       Pill: bot 16, gap 8, bubble 4/8, radius 18/4/8/18, Regular Notes 2. */
    var l0 = p.location || C_LOC.value, loc = l0 === 'madinah' ? 'madinah' : l0 === 'muslim' ? 'muslim' : 'makkah', v = p.variant === 'pill' ? 'pill' : 'insight';
    return h('div', { className: 'nkc-note ' + v + ' ' + loc, 'data-figma': (NOTE_NODES[loc] || NOTE_NODES.makkah)[v], 'data-dl': (NOTE_DL[loc] || NOTE_DL.makkah)[v], 'data-bot': p.bot === false ? 'none' : undefined },
      p.bot === false ? null : h(Bot, { location: loc, size: v === 'pill' ? 16 : 24, mirror: true, motion: p.motion, expression: p.expression }),
      h('p', { className: 'nkc-note-text' }, p.text));
  }

  /* ---------- AI Chat Messages variants ---------- */
  function Text(p) { // User=User|Nusuk, Style=Text
    return h(Message, { bot: p.bot, from: p.from, question: p.question, actions: p.from === 'nusuk', copyText: p.text, time: p.time, figma: p.from === 'user' ? '80835:30455' : '80601:9158' },
      h('p', { className: 'nkc-answer', style: { margin: 0 } }, p.text),
      p.children || null,
      p.from === 'user' && p.editable !== false ? h(EditAnswer, { onEdit: p.onEdit }) : null);
  }

  var WAVE = [14, 22, 30, 22, 14, 10, 18, 22, 18, 14, 18, 14, 22, 30, 22, 14, 10, 18, 22, 18, 14, 18, 14, 14, 14, 22, 30, 22, 14, 10, 18, 22, 18, 14, 18, 14, 22, 30, 22, 14, 10, 18, 22, 18, 14, 18, 14, 14, 14, 22, 30, 22, 14, 10, 18, 22, 18, 14, 18, 14, 22, 30, 22, 14, 10, 18, 22, 18, 14, 18, 14, 14];
  function Wave(p) {
    var bars = p.bars || WAVE; // Figma Style=Voice (19 Nov 2026): 72 bars, 3 wide, heights 10–30 on an 8 pitch
    var lit = Math.round((p.progress || 0) * bars.length);
    return h('div', { className: 'nkc-wave', 'aria-hidden': true }, bars.map(function (v, i) { return h('i', { key: i, className: i < lit ? 'on' : '', style: { height: v + 'px' } }); }));
  }
  function Voice(p) { // Style=Voice
    var s = React.useState(false), playing = s[0], setPlaying = s[1];
    var g = React.useState(p.progress || 0.35), prog = g[0], setProg = g[1];
    React.useEffect(function () { if (!playing) return; var t = setInterval(function () { setProg(function (x) { if (x >= 1) { setPlaying(false); return 0; } return Math.min(1, x + 0.04); }); }, 120); return function () { clearInterval(t); }; }, [playing]);
    return h(Message, { bot: p.bot, from: p.from, question: p.question, actions: p.from === 'nusuk', padEnd: 'md', figma: p.from === 'user' ? '80392:4534' : '80601:9269' },
      h('div', { className: 'nkc-voice' },
        h('button', { type: 'button', className: 'nkc-play', onClick: function () { setPlaying(!playing); }, 'aria-label': (playing ? tl('إيقاف مؤقت', 'Pause') : tl('تشغيل الرسالة الصوتية', 'Play voice message')) + ' · ' + (p.duration || '0:13') }, Ic(playing ? 'pause' : 'play', 'md')),
        h(Wave, { progress: prog })));
  }

  /* Style=Mixed (Figma 25 Nov 2026) — Nusuk 80835:33795: the question card in the bubble, then time + actions,
     then follow-ups outside the bubble as DL CTA Primary SM, no icon, wrapping 8 × 8 from the start edge.
     User 80835:31779: the answer card in the bubble, then free content outside it (below), then the time. */
  function Mixed(p) {
    var from = p.from === 'user' ? 'user' : 'nusuk';
    var card = h('div', { className: 'nkc-qb' },
      h('div', { className: 'nkc-type' }, FigIcon(p.typeFig || p.typeIcon || 'mail-01', 16), h('span', null, p.type || tl('عنوان مختصر', 'Short title'))),
      p.title ? h('div', { className: 'nkc-title' }, p.title) : null,
      p.desc ? h('div', { className: 'nkc-desc' }, p.desc) : null);
    var below = from === 'user' ? (p.below || null) : h('div', { className: 'nkc-chips btns flush', role: 'group', 'aria-label': p.label || tl('اقتراحات', 'Suggestions') }, (p.items || []).map(function (t, i) {
      return h(N.Button, { key: i, kind: p.kind || 'primary', size: p.size || 'sm', onClick: function () { if (p.onPick) p.onPick(t, i); } }, t);
    }));
    return h(Message, { bot: p.bot, from: from, question: from === 'user' ? p.question : null, actions: from === 'nusuk', copyText: p.title, time: p.time, padEnd: from === 'user' ? 'md' : null, figma: from === 'user' ? '80835:31779' : '80835:33795', below: below }, card);
  }

  /* Style=Clouser (Figma 80835:63106, 26 Nov 2026) — closing message: the answer in the bubble, then the "Clouser" card
     (Surface/02 Ivory, radius 18, 18 above and below, 18 gap; Regular/Body/Two centred in Text/Content; DL CTA Primary SM,
     Icon=Left: نعم thumbs-up first, then لا thumbs-down, centred, gap 8), then outside the bubble a Regular/Body/One lead line and
     follow-ups (Primary SM, no icon, wrap 8 × 8, start edge); 18 on top and between. No time or actions under the bubble. */
  function Closure(p) {
    var s = React.useState(null), vote = s[0], setVote = s[1];
    var card = h('div', { className: 'nkc-qb' },
      h('div', { className: 'nkc-type' }, FigIcon(p.typeIcon || 'mail-01', 16), h('span', null, p.type || tl('عنوان مختصر', 'Short title'))),
      p.title ? h('div', { className: 'nkc-title' }, p.title) : null,
      p.desc ? h('div', { className: 'nkc-desc' }, p.desc) : null);
    var fb = h('div', { className: 'nkc-closure', role: 'group', 'aria-label': p.feedbackLabel || tl('هل كانت هذه المعلومات مفيدة؟', 'Was this helpful?') },
      h('p', { className: 'nkc-closure-q' }, p.feedbackLabel || tl('هل كانت هذه المعلومات مفيدة؟', 'Was this helpful?')),
      vote ? h('p', { className: 'nkc-closure-thanks', role: 'status' }, p.thanks || tl('شكرًا لملاحظتك.', 'Thanks for your feedback.')) :
      h('div', { className: 'nkc-closure-acts' },
        h(N.Button, { kind: 'primary', size: 'sm', icon: 'left', iconName: 'thumbs-up', onClick: function () { setVote('yes'); if (p.onFeedback) p.onFeedback(true); } }, tl('نعم', 'Yes')),
        /* thumbs-down is not in the DL icon set: thumbs-up turned 180° (the Hugeicons pair are mirror images) until 🎨 Icons adds it */
        h('span', { className: 'nkc-thumb-down' }, h(N.Button, { kind: 'primary', size: 'sm', icon: 'left', iconName: 'thumbs-up', onClick: function () { setVote('no'); if (p.onFeedback) p.onFeedback(false); } }, tl('لا', 'No')))));
    var below = [
      p.lead !== false ? h('p', { key: 'l', className: 'nkc-below-lead' }, p.lead || tl('يمكنك الاستفادة من نسك AI في ..', 'Nusuk AI can also help you with ..')) : null,
      (p.items && p.items.length) ? h('div', { key: 'b', className: 'nkc-chips btns flush', role: 'group', 'aria-label': p.label || tl('اقتراحات', 'Suggestions') }, p.items.map(function (t, i) {
        return h(N.Button, { key: i, kind: p.kind || 'primary', size: 'sm', onClick: function () { if (p.onPick) p.onPick(t, i); } }, t);
      })) : null];
    return h(Message, { bot: p.bot, from: 'nusuk', footer: false, figma: '80835:63106', feedback: fb, below: below, belowLead: true }, card);
  }

  /* Style=Default — 80392:4581 (Figma 23 Nov 2026): transparent Nusuk message, follow-up actions as DL CTA Primary SM, Icon=Right
     (arrow-right-02, mirrored in RTL), wrapping 8 × 8 from the start edge, 12 below; footer = timestamp only.
     Style=Error (80392:4595) uses the same row at XS. `chip: true` keeps the old White LR chip look for screens not yet redrawn. */
  function Chips(p) {
    var s = React.useState(null), picked = s[0], setPicked = s[1];
    var chip = p.chip === true, size = p.size || 'sm';
    return h(Message, { bot: p.bot, from: 'nusuk', bg: false, question: p.question, figma: p.figma || '80392:4581', time: p.time },
      p.lead || null,
      h('div', { className: 'nkc-chips' + (chip ? '' : ' btns'), role: 'group', 'aria-label': p.label || tl('اقتراحات', 'Suggestions') }, (p.items || []).map(function (t, i) {
        if (!chip) return h(N.Button, { key: i, kind: p.kind || 'primary', size: size, icon: 'right', iconName: p.iconName || 'arrow-right-02', flipIcon: true, onClick: function () { setPicked(i); if (p.onPick) p.onPick(t, i); } }, t);
        return h('button', { key: i, type: 'button', className: 'nkc-chip', 'aria-pressed': picked === i, onClick: function () { setPicked(i); if (p.onPick) p.onPick(t, i); } }, t, Svg('chipArrow'));
      })));
  }

  function Alert(p) { return h('div', { className: 'nkc-alert ' + (p.tone || 'error'), role: p.tone === 'error' || !p.tone ? 'alert' : 'status', 'data-figma': '68392:32025' }, h('span', { className: 'tx' }, p.children), h('span', { className: 'ic' }, Ic(p.icon || 'alert-02', 'nr'))); }
  function ErrorMsg(p) { // Style=Error
    return h(Chips, { figma: '80392:4595', size: p.size || 'xs', chip: p.chip, kind: p.kind, items: p.items || [tl('أعد المحاولة', 'Try again')], onPick: p.onPick, question: p.question, lead: h(Alert, { tone: 'error' }, p.text) });
  }

  /* Style=General Error — 80759:6908 (new, 19 Nov 2026): a Nusuk/BG question that stops the flow. Type row, the 72 error mark
     (Alerts/Surface/Error circle, alert-01 38 in Alerts/Icons/Error), 18 below the message in Body 1, one Primary MD CTA. No actions. */
  function GeneralError(p) {
    return h(Question, { figma: '80759:6908', slot: 'nr', type: p.type || BASIC.type, typeIcon: p.typeIcon || BASIC.typeIcon, onBack: p.onBack, cta: p.cta, ctaEl: p.ctaEl, onConfirm: p.onConfirm, bot: p.bot },
      h('span', { className: 'nkc-gerr-ic', 'aria-hidden': true }, Ic('alert-01')),
      h('p', { className: 'nkc-gerr-txt', role: 'alert' }, p.text || tl('لديك تعديلات لم يتم حفظها\nهل ترغب في تجاهلها؟', 'You have unsaved changes.\nDo you want to discard them?')));
  }

  /* Status=Loading (master 80451:18763 / 80501:2248; AI Chat Messages Style=Loading Nusuk 80835:33952 · User 80392:4524).
     Figma 25 Nov 2026: DL "Loading Text" — three 3.66 dots, one at a time grows to 5.85 from the start edge, 150 ms a step, ease-out. */
  function Loading(p) {
    return h('div', { className: 'nkc-row nkc-loading ' + (p.from || 'nusuk'), 'data-figma': p.from === 'user' ? '80392:4524' : '80835:33952', role: 'status', 'aria-label': p.from === 'user' ? tl('يُرسل', 'Sending') : tl('نسك AI يكتب', 'Nusuk AI is typing') },
      p.from === 'user' ? h(Avatar) : h(Bot, { location: p.location || C_LOC.value, mirror: true }), h('span', { className: 'nkc-dots' }, h('i'), h('i'), h('i')), h('span', { style: { flex: 1 } }));
  }

  /* Badge (Figma 💬 Chat UI › Badge 80840:63916, 25 Nov 2026): 50 × 50 status mark at the top of the bubble.
     status: success (rosette, tick-02 24) · failure (rounded triangle, unavailable 20) · alert (hexagon, alert-02).
     color: light (soft Alerts surface + Alerts icon colour) · dark (solid Alerts surface + white icon).
     Figma names the solid variants Color=Light and spells Faliure; code uses dark / failure (open in Figma). */
  var BADGE = {
    success: { vb: '0 0 50 50', box: [0, 0, 50, 50], d: 'M22.3278 1.44386C23.6028 -0.481285 26.3972 -0.481287 27.6722 1.44386L30.2729 5.37066C31.053 6.54842 32.4948 7.08021 33.8393 6.68611L38.3223 5.37212C40.5202 4.72793 42.6608 6.54817 42.4164 8.85347L41.918 13.5557C41.7685 14.966 42.5356 16.3126 43.8156 16.8865L48.0832 18.8002C50.1755 19.7384 50.6607 22.5271 49.0113 24.1339L45.6469 27.4113C44.6378 28.3943 44.3714 29.9256 44.9878 31.199L47.0432 35.4449C48.0509 37.5265 46.6537 39.9789 44.371 40.1353L39.7149 40.4544C38.3184 40.5501 37.143 41.5495 36.8075 42.9266L35.6889 47.518C35.1405 49.769 32.5147 50.7375 30.6668 49.3704L26.8976 46.5819C25.7671 45.7455 24.2329 45.7455 23.1024 46.5819L19.3332 49.3704C17.4853 50.7375 14.8595 49.769 14.3111 47.518L13.1925 42.9266C12.857 41.5495 11.6816 40.5501 10.2851 40.4544L5.62899 40.1353C3.34629 39.9789 1.94911 37.5265 2.95678 35.4449L5.01217 31.199C5.62863 29.9256 5.36221 28.3943 4.35313 27.4113L0.988712 24.1339C-0.660716 22.5271 -0.175482 19.7384 1.91676 18.8002L6.1844 16.8865C7.46439 16.3126 8.23154 14.966 8.08204 13.5557L7.58358 8.85347C7.33921 6.54817 9.47981 4.72793 11.6776 5.37212L16.1607 6.68611C17.5052 7.08021 18.947 6.54842 19.727 5.37067L22.3278 1.44386Z', icon: 'tick-02', ic: [13, 13, 24], soft: '--alerts-surface-success', solid: '--alerts-surface-solid-success', ink: '--alerts-icons-success', label: ['تم بنجاح', 'Done'] },
    failure: { vb: '0 0 48 42', box: [1, 4, 48, 42], d: 'M21.8274 1.01196C22.594 -0.337344 24.5385 -0.337344 25.3052 1.01196L46.8685 38.9635C47.6261 40.2967 46.6631 41.9515 45.1296 41.9515H2.00293C0.469463 41.9515 -0.493527 40.2967 0.264022 38.9635L21.8274 1.01196Z', icon: 'unavailable', ic: [15, 22, 20], soft: '--alerts-surface-error', solid: '--alerts-surface-solid-error', ink: '--alerts-icons-error', label: ['تعذّر الإكمال', 'Failed'] },
    alert: { vb: '0 0 44 50', box: [3.65, 0.3, 43.3, 49.38], d: 'M20.6506 0.267949C21.2694 -0.0893162 22.0318 -0.0893166 22.6506 0.267949L42.3013 11.6132C42.9201 11.9705 43.3013 12.6308 43.3013 13.3453V36.0359C43.3013 36.7504 42.9201 37.4107 42.3013 37.7679L22.6506 49.1132C22.0318 49.4705 21.2694 49.4705 20.6506 49.1132L1 37.7679C0.381199 37.4107 0 36.7504 0 36.0359V13.3453C0 12.6308 0.381198 11.9705 1 11.6132L20.6506 0.267949Z', icon: 'alert-02', ic: [6, 6, 38], soft: '--alerts-surface-warning', solid: '--alerts-surface-solid-warning', ink: '--alerts-icons-warning', label: ['تنبيه', 'Attention'] }
  };
  var BADGE_NODES = { 'light-success': '80840:63917', 'light-failure': '80840:63920', 'light-alert': '80840:63923', 'dark-success': '80840:63926', 'dark-failure': '80841:63960', 'dark-alert': '80841:63957' };
  function Badge(p) {
    var st = BADGE[p.status] ? p.status : 'success', b = BADGE[st], dark = p.color === 'dark';
    var fill = 'var(' + (dark ? b.solid : b.soft) + ')', ink = 'var(' + (dark ? '--alerts-icons-white' : b.ink) + ')';
    return h('span', { className: 'nkc-badge ' + st + (dark ? ' dark' : ''), 'data-figma': BADGE_NODES[(dark ? 'dark-' : 'light-') + st], role: 'img', 'aria-label': p.label || tl(b.label[0], b.label[1]) },
      h('svg', { className: 'nkc-badge-bg', viewBox: b.vb, 'aria-hidden': true, style: { left: b.box[0] + 'px', top: b.box[1] + 'px', width: b.box[2] + 'px', height: b.box[3] + 'px' } }, h('path', { d: b.d, fill: fill })),
      h('span', { className: 'nkc-badge-ic', style: { left: b.ic[0] + 'px', top: b.ic[1] + 'px', width: b.ic[2] + 'px', height: b.ic[2] + 'px', color: ink } }, h(N.Icon, { name: b.icon })));
  }

  /* _Chat Container with Question (80453:2664) */
  function Question(p) {
    return h(Message, { bot: p.bot, from: 'nusuk', figma: p.figma || '80453:2664', time: p.time, footer: p.footer, padEnd: p.padEnd },
      p.badge ? h(Badge, typeof p.badge === 'string' ? { status: p.badge } : p.badge) : null,
      h('div', { className: 'nkc-qb' },
        h('div', { className: 'nkc-type' }, p.typeFig ? FigIcon(p.typeFig, 16) : Ic(p.typeIcon || 'mail-validation-01', 'sm'), h('span', null, p.type || tl('عنوان مختصر', 'Short title')), h('span', { className: 'grow' }), p.help ? Ic('info', 'nr') : null),
        p.title ? h('div', { className: 'nkc-title' }, p.title) : null,
        p.desc ? h('div', { className: 'nkc-desc' }, p.desc) : null,
        p.extra || null,
        p.onBack ? h('div', { className: 'nkc-back' }, h(Trail, { iconOnly: true, dlIcon: 'arrow-back', ariaLabel: tl('السؤال السابق', 'Previous question'), onClick: p.onBack })) : null),
      p.children ? h('div', { className: 'nkc-slot' + (p.slot ? ' ' + p.slot : '') }, p.children) : null,
      p.ctaEl ? h('div', { className: 'nkc-cta', 'aria-live': 'polite' }, p.ctaEl) : p.cta === false ? null : h('div', { className: 'nkc-cta' }, h(N.Button, { kind: 'primary', size: 'md', icon: 'right', iconName: 'tick-02', state: p.ctaState, onClick: p.onConfirm }, p.cta || tl('التأكيد والمتابعة', 'Confirm and continue'))));
  }

  /* Style=Days — Months_Interaction + DL Day Picker grid (80587:9465) */
  var WD = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'];
  function Days(p) {
    var s = React.useState(p.selected || 22), sel = s[0], setSel = s[1];
    var first = p.firstWeekday == null ? 0 : p.firstWeekday, days = p.days || 30, today = p.today || 15;
    var avail = function (d) { return d < today ? 'none' : (d % 7 === 0 ? 'almost' : d % 5 === 0 ? 'filling' : 'available'); };
    var cells = []; for (var i = 0; i < first; i++) cells.push(h('span', { key: 'e' + i }));
    for (var d = 1; d <= days; d++) (function (d) {
      var disabled = d < today, a = avail(d);
      cells.push(h('button', { key: d, type: 'button', className: 'nkc-day', disabled: disabled, onClick: function () { setSel(d); }, 'aria-pressed': sel === d, 'aria-label': d + ' ' + (p.monthLabel || 'يونيو') },
        p.moons && p.moons.indexOf(d) > -1 ? h('span', { className: 'moon' }, Ic('moon', 'sm')) : null,
        h(N.DayPicker, { day: String(d), state: disabled ? 'disabled' : sel === d ? 'selected' : d === today ? 'current' : 'unselected', availability: disabled ? 'none' : a })));
    })(d);
    return h(Question, { figma: '80587:9465', slot: 'tight', type: p.type || 'حجز الروضة الشريفة', typeIcon: 'rawdah', title: p.title || 'اختر يوم الزيارة', onConfirm: function () { if (p.onConfirm) p.onConfirm(sel); } },
      h('div', { className: 'nkc-month', 'data-figma': 'Months_Interaction' },
        h('span', { className: 'lbl' }, Ic('calendar-04', 'md'), (p.monthLabel || 'يونيو') + ' ' + (p.year || '2026')),
        h('span', { className: 'nav' }, h('button', { type: 'button', 'aria-label': 'الشهر السابق', disabled: true }, Ic('arrow-right-01', 'nr')), h('button', { type: 'button', 'aria-label': 'الشهر التالي' }, Ic('arrow-left-01', 'nr')))),
      h('div', { className: 'nkc-cal', role: 'group', 'aria-label': 'أيام الشهر' }, WD.map(function (w, i) { return h('span', { key: 'w' + i, className: 'nkc-wd', 'aria-hidden': true }, w); }), cells));
  }
  function DaysAnswer(p) { // User=User, Style=Days (80601:3360)
    return h(Message, { bot: p.bot, from: 'user', question: p.question, padEnd: 'md', figma: '80601:3360' }, h('div', { className: 'nkc-mid' }, p.date || 'الأحد، 22 يونيو 2026'), h(EditAnswer, { onEdit: p.onEdit }));
  }

  /* Style=Slots — DL Pray Card list + DL Time slot cards (80593:6839) */
  var PRAYERS = [{ t: 'منتصف الليل', i: 'moon' }, { t: 'الفجر', i: 'moon' }, { t: 'الظهر', i: 'stars' }, { t: 'العصر', i: 'stars' }];
  var SLOTS = [['07:40 ص', 'default'], ['06:10 ص', 'disabled'], ['06:50 ص', 'default'], ['07:00 ص', 'default'], ['06:50 ص', 'disabled'], ['07:10 ص', 'disabled'], ['07:00 ص', 'disabled'], ['07:20 ص', 'disabled'], ['07:20 ص', 'default'], ['07:10 ص', 'default']];
  function Slots(p) {
    var a = React.useState(p.prayer == null ? 1 : p.prayer), pr = a[0], setPr = a[1];
    var b = React.useState(p.slot == null ? 0 : p.slot), sl = b[0], setSl = b[1];
    return h(Question, { figma: '80593:6839', slot: 'tight', type: p.type || 'حجز الروضة الشريفة', typeIcon: 'rawdah', title: p.title || 'اختر وقت الزيارة', onConfirm: function () { if (p.onConfirm) p.onConfirm(SLOTS[sl][0]); } },
      h('div', { className: 'nkc-prays', role: 'radiogroup', 'aria-label': 'الفترة' }, PRAYERS.map(function (x, i) {
        return h('button', { key: i, type: 'button', className: 'nkc-slotbtn', role: 'radio', 'aria-checked': pr === i, onClick: function () { setPr(i); } }, h(N.PrayCard, { selected: pr === i, title: x.t, iconName: x.i }));
      })),
      h('div', { className: 'nkc-sub' }, Ic('muslim', 'sm'), p.note || 'مواعيد مخصّصة للرجال.'),
      h('div', { className: 'nkc-slots', role: 'radiogroup', 'aria-label': 'الأوقات المتاحة' }, SLOTS.map(function (x, i) {
        var dis = x[1] === 'disabled';
        return h('button', { key: i, type: 'button', className: 'nkc-slotbtn', role: 'radio', disabled: dis, 'aria-checked': sl === i, onClick: function () { setSl(i); } }, h(N.TimeSlot, { time: x[0], status: dis ? 'disabled' : sl === i ? 'selected' : 'default' }));
      })));
  }
  function SlotsAnswer(p) { // User=User, Style=Slots (80601:5538 / 80601:9567)
    return h(Message, { bot: p.bot, from: 'user', question: p.question, padEnd: 'md', figma: '80601:5538' }, h('div', { className: 'nkc-answer' }, p.date || 'الأحد، 22 يونيو 2026'), h('div', { className: 'nkc-big', dir: 'auto' }, p.time || '07:40 ص'), h(EditAnswer, { onEdit: p.onEdit }));
  }

  /* ---------- AI Tab Bar (80392:4168 master; statuses 80392:4482…4494) ---------- */
  var TAB_NODES = { 'default': '80392:4482', 'limit': '80392:4484', 'recording': '80392:4486', 'recorded': '80392:4488', 'text': '80392:4490', 'responding': '80392:4492', 'actions': '80821:18082', 'typing': '80392:4494' };
  /* Status=Actions (Figma 25 Nov 2026, master "Actions Only"): a line of Regular/Body/Two with 18 inline padding, 12 above a single row
     of DL CTA Primary SM, no icon, gap 8, from the start edge; the row does not wrap and scrolls sideways when it is wider than the bar. */
  function RecBars(p) { var b = [6, 10, 16, 22, 30, 18, 12, 24, 14, 20, 28, 16, 10, 22, 26, 14, 18, 12, 24, 30, 16, 20, 10, 14, 26, 18]; return h('div', { className: 'nkc-rec' + (p.live ? ' live' : ''), 'aria-hidden': true }, b.map(function (v, i) { return h('i', { key: i, style: { height: v + 'px', animationDelay: (i * 37 % 500) + 'ms' } }); })); }
  function TabBar(p) {
    var st = React.useState(p.status || 'text'), status = st[0], setStatus = st[1];
    var vv = React.useState(p.value || ''), val = vv[0], setVal = vv[1];
    var tt = React.useState(29), secs = tt[0], setSecs = tt[1];
    React.useEffect(function () { setStatus(p.status || 'text'); }, [p.status]);
    React.useEffect(function () { if (status !== 'recording') return; var t = setInterval(function () { setSecs(function (s) { return s + 1; }); }, 1000); return function () { clearInterval(t); }; }, [status]);
    var mmss = '00:' + String(secs % 60).padStart(2, '0');
    function send() { var v = val.trim(); if (!v) return; if (p.onSend) p.onSend({ type: 'text', text: v }); setVal(''); setStatus(p.respondOnSend === false ? 'text' : 'responding'); }
    var node = TAB_NODES[status];
    var body;
    if (status === 'default') body = null;
    else if (status === 'actions') body = h('div', { className: 'nkc-tabacts' },
      p.message ? h('p', { className: 'nkc-tabacts-msg' }, p.message) : null,
      h('div', { className: 'nkc-tabacts-row', role: 'group', 'aria-label': p.actionsLabel || tl('إجابات مقترحة', 'Suggested replies') }, (p.actions || []).map(function (t, i) {
        return h(N.Button, { key: i, kind: 'primary', size: 'sm', onClick: function () { if (p.onAction) p.onAction(t, i); } }, t);
      })));
    else if (status === 'limit') body = h('div', { className: 'nkc-limit', role: 'status' }, h('span', { className: 'ic' }, Ic('alert-02', 'nr')), h('span', null, p.limitText || tl('وصلت إلى حدّ اليوم وهو 20 سؤالًا مع نسك AI. يمكنك المتابعة غدًا.', 'You\'ve reached today\'s limit of 20 questions with Nusuk AI. You can continue tomorrow.')));
    else if (status === 'recording') body = h('div', { className: 'nkc-tabrow' }, h('div', { className: 'nkc-input' }, h('span', { className: 'nkc-timer' }, mmss), h('button', { type: 'button', className: 'nkc-tabbtn', 'aria-label': tl('إيقاف التسجيل', 'Stop recording'), onClick: function () { setStatus('recorded'); } }, Ic('pause')), h(RecBars, { live: true })));
    else if (status === 'recorded') body = h('div', { className: 'nkc-tabrow' },
      h('div', { className: 'nkc-input' }, h(RecBars, {}), h('button', { type: 'button', className: 'nkc-tabbtn', 'aria-label': tl('إرسال الرسالة الصوتية', 'Send voice message'), onClick: function () { if (p.onSend) p.onSend({ type: 'voice', duration: mmss }); setSecs(0); setStatus(p.respondOnSend === false ? 'text' : 'responding'); } }, h('span', { style: { transform: 'scaleX(-1)', display: 'inline-flex' } }, Ic('send')))),
      h('button', { type: 'button', className: 'nkc-tabbtn round fate', 'aria-label': tl('حذف التسجيل', 'Delete recording'), onClick: function () { setSecs(0); setStatus('text'); } }, Ic('delete-03')));
    else body = h('div', { className: 'nkc-tabrow' }, h('label', { className: 'nkc-input' },
      h('span', { className: 'nkc-sr' }, tl('اسأل نسك AI', 'Ask Nusuk AI')),
      h('input', { value: val, placeholder: p.placeholder || tl('اسأل نُسك AI..', 'Ask Nusuk AI…'), disabled: status === 'responding' || p.disabled, onChange: function (e) { setVal(e.target.value); setStatus(e.target.value ? 'typing' : 'text'); }, onKeyDown: function (e) { if (e.key === 'Enter') send(); } }),
      status === 'responding' ? h('button', { type: 'button', className: 'nkc-tabbtn', 'aria-label': tl('إيقاف الإجابة', 'Stop answer'), onClick: function () { if (p.onStop) p.onStop(); setStatus('text'); } }, Ic('pause'))
        : status === 'typing' ? h('button', { type: 'button', className: 'nkc-tabbtn', 'aria-label': tl('إرسال', 'Send'), onClick: send }, h('span', { style: { transform: 'scaleX(-1)', display: 'inline-flex' } }, Ic('send')))
          : h('button', { type: 'button', className: 'nkc-tabbtn', 'aria-label': tl('تسجيل رسالة صوتية', 'Record a voice message'), onClick: function () { setSecs(0); setStatus('recording'); } }, Ic('mic'))));
    return h('div', { className: 'nkc-tab' + (status === 'text' || status === 'responding' ? ' fade' : ''), 'data-figma': node, 'data-status': status },
      body, p.homeIndicator === false ? null : h('span', { className: 'nkc-home', 'aria-hidden': true }));
  }

  /* =================== Registration (loose items on the 💬 Chat UI canvas) =================== */
  var FLAGS = {
    sa: { ar: 'السعودية', img: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAYCAYAAACbU/80AAAACXBIWXMAABYlAAAWJQFJUiTwAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAAnxJREFUeAHtVT1oU1EU/qKVGkt+TCoqSTDVttopEdGmg6SixSGCaUGQglin6mCJkwhCq9TBrSLoaOKotqaDoCTYiqLN1DyHpiqaBF+GYFKTKNagEM85UnDIi2aQLDnwuPe+c+79vvudc97T4dyuChpo69BgaxJoEmjRcvhdAyisluC02lD49pWeIlL5DHbQWkd+8yYDvN0euO09SOdVhF9HYdYbKO4LwkoEUycuU1QFc29jMLeZEHo5XR8BBns4egvBhRl4O+1IfVbRDzmTwI0IxyMyDytRjHiGkFzJYDMRcFocmCdQ9jmtDgQO9UDJJBDSwFmP/ZaJao7bw1exkFZwcp9P1nF1GbEPChFTsdW4RRRikp4OF648uon+7l5kSzl8/1GGqc0A/YZWimvH48QLUWz+XawqAc0auHDvGtKfVARjM3hGmwddh+F3HxFgln1qLojUCqnS5ZF4fpciFZJEMP4xIYqwdVhslBqjFoy2Ai46MFvKw9luI5BeOfzJ0nPJ9caWVlw6OoqzB4fxJvsey9mk3J7JKOoS9mzrRPlnGWVSY/f2naIAp6ouBRQ1gZG+QblBmsBZbi6yO6eugxO8SP7Ag0kZ177lUhcEx3FOq10KNrwYodGuBaNNYPzYGExUbE7ZXJFbHCf5i9QZvO3G0xDcjt+pSOcykuPTfUPSBTqdDsFX05iNR1EscweVNAno/vYz4vwVVkua6z/fs7FvLYZH7hgmUG3PPxH439ZSyyk3qFHBWubfOyC5Z+NOqWU1FeD8j/vOSxfUY2a9iSQvynyWuiZwf1IztqYC/NE5c/ci6rUJ3xi8XQdknsxlasY2vAaav+MmgYYT+AVJmwEUXD4ZkgAAAABJRU5ErkJggg==' },
    ma: { ar: 'المغرب', svg: '<svg viewBox="0 0 16 12" aria-hidden="true"><rect width="16" height="12" fill="#E31D1C"/><path d="M11.2413 9.81323L8.0636 7.91089L4.89758 9.81323L7.94543 1.35034H8.08313L11.2413 9.81323ZM7.73352 4.11108L6.7179 6.94897L6.14075 8.34644L7.39075 7.44019L8.06262 7.03589L8.74622 7.44507L10.0255 8.34644L9.43274 6.97729L8.42297 4.14917L8.07141 2.79175L7.73352 4.11108Z" fill="#579D20"/><path d="M9.71021 6.73645L8.07935 7.89856L6.3313 6.73645L3.19263 4.11829H12.8079L9.71021 6.73645ZM6.36743 5.73743L8.07153 6.94446L9.76978 5.65637L10.7903 5.00989H5.17896L6.36743 5.73743Z" fill="#579D20"/></svg>' },
    fr: { ar: 'فرنسا', svg: '<svg viewBox="0 0 16 12" aria-hidden="true"><rect width="16" height="12" fill="#F7FCFF"/><path d="M11 0H16V12H11V0Z" fill="#F50100"/><path d="M0 0H6V12H0V0Z" fill="#2E42A5"/></svg>' },
    id: { ar: "إندونيسيا", svg: '<svg aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 24 18" fill="none"><g clip-path="url(#nkcfidc80931_3463)"><rect width="24" height="18" fill="white"/><path d="M-4 -3V21H28V-3H-4Z" fill-rule="evenodd" clip-rule="evenodd" fill="#F7FCFF"/><mask id="nkcfidm80931_3463" style="mask-type:luminance" maskUnits="userSpaceOnUse" x="-4" y="-3" width="32" height="24"><path d="M-4 -3V21H28V-3H-4Z" fill-rule="evenodd" clip-rule="evenodd" fill="white"/></mask><g mask="url(#nkcfidm80931_3463)"><path d="M-4 -3V9H28V-3H-4Z" fill-rule="evenodd" clip-rule="evenodd" fill="#E31D1C"/></g></g><defs><clipPath id="nkcfidc80931_3463"><rect width="24" height="18" fill="white"/></clipPath></defs></svg>', figma: 'Country Flags › Indonesia' },
    eg: { ar: "مصر", svg: '<svg aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 24 18" fill="none"><g clip-path="url(#nkcfegc80931_3500)"><rect width="24" height="18" fill="white"/><path d="M-4 -3V21H28V-3H-4Z" fill-rule="evenodd" clip-rule="evenodd" fill="#F7FCFF"/><mask id="nkcfegm80931_3500" style="mask-type:luminance" maskUnits="userSpaceOnUse" x="-4" y="-3" width="32" height="24"><path d="M-4 -3V21H28V-3H-4Z" fill-rule="evenodd" clip-rule="evenodd" fill="white"/></mask><g mask="url(#nkcfegm80931_3500)"><path d="M-4 -3V5H28V-3H-4Z" fill-rule="evenodd" clip-rule="evenodd" fill="#BF2714"/><path d="M-4 13V21H28V13H-4Z" fill-rule="evenodd" clip-rule="evenodd" fill="#272727"/><path d="M8.26027 7.22021L9.25922 7.26601L9.00847 12.7358L8.00952 12.69L8.26027 7.22021Z" fill="#C09302"/><path d="M9.30397 7.55981L10.3024 7.61626L10.0516 12.0516L9.05322 11.9951L9.30397 7.55981Z" fill="#C09302"/><path d="M10.3484 7.89185L11.3451 7.97362L11.0943 11.0296L10.0977 10.9479L10.3484 7.89185Z" fill="#C09302"/><path d="M15.7397 7.22021L14.7408 7.26601L14.9915 12.7358L15.9905 12.69L15.7397 7.22021Z" fill="#C09302"/><path d="M14.696 7.55981L13.6976 7.61626L13.9484 12.0516L14.9468 11.9951L14.696 7.55981Z" fill="#C09302"/><path d="M13.6516 7.89185L12.6549 7.97362L12.9057 11.0296L13.9023 10.9479L13.6516 7.89185Z" fill="#C09302"/><path d="M11.9733 12.3265L10.9985 12.1032L11.4111 10.3025L12.3859 10.5258L11.9733 12.3265Z" fill="#C09302"/><path d="M12.7193 12.3265L13.6941 12.1032L13.2815 10.3025L12.3068 10.5258L12.7193 12.3265Z" fill="#C09302"/><path d="M12.4722 12.3099H11.4722V10.542H12.4722V12.3099Z" fill="#C09302"/><path d="M10.6346 7.91309L11.6343 7.93761L11.5759 10.3185L10.5762 10.294L10.6346 7.91309Z" fill="#C09302"/><path d="M12.3736 7.91309L13.3733 7.93761L13.3149 10.3185L12.3152 10.294L12.3736 7.91309Z" fill="#C09302"/><path d="M9.33789 12.9227L9.59759 11.957C10.6586 12.2424 11.4734 12.3835 12.0289 12.3835C12.5845 12.3835 13.3992 12.2424 14.4602 11.957L14.7199 12.9227C13.5815 13.2289 12.6888 13.3835 12.0289 13.3835C11.369 13.3835 10.4763 13.2289 9.33789 12.9227Z" fill="#C09302"/><path d="M8.28233 7.22265C8.21567 6.56205 8.60231 6.11487 9.25757 6.17191C9.47303 6.19066 9.71502 6.2544 10.0373 6.36375C10.1315 6.39606 10.1315 6.39606 10.223 6.42846C10.6661 6.58606 10.7864 6.62657 10.8114 6.6319C10.7132 6.60966 11.0024 6.08689 11.0687 5.99878C11.0766 6.05474 11.0433 6.04677 10.9634 6.03077L10.0613 5.85024L10.7034 5.19149C10.9279 4.96123 11.2268 4.84705 11.5678 4.84705C11.6032 4.84705 11.6362 4.8454 11.7446 4.83874C11.8247 4.83387 11.8247 4.83387 11.9148 4.83014C12.5388 4.80992 12.9862 4.98636 12.9862 5.62801C12.9862 5.85757 13.0152 6.22672 13.0631 6.50677C13.0792 6.60098 13.1103 6.68916 13.0186 6.72789C13.0223 6.69447 13.2409 6.60822 13.5807 6.4661L13.6215 6.44905C14.609 6.0369 14.7243 5.99867 15.0426 6.19211C15.2548 6.32102 15.4567 6.55289 15.683 6.8986L14.8463 7.4463C14.7004 7.22332 14.5841 7.08802 14.5288 7.05023C14.6546 7.13763 14.2309 7.27832 14.0067 7.37189L13.9666 7.38866C13.1978 7.71018 13.0964 7.74854 12.8766 7.74854C12.2784 7.74854 12.0636 7.13578 12.0048 6.25823C11.8203 6.8658 11.2696 7.63255 10.8158 7.63255C10.6172 7.63255 10.7127 7.66398 9.88792 7.37064C9.80151 7.34005 9.80151 7.34005 9.71605 7.31074C9.46619 7.22596 9.28594 7.17841 9.17222 7.16826C9.17692 7.1629 9.19366 7.14489 9.21245 7.12879L8.28233 7.22265Z" fill="#C09302"/></g></g><defs><clipPath id="nkcfegc80931_3500"><rect width="24" height="18" fill="white"/></clipPath></defs></svg>', figma: 'Country Flags › Egypt' },
    pk: { ar: "باكستان", svg: '<svg aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 24 18" fill="none"><g clip-path="url(#nkcfpkc80931_3557)"><rect width="24" height="18" fill="white"/><path d="M4 -3H28V21H4V-3Z" fill-rule="evenodd" clip-rule="evenodd" fill="#2F8D00"/><path d="M-4 -3H4V21H-4V-3Z" fill-rule="evenodd" clip-rule="evenodd" fill="#F7FCFF"/><path d="M8.58398 13.6464C3.90357 10.2629 6.80754 3.51666 8.65649 3.24761C8.65649 3.24761 6.87476 8.72058 10.4194 11.0955C13.964 13.4703 18.4296 12.3067 18.4296 12.3067C17.7479 13.7778 13.2641 17.0295 8.58398 13.6464ZM14.9514 5.21287L17.1259 4.21781L15.9637 6.39368L18.1479 8.02265L15.3588 7.83414L13.9418 9.91679L13.6042 7.47161L11.1024 7.02621L13.4737 5.86612L13.3362 3.69439L14.9514 5.21287Z" fill="#F1F9FF"/></g><defs><clipPath id="nkcfpkc80931_3557"><rect width="24" height="18" fill="white"/></clipPath></defs></svg>', figma: 'Country Flags › Pakistan' },
    in: { ar: "الهند", svg: '<svg aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 24 18" fill="none"><g clip-path="url(#nkcfinc80931_3597)"><rect width="24" height="18" fill="white"/><path d="M-4 -3V21H28V-3H-4Z" fill-rule="evenodd" clip-rule="evenodd" fill="#F7FCFF"/><mask id="nkcfinm80931_3597" style="mask-type:luminance" maskUnits="userSpaceOnUse" x="-4" y="-3" width="32" height="24"><path d="M-4 -3V21H28V-3H-4Z" fill-rule="evenodd" clip-rule="evenodd" fill="white"/></mask><g mask="url(#nkcfinm80931_3597)"><path d="M-4 -3V5H28V-3H-4Z" fill-rule="evenodd" clip-rule="evenodd" fill="#FF8C1A"/><path d="M-4 13V21H28V13H-4Z" fill-rule="evenodd" clip-rule="evenodd" fill="#5EAA22"/><path d="M12 5C14.2091 5 16 6.79086 16 9C16 11.2091 14.2091 13 12 13C9.79086 13 8 11.2091 8 9C8 6.79086 9.79086 5 12 5ZM12 6C10.3431 6 9 7.34315 9 9C9 10.6569 10.3431 12 12 12C13.6569 12 15 10.6569 15 9C15 7.34315 13.6569 6 12 6Z" fill="#3D58DB"/><path d="M11.9944 9.86071L11.4236 12.9813L11.7551 9.82629L10.3282 12.6596L11.5351 9.72583L9.36777 12.0424L11.3523 9.56746L8.62014 11.1796L11.2216 9.36401L8.14587 10.1411L11.1534 9.13197L7.9834 9.01105L11.1534 8.89013L8.14587 7.881L11.2216 8.65808L8.62014 6.84251L11.3523 8.45464L9.36777 5.9797L11.5351 8.29627L10.3282 5.36247L11.7551 8.1958L11.4236 5.04083L11.9944 8.16139L12.5653 5.04083L12.2338 8.1958L13.6607 5.36247L12.4538 8.29627L14.6211 5.9797L12.6366 8.45464L15.3688 6.84251L12.7673 8.65808L15.843 7.881L12.8355 8.89013L16.0055 9.01105L12.8355 9.13197L15.843 10.1411L12.7673 9.36401L15.3688 11.1796L12.6366 9.56746L14.6211 12.0424L12.4538 9.72583L13.6607 12.6596L12.2338 9.82629L12.5653 12.9813L11.9944 9.86071Z" fill-rule="evenodd" clip-rule="evenodd" fill="#3D58DB"/></g></g><defs><clipPath id="nkcfinc80931_3597"><rect width="24" height="18" fill="white"/></clipPath></defs></svg>', figma: 'Country Flags › India' },
    bd: { ar: "بنغلادش", svg: '<svg aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 24 18" fill="none"><g clip-path="url(#nkcfbdc80931_3640)"><rect width="24" height="18" fill="white"/><rect x="-4" y="-3" width="32" height="24" fill="#38A17E"/><path d="M9 16C12.866 16 16 12.866 16 9C16 5.13401 12.866 2 9 2C5.13401 2 2 5.13401 2 9C2 12.866 5.13401 16 9 16Z" fill-rule="evenodd" clip-rule="evenodd" fill="#F72E45"/></g><defs><clipPath id="nkcfbdc80931_3640"><rect width="24" height="18" fill="white"/></clipPath></defs></svg>', figma: 'Country Flags › Bangladesh' },
    tr: { ar: "تركيا", svg: '<svg aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 24 18" fill="none"><g clip-path="url(#nkcftrc80931_3676)"><rect width="24" height="17.25" fill="white"/><path d="M-4 -3V21H28V-3H-4Z" fill-rule="evenodd" clip-rule="evenodd" fill="#E31D1C"/><mask id="nkcftrm80931_3676" style="mask-type:luminance" maskUnits="userSpaceOnUse" x="-4" y="-3" width="32" height="24"><path d="M-4 -3V21H28V-3H-4Z" fill-rule="evenodd" clip-rule="evenodd" fill="white"/></mask><g mask="url(#nkcftrm80931_3676)"><path d="M11.7501 1.0858C13.6031 1.08269 15.8637 2.16158 16.5142 3.69739C16.5142 3.69739 14.4414 2.5028 12.0875 3.06556C9.73383 3.62841 8.24505 5.70683 8.22667 8.16595C8.20721 10.7932 9.88424 12.5856 12.0255 13.1131C14.1555 13.6378 16.3999 12.4 16.4237 12.3868C16.1485 13.2016 14.8206 15.1166 12.0215 15.1213C8.52975 15.127 4.55947 12.6008 4.59233 8.1659C4.62428 3.88844 8.3011 1.09171 11.7501 1.0858ZM18.4092 6.84253L20.6289 6.09469L19.2665 7.99864L21.3419 9.78398L18.7219 9.59335L17.1358 11.4973L17.1774 8.95907L14.7697 8.11034L16.9038 7.32688L16.8235 5.07892L18.4092 6.84253Z" fill="#F7FCFF"/></g></g><defs><clipPath id="nkcftrc80931_3676"><rect width="24" height="17.25" fill="white"/></clipPath></defs></svg>', figma: 'Country Flags › Turkey' }
  };
  function Flag(p) { var f = FLAGS[p.code]; if (!f) return null; return h('span', { className: 'nkc-flag', role: 'img', 'aria-label': f.ar, dangerouslySetInnerHTML: { __html: f.svg || '<img alt="" src="' + f.img + '">' } }); }
  var NAFATH = '<svg viewBox="0 0 39 20" fill="none" aria-hidden="true"><path d="M27.2074 15.3655C27.3054 15.3786 27.3643 15.3917 27.4231 15.3917C28.815 15.3917 30.2134 15.3983 31.6053 15.3851C32.4352 15.3786 32.9123 14.939 32.9384 14.1122C32.9776 12.7343 32.9776 11.3564 32.9776 9.97847C32.9776 9.72257 33.0495 9.57822 33.2848 9.46011C33.997 9.10579 34.6897 8.72523 35.3955 8.35778C35.4804 8.31185 35.5719 8.27248 35.6896 8.21999C35.6961 8.31185 35.7092 8.37747 35.7092 8.44964C35.7092 10.359 35.7418 12.2684 35.6961 14.1778C35.6634 15.6082 35.0818 16.7827 33.7945 17.5242C33.1345 17.9047 32.4026 18.0425 31.6576 18.0425C29.5599 18.0557 27.4688 18.0557 25.3712 18.0425C24.8353 18.036 24.2995 17.9244 23.7636 17.9047C23.4042 17.8916 23.0448 17.9769 22.6788 17.9966C22.0711 18.0229 21.4568 18.0425 20.8491 18.0491C19.1305 18.0557 17.4118 18.0688 15.6932 18.0425C15.1835 18.036 14.6541 17.9638 14.164 17.8194C12.6806 17.3601 11.8834 16.2906 11.6285 14.788C11.5763 14.4665 11.5632 14.1385 11.5632 13.8104C11.5567 11.0217 11.5632 8.23312 11.5567 5.44448C11.5567 5.20827 11.6155 5.07704 11.8311 4.97206C12.5499 4.61118 13.2557 4.23061 13.968 3.86317C14.0529 3.81724 14.1444 3.77787 14.2817 3.71225C14.2817 3.87629 14.2817 3.9944 14.2817 4.1125C14.2817 7.23577 14.2817 10.3656 14.2817 13.4889C14.2817 13.7316 14.2947 13.981 14.3274 14.2238C14.4254 14.9521 14.824 15.372 15.5494 15.3851C17.0263 15.4114 18.4966 15.3917 19.9734 15.3917C19.9996 15.3917 20.0323 15.372 20.0976 15.3523C20.0323 15.2211 19.9734 15.0964 19.9081 14.9783C18.8625 13.1542 19.1566 10.7002 20.3655 9.25671C21.0843 8.39059 22.0188 7.91816 23.1297 7.81974C24.2602 7.72132 25.345 7.8788 26.273 8.61368C27.2793 9.40762 27.7956 10.4706 27.9589 11.7304C28.1288 12.9836 27.9001 14.145 27.2532 15.2277C27.2466 15.2473 27.2401 15.2867 27.2074 15.3655ZM25.4169 12.2094C25.3646 11.9994 25.3189 11.6057 25.162 11.2645C24.8418 10.569 24.2537 10.2869 23.4957 10.3262C22.8161 10.3656 22.326 10.7134 22.0907 11.3564C21.6071 12.649 22.1887 14.2894 23.3584 14.998C23.5676 15.1227 23.7375 15.1292 23.94 14.9914C24.868 14.3747 25.3712 13.5151 25.4169 12.2094Z" fill="#0A9A8F"/><path d="M4.50603 10.1974C4.9504 9.42967 5.39476 8.6751 5.84566 7.90084C6.72786 8.43232 7.51203 9.04254 8.13937 9.82992C9.32216 11.2997 9.72731 12.9926 9.53127 14.8495C9.48553 15.3022 9.38751 15.7615 9.23067 16.188C8.83858 17.2772 8.00213 17.9137 6.89122 17.9662C4.89159 18.058 2.89195 18.0187 0.885774 18.0383C0.879239 18.0383 0.86617 18.0318 0.833496 18.0121C0.859635 17.9465 0.87924 17.8677 0.911913 17.8021C1.2844 17.0804 1.66995 16.3586 2.03589 15.6303C2.12738 15.4531 2.23194 15.3875 2.43451 15.3875C3.44087 15.4006 4.44722 15.3613 5.45358 15.4006C6.63637 15.4466 6.86509 14.7379 6.83895 13.8915C6.7932 12.343 6.04824 11.2078 4.77396 10.3876C4.70208 10.3286 4.61713 10.2695 4.50603 10.1974Z" fill="#0A9A8F"/><path d="M34.4024 2.94165C35.278 2.94165 35.8335 3.49281 35.8335 4.36549C35.8335 5.31035 35.3499 5.81558 34.4285 5.8287C33.5529 5.84183 32.9909 5.27754 32.9843 4.37862C32.9843 3.50594 33.5333 2.94165 34.4024 2.94165Z" fill="#0A9A8F"/><path d="M7.27717 4.37862C7.27717 5.34972 6.80014 5.84183 5.8722 5.8287C4.99001 5.81558 4.43455 5.23817 4.44109 4.35237C4.45415 3.48625 5.01614 2.94165 5.89834 2.94165C6.76093 2.94821 7.27717 3.48625 7.27717 4.37862Z" fill="#0A9A8F"/><path d="M25.0438 4.68975C25.0373 5.65429 24.5994 6.10703 23.6519 6.10703C22.7436 6.10703 22.2208 5.57555 22.2208 4.65694C22.2208 3.75802 22.7632 3.23966 23.6846 3.24622C24.5537 3.25279 25.0438 3.78427 25.0438 4.68975Z" fill="#0A9A8F"/></svg>';

  /* Answers / Property 1=Nafath (80473:2443) */
  function NafathAnswer(p) { return h('button', { type: 'button', className: 'nkc-ans nafath', onClick: p.onClick, 'data-figma': '80473:2443', 'aria-label': 'نعم، توثيق البيانات عبر نفاذ' }, h('span', null, p.label || 'نعم، توثيق البيانات عبر'), h('span', { className: 'nkc-nafath', dangerouslySetInnerHTML: { __html: NAFATH } })); }
  /* CTA Kind=Ghost Size=SM (80476:1823) */
  function SkipNafath(p) { return h('div', { className: 'nkc-skip', 'data-figma': '80476:1823' }, h(N.Button, { kind: 'ghost', size: p.size || 'sm', full: true, onClick: p.onClick }, p.label || 'لا، لست مواطنًا أو مقيمًا. المتابعة بدون نفاذ')); }
  /* Answers / Property 1=Nationality Search (80473:2457) */
  function NationalitySearch(p) {
    var o = React.useState(false), open = o[0], setOpen = o[1];
    var q = React.useState(''), query = q[0], setQuery = q[1];
    var opts = Object.keys(FLAGS).filter(function (k) { return (p.exclude || []).indexOf(k) < 0 && FLAGS[k].ar.indexOf(query) > -1; });
    return h('div', { className: 'nkc-natsearch', 'data-figma': '80473:2457' },
      open ? h('label', { className: 'nkc-ans search open' }, FigIcon('global', 20), h('input', { autoFocus: true, value: query, placeholder: 'ابحث عن الجنسية', onChange: function (e) { setQuery(e.target.value); }, 'aria-label': 'ابحث عن الجنسية' }), Ic('search-01', 'nr'))
        : h('button', { type: 'button', className: 'nkc-ans search', onClick: function () { setOpen(true); } }, h('span', { className: 'lead' }, FigIcon('global', 20), h('span', { className: 'ph' }, p.placeholder || 'اختر الجنسية')), Ic('search-01', 'nr')),
      open ? h('div', { className: 'nkc-natlist', role: 'listbox', 'aria-label': 'الجنسيات' }, opts.length ? opts.map(function (k) { return h('button', { key: k, type: 'button', role: 'option', className: 'nkc-natopt', onClick: function () { setOpen(false); setQuery(''); if (p.onPick) p.onPick(k); } }, h(Flag, { code: k }), h('span', null, FLAGS[k].ar)); }) : h('div', { className: 'nkc-natempty' }, 'لا توجد نتائج')) : null);
  }
  /* "جنسياتك المضافة" + Nationalities chips (80470:16139 · 80470:16140) */
  function AddedNationalities(p) {
    if (!p.items || !p.items.length) return null;
    return h('div', { className: 'nkc-added', 'data-figma': '80470:16140' }, h('div', { className: 'nkc-added-lbl' }, p.label || 'جنسياتك المضافة'),
      h('div', { className: 'nkc-added-row' }, p.items.map(function (k) { return h('span', { key: k, className: 'nkc-natchip' }, h('button', { type: 'button', className: 'x', 'aria-label': 'إزالة ' + FLAGS[k].ar, onClick: function () { if (p.onRemove) p.onRemove(k); } }, Ic('cancel-circle', 'sm')), h('span', null, FLAGS[k].ar), h(Flag, { code: k })); })));
  }
  /* CTA Kind=Secondary Size=MD Icon=Left (80473:1614 / 80474:1433): a chosen nationality row */
  function NationalityRow(p) { return h('div', { className: 'nkc-natrow-wrap', 'data-figma': '80473:1614' }, h(N.Button, { kind: 'secondary', size: 'md', full: true, className: 'nkc-btn-fig', onClick: p.onClick }, h(F, null, h('span', null, p.label || 'الجنسية'), h(Flag, { code: p.code })))); }

  /* OTP question (Figma 80607:11146, named "User=User, Style=Slots") */
  function Otp(p) {
    var len = p.length || 4;
    var v = React.useState(Array(len).fill('')), val = v[0], setVal = v[1];
    var s = React.useState(p.seconds || 59), secs = s[0], setSecs = s[1];
    var refs = React.useRef([]);
    React.useEffect(function () { if (secs <= 0) return; var t = setTimeout(function () { setSecs(secs - 1); }, 1000); return function () { clearTimeout(t); }; }, [secs]);
    function set(i, x) { var d = x.replace(/[^0-9٠-٩]/g, '').slice(-1).replace(/[٠-٩]/g, function (c) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(c)); }); var n = val.slice(); n[i] = d; setVal(n); if (d && refs.current[i + 1]) refs.current[i + 1].focus(); }
    var full = val.every(Boolean);
    return h(Question, { figma: '80607:11146', type: p.type || 'التحقق من البريد الإلكتروني', typeFig: p.type ? null : 'mail-at-sign-01', typeIcon: 'rawdah', onBack: p.onBack, title: p.title || 'تم إرسال رمز التحقق عبر البريد الإلكتروني إلى', cta: 'التأكيد والمتابعة',
      extra: h('div', { className: 'nkc-otp-to' }, h('span', { className: 'email', dir: 'ltr' }, p.email || 'moha@example.com'), h(Trail, { icon: 'edit', onClick: p.onEditEmail }, 'تعديل')), ctaState: full ? 'default' : 'disabled', onConfirm: function () { if (full && p.onConfirm) p.onConfirm(val.join('')); } },
      h('div', { className: 'nkc-otp' }, h('label', { className: 'nkc-otp-lbl', id: 'otpl' }, 'أدخل رمز التحقق'),
        h('div', { className: 'nkc-otp-fields', dir: 'ltr', role: 'group', 'aria-labelledby': 'otpl' }, val.map(function (x, i) { return h('input', { key: i, ref: function (el) { refs.current[i] = el; }, className: 'nkc-otp-box', inputMode: 'numeric', autoComplete: i === 0 ? 'one-time-code' : 'off', maxLength: 1, value: x, 'aria-label': 'الرقم ' + (i + 1), onChange: function (e) { set(i, e.target.value); }, onKeyDown: function (e) { if (e.key === 'Backspace' && !val[i] && refs.current[i - 1]) refs.current[i - 1].focus(); } }); })),
        h('div', { className: 'nkc-resend', 'aria-live': 'polite' }, secs > 0 ? h(F, null, Ic('time-02', 'nr'), h('span', null, 'يمكنك طلب رمز جديد بعد'), h('span', { className: 'nkc-timer' }, '00:' + String(secs).padStart(2, '0'))) : h(Trail, { dlIcon: 'return-request', onClick: function () { setSecs(p.seconds || 59); setVal(Array(len).fill('')); } }, 'أرسل رمزًا جديدًا'))));
  }

  /* Media Cards / Type=Flight, chat package card (80477:4939 …) — image comes from the CMS */
  /* Package card = DL MediaCard (Nusuk DL "Media Cards", kind hajj, fade surface, price + cart). Replaces the earlier hand-built card (Figma 80477:4939). */
  function PackageCard(p) {
    return h('div', { className: 'nkc-pkgwrap', style: { width: p.width || 300 }, 'data-figma': p.figma || '80477:4939', 'data-dl': 'MediaCard' },
      h(N.MediaCard, { kind: 'hajj', kindLabel: p.from, surface: 'fade', image: p.image, imageAlt: p.title, title: p.title, tags: p.desc ? [p.desc] : null, selected: !!p.best, selectedLabel: 'خيارك الأفضل', priceLabel: 'ابتداءً من', price: p.price || '8,000', cart: true, cartProps: { onClick: p.onAdd }, width: '100%' }));
  }

  var PACKAGES = [
    { flag: 'sa', best: true, from: 'الحج من داخل المملكة', title: 'باقات الحج للمواطنين والمقيمين', desc: 'للمواطنين والمقيمين إقامة نظامية داخل المملكة، عبر باقات الحج المحلية.', figma: '80477:4939' },
    { flag: 'ma', from: 'الحج من دولة المغرب', title: 'باقات الحج من المغرب', desc: 'للحجاج من المغرب عبر شركات الحج والعمرة المعتمدة، وفق الأنظمة المعمول بها.', figma: '80477:4940' },
    { flag: 'fr', from: 'الحج من دولة فرنسا', title: 'باقات الحج من فرنسا', desc: 'للمواطنين الفرنسيين والمقيمين حاملي الإقامة النظامية، بعد استيفاء المتطلبات، مباشرةً عبر نسك.', figma: '80477:4941' }
  ];
  /* Hajj Packgaes carousel (80477:11127) + DL Pagination (80478:12232) */
  function Packages(p) {
    var items = p.items || PACKAGES, ref = React.useRef(null);
    var a = React.useState(0), active = a[0], setActive = a[1];
    function onScroll() { var el = ref.current; if (!el) return; var w = el.firstChild ? el.firstChild.getBoundingClientRect().width + 8 : 308; setActive(Math.min(items.length - 1, Math.round(Math.abs(el.scrollLeft) / w))); }
    return h('div', { className: 'nkc-pkgs', 'data-figma': '80477:11127' },
      h('div', { className: 'nkc-pkgs-track', ref: ref, onScroll: onScroll, role: 'list', 'aria-label': 'باقات الحج' }, items.map(function (x, i) { return h('div', { key: i, role: 'listitem' }, h(PackageCard, Object.assign({ width: 300, onAdd: p.onAdd }, x))); })),
      items.length > 1 ? h('div', { className: 'nkc-pkgs-dots', 'data-figma': '80478:12232' }, h(N.Pagination, { count: items.length, active: active })) : null);
  }

  /* ---------- Registry: Figma ↔ code map (drives the handoff page and future syncs) ---------- */
  var FILE = 'b2JRq5iuFo8rvl354ggpjR';
  /* Icons used by the 80607:* registration variants that are NOT in the DL bundle (components/bundle.js HI map, 8 Nov 2026).
     Exported from Figma with exportAsync(SVG_STRING) on 11 Nov 2026; fills switched to currentColor (rajhi keeps its brand blue).
     Handoff: request these from the DL Manager so they ship in 🎨 Icons / the DL bundle; then delete this map. */
  var FIG_ICONS = {
    /* earth, global, mail-01 (Hugeicons Stroke, exported from 💬 Chat UI 25 Nov 2026): not in the DL icon set */
    'earth': ['0 0 16 16', [['M2.97657 2.88869C4.26934 1.61796 6.04361 0.833252 8.00016 0.833252C8.45922 0.833252 8.90865 0.876478 9.34447 0.959221C12.6599 1.58869 15.1668 4.50101 15.1668 7.99992C15.1668 8.41291 15.1318 8.81812 15.0646 9.21264C14.4881 12.5932 11.5451 15.1666 8.00016 15.1666C4.04212 15.1666 0.833496 11.958 0.833496 7.99992C0.833496 5.99871 1.6544 4.18832 2.97657 2.88869ZM4.28617 3.07662C4.57609 3.27052 4.82636 3.53192 5.09996 3.82101C5.98885 4.76024 6.75186 4.73523 7.16891 4.51489C7.33484 4.42723 7.39016 4.34783 7.41946 4.28872C7.45933 4.20828 7.47483 4.12306 7.50713 3.94553C7.50868 3.93704 7.51026 3.92834 7.51189 3.91941C7.54318 3.74772 7.59242 3.4899 7.75577 3.24319C7.92677 2.98496 8.18666 2.78815 8.55113 2.64373C8.7693 2.55729 8.86917 2.42 8.9081 2.27666C8.93692 2.17052 8.93721 2.03953 8.89753 1.89801C8.60482 1.85536 8.30521 1.83325 8.00016 1.83325C6.6054 1.83325 5.31937 2.29584 4.28617 3.07662ZM9.92863 2.14065C9.92663 2.27435 9.90868 2.40789 9.87315 2.53872C9.74884 2.9965 9.42057 3.37487 8.9195 3.57341C8.69734 3.66144 8.62227 3.74588 8.58956 3.79529C8.5492 3.85623 8.52599 3.93243 8.49568 4.09872C8.49306 4.11308 8.49035 4.12855 8.48746 4.14501C8.46167 4.29194 8.42204 4.51771 8.31546 4.73277C8.18445 4.99711 7.96992 5.22269 7.63604 5.39908C6.72025 5.8829 5.48401 5.68162 4.37365 4.50838C3.95492 4.06594 3.74037 3.87108 3.49539 3.78861C2.46406 4.89127 1.8335 6.37155 1.8335 7.99992C1.8335 11.0822 4.09491 13.6364 7.04911 14.0937C7.03977 14.0404 7.03359 13.9862 7.03062 13.931C7.00845 13.5187 7.17194 13.1388 7.3505 12.8317C7.61082 12.3841 7.68993 12.2393 7.73085 12.0752C7.77429 11.9008 7.7779 11.6914 7.7779 11.0962C7.7779 10.768 7.82582 10.4372 7.97276 10.1415C8.12558 9.83405 8.37008 9.59611 8.70309 9.44222C9.32609 9.15432 10.231 9.17428 11.4316 9.41439C11.5695 9.44197 11.7144 9.42113 11.9053 9.34263C12.0639 9.27741 12.2154 9.19059 12.4021 9.08371C12.4603 9.05034 12.522 9.01502 12.5883 8.97779C12.9916 8.75152 13.5092 8.49218 14.1441 8.53328C14.1591 8.35758 14.1668 8.1797 14.1668 7.99992C14.1668 5.26798 12.3899 2.95017 9.92863 2.14065ZM13.9757 9.5298C13.6824 9.53899 13.406 9.66567 13.0776 9.84989C13.0324 9.87529 12.9845 9.90277 12.9347 9.93142C12.7385 10.0441 12.5108 10.1749 12.2857 10.2675C11.9861 10.3907 11.6325 10.4744 11.2354 10.395C10.055 10.1589 9.43215 10.2069 9.12259 10.35C8.98932 10.4116 8.91636 10.4898 8.86827 10.5866C8.81432 10.6952 8.7779 10.8567 8.7779 11.0962C8.7779 11.1188 8.77791 11.1411 8.77792 11.163C8.77806 11.6662 8.77816 12.0081 8.70117 12.317C8.6218 12.6354 8.46395 12.9066 8.24449 13.2837C8.23477 13.3004 8.22492 13.3173 8.21495 13.3344C8.07142 13.5812 8.02261 13.7552 8.02918 13.8773C8.03296 13.9475 8.05658 14.0436 8.17864 14.1641C10.9771 14.0845 13.3095 12.1401 13.9757 9.5298Z', null, 'evenodd']]],
    'global': ['0 0 20 20', [['M10 1.04199C14.9475 1.04199 18.958 5.05245 18.958 10C18.958 14.1956 16.0736 17.7158 12.1797 18.6895V18.6914L12.1777 18.6904C11.4805 18.8646 10.7512 18.958 10 18.958C5.05245 18.958 1.04199 14.9476 1.04199 10C1.04199 5.05245 5.05245 1.04199 10 1.04199ZM7.71875 2.63477C4.90562 3.5051 2.78265 5.94306 2.36719 8.92773C2.89196 9.31239 3.53213 9.60156 4.24023 9.60156C4.79533 9.60156 5.274 9.62786 5.67578 9.70312C6.07829 9.77856 6.44778 9.91141 6.74805 10.1572C7.37312 10.6691 7.46481 11.4708 7.46484 12.2959C7.46484 13.1448 7.46713 13.5027 7.5127 13.8076C7.55638 14.0997 7.64079 14.3506 7.86328 14.9883C8.11479 15.7092 8.28344 16.5852 7.88379 17.4111C8.55645 17.6028 9.26583 17.708 10 17.708C10.4846 17.708 10.9582 17.6607 11.418 17.5752C11.8401 16.901 12.0291 16.3886 12.0967 15.9932C12.1741 15.5392 12.1012 15.1986 11.9795 14.8896C11.9149 14.7257 11.8372 14.5717 11.749 14.3975L11.7432 14.3867C11.6612 14.2248 11.5641 14.0329 11.4912 13.834C11.3264 13.3839 11.2765 12.8688 11.5811 12.2852C11.7984 11.8685 12.1136 11.626 12.4912 11.5068C12.7809 11.4155 13.1069 11.4024 13.3623 11.3916C13.3885 11.3905 13.4139 11.3888 13.4385 11.3877C14.0006 11.362 14.6125 11.3159 15.3633 10.7764C16.1734 10.1942 16.9864 10.1193 17.7002 10.2881C17.7037 10.1925 17.708 10.0965 17.708 10C17.708 8.29703 17.1549 6.72393 16.2197 5.44824C15.6767 5.57044 15.1109 5.8464 14.6934 6.38672C14.0162 7.26327 13.2895 7.80268 12.5527 8.01953C11.8018 8.24051 11.0926 8.10865 10.5264 7.74219C9.68843 7.19969 9.57972 6.44185 9.50879 5.94531C9.50453 5.91546 9.50024 5.88625 9.49609 5.8584C9.45749 5.59892 9.42327 5.44252 9.35352 5.31348C9.29539 5.20599 9.18937 5.07766 8.92676 4.9502C8.23787 4.61573 7.86253 3.99314 7.74805 3.33301C7.70848 3.1048 7.70011 2.86992 7.71875 2.63477ZM17.5537 11.541C17.0893 11.3927 16.5991 11.4271 16.0928 11.791C15.0473 12.5424 14.1418 12.6072 13.4961 12.6367H13.4951C13.1562 12.6522 12.9927 12.6596 12.8672 12.6992C12.7997 12.7205 12.7509 12.7456 12.6895 12.8633C12.5835 13.0664 12.5916 13.2038 12.665 13.4043C12.7097 13.5264 12.7746 13.6558 12.8643 13.833L12.8711 13.8457C12.9544 14.0103 13.0555 14.2098 13.1426 14.4307C13.3288 14.9034 13.4529 15.4774 13.3291 16.2031C13.2828 16.4747 13.202 16.7604 13.083 17.0645C15.3506 16.0735 17.0496 14.0252 17.5537 11.541ZM2.30078 10.3564C2.43395 13.2818 4.19726 15.781 6.7041 16.9688C6.94977 16.5632 6.91805 16.0714 6.68359 15.3994C6.678 15.3834 6.6715 15.3673 6.66602 15.3516C6.46511 14.7759 6.33929 14.4136 6.27637 13.9932C6.21527 13.5846 6.2148 13.1273 6.21484 12.3584C6.21485 12.338 6.21484 12.3167 6.21484 12.2959C6.2148 11.4658 6.08909 11.233 5.95605 11.124C5.87723 11.0596 5.73273 10.9855 5.44531 10.9316C5.15655 10.8775 4.76835 10.8516 4.24023 10.8516C3.51115 10.8516 2.85807 10.6467 2.30078 10.3564ZM10 2.29199C9.67315 2.29199 9.35131 2.31403 9.03516 2.35352C8.95702 2.62053 8.9393 2.88701 8.97949 3.11914C9.03757 3.45402 9.20606 3.69565 9.47266 3.8252C9.94307 4.05352 10.2566 4.35536 10.4531 4.71875C10.638 5.06078 10.694 5.41676 10.7324 5.6748C10.7335 5.68205 10.7353 5.68915 10.7363 5.69629C10.8149 6.22465 10.8503 6.4631 11.2061 6.69336C11.4727 6.86585 11.8051 6.93619 12.1992 6.82031C12.6078 6.70008 13.1319 6.3637 13.7041 5.62305C14.169 5.02124 14.7439 4.646 15.3154 4.4209C13.9323 3.10273 12.0615 2.29199 10 2.29199Z', null]]],
    'mail-01': ['0 0 16 16', [['M13.333 2.16699C14.3455 2.16699 15.167 2.98748 15.167 4V12C15.167 13.0125 14.3455 13.833 13.333 13.833H2.66699C1.65447 13.833 0.833008 13.0125 0.833008 12V4C0.833008 2.98748 1.65447 2.16699 2.66699 2.16699H13.333ZM8.82031 8.14941C8.30431 8.40739 7.6967 8.40729 7.18066 8.14941L1.83301 5.47559V12C1.83301 12.4602 2.20675 12.833 2.66699 12.833H13.333C13.7932 12.833 14.167 12.4602 14.167 12V5.47559L8.82031 8.14941ZM2.66699 3.16699C2.20675 3.16699 1.83301 3.53976 1.83301 4V4.35742L7.62793 7.25488C7.86244 7.37199 8.13858 7.3721 8.37305 7.25488L14.167 4.35742V4C14.167 3.53976 13.7932 3.16699 13.333 3.16699H2.66699Z', null]]],
    'mail-at-sign-01': ['0 0 16 16', 'M12 8.167C13.749 8.167 15.167 9.584 15.167 11.333V11.63C15.167 12.397 14.544 13.019 13.777 13.019C13.351 13.018 12.97 12.827 12.715 12.524C12.506 12.65 12.261 12.723 12 12.723C11.233 12.723 10.611 12.1 10.611 11.333C10.612 10.566 11.233 9.944 12 9.944C12.767 9.944 13.389 10.566 13.389 11.333V11.63C13.389 11.844 13.563 12.018 13.777 12.019C13.992 12.019 14.167 11.845 14.167 11.63V11.333C14.167 10.137 13.197 9.167 12 9.167C10.804 9.167 9.833 10.137 9.833 11.333C9.833 12.53 10.803 13.5 12 13.5C12.276 13.5 12.5 13.724 12.5 14C12.5 14.276 12.276 14.5 12 14.5C10.251 14.5 8.833 13.082 8.833 11.333C8.833 9.584 10.251 8.167 12 8.167ZM13.333 1.5C14.345 1.5 15.167 2.321 15.167 3.333V6.667C15.167 6.943 14.943 7.167 14.667 7.167C14.391 7.167 14.167 6.943 14.167 6.667V4.809L8.82 7.482C8.304 7.74 7.697 7.74 7.181 7.482L1.833 4.809V11.333C1.833 11.793 2.207 12.167 2.667 12.167H7.333C7.609 12.167 7.833 12.391 7.833 12.667C7.833 12.943 7.609 13.167 7.333 13.167H2.667C1.654 13.167 0.833 12.346 0.833 11.333V3.333C0.833 2.321 1.655 1.5 2.667 1.5H13.333ZM12 10.944C11.785 10.944 11.612 11.118 11.611 11.333C11.611 11.548 11.785 11.723 12 11.723C12.215 11.723 12.389 11.548 12.389 11.333C12.389 11.118 12.215 10.944 12 10.944ZM2.667 2.5C2.207 2.5 1.833 2.873 1.833 3.333V3.69L7.628 6.588C7.862 6.705 8.139 6.705 8.373 6.588L14.167 3.69V3.333C14.167 2.873 13.793 2.5 13.333 2.5H2.667Z'],
    'security-password': ['0 0 16 16', 'M12.62 10.405C12.764 10.17 13.072 10.096 13.308 10.24C13.543 10.384 13.618 10.692 13.474 10.928C12.035 13.277 9.49 14.612 8.564 15.041C8.204 15.208 7.796 15.208 7.436 15.041C6.51 14.612 3.965 13.277 2.526 10.928C2.382 10.692 2.457 10.384 2.692 10.24C2.928 10.096 3.236 10.17 3.38 10.405C4.657 12.491 6.969 13.722 7.856 14.134C7.95 14.177 8.05 14.177 8.144 14.134C9.031 13.722 11.343 12.491 12.62 10.405ZM3 7.293L3.313 6.98C3.509 6.785 3.825 6.784 4.021 6.979C4.216 7.174 4.215 7.491 4.021 7.686L3.707 8L4.021 8.313C4.216 8.509 4.216 8.825 4.021 9.02C3.825 9.215 3.509 9.215 3.313 9.02L3 8.707L2.687 9.02C2.491 9.215 2.175 9.216 1.979 9.02C1.784 8.825 1.785 8.509 1.979 8.313L2.293 8L1.979 7.687C1.784 7.492 1.785 7.176 1.979 6.98C2.175 6.785 2.491 6.784 2.687 6.979L3 7.293ZM6.334 7.293L6.646 6.98C6.842 6.785 7.158 6.784 7.354 6.979C7.549 7.174 7.549 7.491 7.354 7.686L7.041 8L7.354 8.313C7.549 8.509 7.549 8.825 7.354 9.02C7.158 9.215 6.842 9.215 6.646 9.02L6.334 8.707L6.02 9.02C5.824 9.215 5.508 9.216 5.313 9.02C5.117 8.825 5.118 8.507 5.313 8.312L5.627 8L5.313 7.687C5.118 7.492 5.118 7.176 5.313 6.98C5.508 6.785 5.824 6.785 6.02 6.979L6.334 7.293ZM9.668 7.293L9.979 6.98C10.175 6.785 10.491 6.784 10.687 6.979C10.882 7.174 10.882 7.491 10.688 7.686L10.375 8L10.688 8.313C10.882 8.509 10.882 8.825 10.687 9.02C10.491 9.215 10.174 9.215 9.979 9.019L9.668 8.707L9.353 9.02C9.157 9.215 8.84 9.215 8.646 9.019C8.451 8.824 8.452 8.507 8.647 8.312L8.961 8L8.647 7.687C8.452 7.492 8.451 7.176 8.646 6.98C8.84 6.785 9.157 6.785 9.353 6.979L9.668 7.293ZM13.001 7.293L13.313 6.98C13.507 6.785 13.824 6.785 14.02 6.979C14.215 7.174 14.216 7.491 14.022 7.686L13.709 8L14.022 8.314C14.216 8.51 14.215 8.827 14.02 9.021C13.824 9.216 13.507 9.215 13.313 9.019L13.001 8.707L12.687 9.021C12.491 9.216 12.173 9.215 11.979 9.019C11.784 8.824 11.785 8.507 11.981 8.312L12.294 8L11.981 7.687C11.785 7.493 11.784 7.176 11.979 6.98C12.173 6.785 12.491 6.785 12.687 6.979L13.001 7.293ZM7.223 1.026C7.707 0.77 8.293 0.77 8.777 1.026C9.579 1.45 11.221 2.214 13.19 2.556C13.916 2.683 14.5 3.303 14.5 4.082V5.333C14.5 5.609 14.276 5.833 14 5.833C13.724 5.833 13.5 5.609 13.5 5.333V4.082C13.5 3.828 13.304 3.591 13.018 3.541C10.907 3.174 9.161 2.361 8.31 1.91C8.118 1.808 7.882 1.808 7.69 1.91C6.839 2.361 5.094 3.174 2.982 3.541C2.696 3.591 2.5 3.828 2.5 4.082V5.333C2.5 5.609 2.276 5.833 2 5.833C1.724 5.833 1.5 5.609 1.5 5.333V4.082C1.5 3.303 2.085 2.683 2.811 2.556C4.779 2.214 6.421 1.45 7.223 1.026Z'],
    'view': ['0 0 24 24', 'M12 4.25C14.328 4.25 16.43 5.363 18.097 6.658C19.772 7.96 21.085 9.505 21.852 10.506C22.532 11.394 22.532 12.606 21.852 13.494C21.085 14.495 19.772 16.04 18.097 17.342C16.43 18.637 14.328 19.75 12 19.75C9.671 19.75 7.569 18.637 5.903 17.342C4.227 16.04 2.914 14.495 2.147 13.494C1.466 12.606 1.466 11.394 2.147 10.506C2.914 9.505 4.227 7.96 5.903 6.658C7.569 5.363 9.671 4.25 12 4.25ZM12 5.75C10.146 5.75 8.365 6.644 6.822 7.843C5.288 9.035 4.064 10.47 3.338 11.418C3.07 11.768 3.07 12.232 3.338 12.582C4.064 13.53 5.288 14.965 6.822 16.157C8.365 17.356 10.146 18.25 12 18.25C13.853 18.25 15.633 17.356 17.176 16.157C18.71 14.965 19.935 13.53 20.661 12.582C20.929 12.232 20.929 11.768 20.661 11.418C19.935 10.47 18.71 9.035 17.176 7.843C15.633 6.644 13.853 5.75 12 5.75ZM12 8.25C14.071 8.25 15.75 9.929 15.75 12C15.75 14.071 14.071 15.75 12 15.75C9.929 15.75 8.25 14.071 8.25 12C8.25 9.929 9.929 8.25 12 8.25ZM12 9.75C10.758 9.75 9.75 10.757 9.75 12C9.75 13.243 10.758 14.25 12 14.25C13.243 14.25 14.25 13.243 14.25 12C14.25 10.757 13.243 9.75 12 9.75Z'],
    'hijab': ['0 0 24 24', 'M12 1.25C13.835 1.25 15.52 2.093 16.736 3.331C17.951 4.568 18.75 6.25 18.75 8C18.75 8.837 19.055 10.304 19.642 11.97C20.223 13.619 21.051 15.382 22.043 16.808C22.541 17.523 22.507 18.588 21.735 19.202C15.799 23.932 8.201 23.932 2.265 19.202C1.494 18.588 1.46 17.523 1.957 16.808C2.949 15.382 3.778 13.619 4.358 11.97C4.945 10.304 5.25 8.837 5.25 8C5.25 6.25 6.049 4.568 7.264 3.331C8.481 2.093 10.166 1.25 12 1.25ZM12 2.75C10.63 2.75 9.315 3.383 8.333 4.383C7.349 5.384 6.75 6.702 6.75 8C6.75 9.089 6.381 10.745 5.774 12.469C5.161 14.209 4.276 16.1 3.188 17.664C3.137 17.737 3.12 17.82 3.127 17.889C3.134 17.954 3.161 17.998 3.199 18.029C4.215 18.838 5.281 19.495 6.379 19.999C6.712 18.611 7.791 16.676 10.682 15.321C11.909 14.746 12.697 14.154 13.213 13.548C12.832 13.678 12.425 13.75 12 13.75C9.929 13.75 8.25 12.071 8.25 10V8C8.25 5.929 9.929 4.25 12 4.25C14.071 4.25 15.75 5.929 15.75 8V10L15.742 10.485C15.704 11.613 15.516 12.702 14.929 13.714C14.254 14.876 13.111 15.838 11.318 16.679C8.681 17.915 7.957 19.616 7.793 20.556C12.148 22.011 16.857 21.171 20.801 18.029C20.84 17.998 20.866 17.954 20.873 17.889C20.88 17.82 20.862 17.737 20.812 17.664C19.724 16.1 18.84 14.208 18.227 12.469C17.62 10.745 17.25 9.089 17.25 8C17.25 6.702 16.651 5.384 15.667 4.383C14.685 3.383 13.37 2.75 12 2.75ZM9.75 10C9.75 11.243 10.757 12.25 12 12.25C13.243 12.25 14.25 11.243 14.25 10V8.75H9.75V10ZM12 5.75C11.021 5.75 10.19 6.377 9.881 7.25H14.119C13.81 6.377 12.979 5.75 12 5.75Z'],
    'camera-02': ['0 0 24 24', 'M14.779 2.25C15.532 2.25 16.201 2.732 16.44 3.446L17.041 5.25H20C21.519 5.25 22.75 6.481 22.75 8V19C22.75 20.519 21.519 21.75 20 21.75H4C2.481 21.75 1.25 20.519 1.25 19V8C1.25 6.481 2.481 5.25 4 5.25H6.959L7.561 3.446C7.799 2.732 8.468 2.25 9.221 2.25H14.779ZM9.221 3.75C9.113 3.75 9.017 3.819 8.983 3.921L8.212 6.237C8.11 6.544 7.823 6.75 7.5 6.75H4C3.31 6.75 2.75 7.31 2.75 8V19C2.75 19.69 3.31 20.25 4 20.25H20C20.69 20.25 21.25 19.69 21.25 19V8C21.25 7.31 20.69 6.75 20 6.75H16.5C16.177 6.75 15.89 6.544 15.788 6.237L15.017 3.921C14.983 3.819 14.887 3.75 14.779 3.75H9.221ZM12.002 9.75C14.35 9.75 16.253 11.653 16.253 14C16.253 16.347 14.35 18.25 12.002 18.25C9.654 18.25 7.75 16.348 7.75 14C7.75 11.653 9.654 9.75 12.002 9.75ZM12.002 11.25C10.482 11.25 9.25 12.482 9.25 14C9.25 15.519 10.482 16.75 12.002 16.75C13.522 16.75 14.753 15.518 14.753 14C14.753 12.482 13.522 11.25 12.002 11.25ZM12 5C12.552 5 13 5.448 13 6C13 6.552 12.552 7 12 7C11.448 7 11 6.552 11 6C11 5.448 11.448 5 12 5Z'],
    'audit-01': ['0 0 24 24', 'M17 1.25C18.519 1.25 19.75 2.481 19.75 4V10C19.75 10.414 19.414 10.75 19 10.75C18.586 10.75 18.25 10.414 18.25 10V4C18.25 3.31 17.69 2.75 17 2.75H5C4.31 2.75 3.75 3.31 3.75 4V20C3.75 20.69 4.31 21.25 5 21.25H8.5C8.914 21.25 9.25 21.586 9.25 22C9.25 22.414 8.914 22.75 8.5 22.75H5C3.481 22.75 2.25 21.519 2.25 20V4C2.25 2.481 3.481 1.25 5 1.25H17ZM16.5 12.25C17.42 12.25 18.246 12.56 18.843 13.157C19.44 13.754 19.75 14.58 19.75 15.5C19.75 16.129 19.484 16.746 19.273 17.233L19.214 17.371C19.04 17.781 18.888 18.164 18.809 18.565L20.782 19.553C21.375 19.849 21.75 20.455 21.75 21.118V22C21.75 22.414 21.414 22.75 21 22.75H12C11.586 22.75 11.25 22.414 11.25 22V21.118C11.25 20.455 11.625 19.849 12.218 19.553L14.191 18.565C14.112 18.164 13.961 17.781 13.786 17.371L13.727 17.233C13.517 16.746 13.25 16.129 13.25 15.5C13.25 14.58 13.56 13.754 14.157 13.157C14.754 12.56 15.58 12.25 16.5 12.25ZM12.889 20.895C12.804 20.937 12.75 21.024 12.75 21.118V21.25H20.25V21.118C20.25 21.024 20.196 20.937 20.111 20.895L17.823 19.75H15.177L12.889 20.895ZM16.5 13.75C15.92 13.75 15.496 13.94 15.218 14.218C14.94 14.496 14.75 14.92 14.75 15.5C14.75 15.807 14.895 16.147 15.158 16.766L15.166 16.783C15.34 17.191 15.543 17.682 15.658 18.25H17.342C17.457 17.682 17.661 17.191 17.834 16.783L17.842 16.766C18.105 16.147 18.25 15.807 18.25 15.5C18.25 14.92 18.06 14.496 17.782 14.218C17.504 13.94 17.08 13.75 16.5 13.75ZM10.5 10.25C10.914 10.25 11.25 10.586 11.25 11C11.25 11.414 10.914 11.75 10.5 11.75H7.5C7.086 11.75 6.75 11.414 6.75 11C6.75 10.586 7.086 10.25 7.5 10.25H10.5ZM14.5 6.25C14.914 6.25 15.25 6.586 15.25 7C15.25 7.414 14.914 7.75 14.5 7.75H7.5C7.086 7.75 6.75 7.414 6.75 7C6.75 6.586 7.086 6.25 7.5 6.25H14.5Z'],
    'image-02': ['0 0 24 24', 'M19.5 1.75C21.019 1.75 22.25 2.981 22.25 4.5V19.5C22.25 21.019 21.019 22.25 19.5 22.25H4.5C2.981 22.25 1.75 21.019 1.75 19.5V4.5C1.75 2.981 2.981 1.75 4.5 1.75H19.5ZM3.25 19.5C3.25 20.19 3.81 20.75 4.5 20.75H14.039C13.449 18.798 12.263 17.092 10.739 15.931C8.745 14.411 6.322 13.837 3.25 13.76V19.5ZM18.568 16.75C17.23 16.744 15.871 17.198 14.555 18.135C15.005 18.95 15.358 19.829 15.596 20.75H19.5C20.19 20.75 20.75 20.19 20.75 19.5V17.16C20.026 16.886 19.298 16.749 18.572 16.75H18.568ZM4.5 3.25C3.81 3.25 3.25 3.81 3.25 4.5V12.259C6.497 12.336 9.293 12.942 11.648 14.737C12.436 15.337 13.142 16.06 13.744 16.872C15.257 15.81 16.892 15.243 18.572 15.25C19.307 15.249 20.035 15.362 20.75 15.578V4.5C20.75 3.81 20.19 3.25 19.5 3.25H4.5ZM16 5.75C17.243 5.75 18.25 6.757 18.25 8C18.25 9.243 17.243 10.25 16 10.25C14.757 10.25 13.75 9.243 13.75 8C13.75 6.757 14.757 5.75 16 5.75ZM16 7.25C15.586 7.25 15.25 7.586 15.25 8C15.25 8.414 15.586 8.75 16 8.75C16.414 8.75 16.75 8.414 16.75 8C16.75 7.586 16.414 7.25 16 7.25Z'],
    'identification': ['0 0 20 20', 'M2.083 12.292C2.428 12.292 2.708 12.572 2.708 12.917V16.25C2.708 16.825 3.175 17.292 3.75 17.292H7.083C7.428 17.292 7.708 17.572 7.708 17.917C7.708 18.262 7.428 18.542 7.083 18.542H3.75C2.484 18.542 1.458 17.516 1.458 16.25V12.917C1.458 12.572 1.738 12.292 2.083 12.292ZM17.917 12.292C18.262 12.292 18.542 12.572 18.542 12.917V16.25C18.542 17.516 17.516 18.542 16.25 18.542H12.917C12.572 18.542 12.292 18.262 12.292 17.917C12.292 17.572 12.572 17.292 12.917 17.292H16.25C16.825 17.292 17.292 16.825 17.292 16.25V12.917C17.292 12.572 17.572 12.292 17.917 12.292ZM6.156 13.806C7.924 11.31 12.02 11.151 13.849 13.813C14.044 14.097 13.972 14.486 13.688 14.682C13.403 14.877 13.014 14.805 12.818 14.521C11.512 12.62 8.473 12.698 7.177 14.528C6.977 14.81 6.587 14.876 6.306 14.677C6.024 14.477 5.957 14.087 6.156 13.806ZM10 5.208C11.496 5.208 12.708 6.421 12.708 7.917C12.708 9.413 11.496 10.625 10 10.625C8.504 10.625 7.292 9.413 7.292 7.917C7.292 6.421 8.504 5.208 10 5.208ZM10 6.458C9.195 6.458 8.542 7.112 8.542 7.917C8.542 8.722 9.195 9.375 10 9.375C10.805 9.375 11.458 8.722 11.458 7.917C11.458 7.112 10.805 6.458 10 6.458ZM7.083 1.458C7.428 1.458 7.708 1.738 7.708 2.083C7.708 2.428 7.428 2.708 7.083 2.708H3.75C3.175 2.708 2.708 3.175 2.708 3.75V7.083C2.708 7.428 2.428 7.708 2.083 7.708C1.738 7.708 1.458 7.428 1.458 7.083V3.75C1.458 2.484 2.484 1.458 3.75 1.458H7.083ZM16.25 1.458C17.516 1.458 18.542 2.484 18.542 3.75V7.083C18.542 7.428 18.262 7.708 17.917 7.708C17.572 7.708 17.292 7.428 17.292 7.083V3.75C17.292 3.175 16.825 2.708 16.25 2.708H12.917C12.572 2.708 12.292 2.428 12.292 2.083C12.292 1.738 12.572 1.458 12.917 1.458H16.25Z'],
    'rajhi': ['0 0 24 24', 'M18.482 9.797C19.223 10.234 19.946 10.66 20.668 11.087C21.2 11.402 21.735 11.712 22.264 12.033C23.23 12.618 23.791 13.49 23.976 14.619C23.997 14.742 23.997 14.87 23.997 14.995C23.999 16.257 24.003 17.519 23.997 18.781C23.992 19.636 23.677 20.373 23.14 21.018C22.852 21.363 22.496 21.618 22.113 21.842C21.176 22.391 20.241 22.944 19.308 23.5C18.694 23.866 18.034 24.033 17.327 23.994C16.81 23.966 16.314 23.829 15.863 23.565C14.659 22.859 13.458 22.149 12.261 21.432C12.085 21.327 11.955 21.306 11.764 21.421C10.593 22.128 9.41 22.815 8.233 23.512C7.624 23.873 6.968 24.032 6.269 23.995C5.664 23.962 5.111 23.755 4.59 23.442C3.641 22.873 2.678 22.326 1.737 21.744C0.623 21.057 0.023 20.04 0.007 18.698C-0.007 17.492 0.005 16.286 0.004 15.081C0.004 14.218 0.295 13.467 0.829 12.808C1.108 12.465 1.45 12.203 1.827 11.981C3.006 11.288 4.18 10.586 5.361 9.896C5.488 9.821 5.523 9.738 5.523 9.598C5.519 8.168 5.502 6.738 5.526 5.308C5.548 4.02 6.097 2.997 7.168 2.315C8.026 1.768 8.915 1.272 9.792 0.755C10.023 0.619 10.254 0.482 10.49 0.358C10.865 0.161 11.266 0.06 11.686 0.017C12.464 -0.062 13.172 0.136 13.84 0.532C14.774 1.087 15.706 1.645 16.646 2.188C17.416 2.633 17.958 3.272 18.272 4.117C18.41 4.486 18.479 4.871 18.48 5.265C18.485 6.695 18.482 8.125 18.482 9.555V9.797ZM11.99 19.039L12.031 19.028C13.214 18.329 14.406 17.645 15.577 16.925C16.223 16.529 16.565 15.917 16.566 15.129C16.567 13.791 16.564 12.453 16.569 11.114C16.569 10.979 16.531 10.903 16.413 10.834C15.28 10.171 14.157 9.492 13.02 8.837C12.336 8.442 11.632 8.458 10.95 8.856C9.834 9.506 8.726 10.17 7.61 10.821C7.481 10.896 7.432 10.977 7.433 11.131C7.439 12.449 7.437 13.766 7.436 15.083C7.435 15.931 7.813 16.553 8.511 16.982C8.821 17.173 9.137 17.353 9.451 17.539C10.297 18.038 11.143 18.538 11.99 19.039ZM5.52 12.056C5.429 12.105 5.374 12.133 5.322 12.164C4.47 12.668 3.622 13.179 2.766 13.675C2.196 14.006 1.902 14.501 1.896 15.163C1.885 16.319 1.887 17.476 1.895 18.632C1.9 19.271 2.183 19.76 2.724 20.082C3.716 20.672 4.708 21.265 5.707 21.844C6.199 22.129 6.719 22.141 7.213 21.859C8.132 21.333 9.038 20.785 9.948 20.245L10.059 20.158L9.925 20.066C9.149 19.608 8.375 19.149 7.597 18.696C6.972 18.331 6.466 17.842 6.094 17.211C5.703 16.548 5.521 15.825 5.52 15.053C5.52 14.142 5.52 13.23 5.52 12.319V12.056ZM13.931 20.159C14.003 20.208 14.056 20.249 14.113 20.283C14.983 20.797 15.853 21.31 16.724 21.822C17.254 22.134 17.793 22.138 18.32 21.831C19.324 21.247 20.321 20.653 21.317 20.056C21.837 19.744 22.102 19.263 22.107 18.651C22.116 17.481 22.118 16.311 22.106 15.141C22.1 14.506 21.821 14.019 21.274 13.698C20.503 13.246 19.737 12.787 18.968 12.332C18.817 12.243 18.663 12.158 18.482 12.055V12.315C18.482 13.254 18.484 14.193 18.48 15.132C18.48 15.32 18.469 15.51 18.439 15.695C18.234 16.969 17.604 17.955 16.518 18.623C16.044 18.915 15.562 19.192 15.083 19.476C14.705 19.7 14.328 19.924 13.931 20.159ZM7.436 8.663L7.624 8.566C8.417 8.099 9.205 7.623 10.005 7.167C11.329 6.413 12.668 6.421 13.992 7.158C14.801 7.609 15.589 8.1 16.388 8.572C16.438 8.602 16.492 8.624 16.556 8.655C16.561 8.595 16.566 8.561 16.566 8.526C16.566 7.419 16.567 6.312 16.565 5.206C16.564 5.13 16.552 5.052 16.535 4.978C16.43 4.499 16.156 4.149 15.745 3.906C14.769 3.33 13.794 2.752 12.815 2.18C12.271 1.862 11.723 1.869 11.179 2.185C10.888 2.354 10.599 2.527 10.309 2.698C9.606 3.114 8.897 3.523 8.2 3.95C7.701 4.256 7.437 4.717 7.436 5.322V8.663Z', '#221AFB']
  };
  function FigIcon(name, px) {
    var d = FIG_ICONS[name]; if (!d) return Ic(name, 'nr');
    return h('svg', { className: 'nkc-fic', viewBox: d[0], width: px || 24, height: px || 24, fill: 'none', 'aria-hidden': true, 'data-icon': name, dangerouslySetInnerHTML: { __html: (Array.isArray(d[1]) ? d[1] : [[d[1], d[2]]]).map(function (q) { return '<path d="' + q[0] + '" fill="' + (q[1] || 'currentColor') + '"' + (q[2] ? ' fill-rule="' + q[2] + '" clip-rule="' + q[2] + '"' : '') + '/>'; }).join('') } });
  }
  /* Scan Photo (80607:20843, Status=00) — corners + face + scan line from the Figma export; glow moved to CSS, scan line animated (AI Generated motion). */
  var SCAN_SVG = '<svg viewBox="16 16 99 99" fill="none" aria-hidden="true">' +
    '<g class="nkc-scan-c" style="stroke:var(--surface-longing)" stroke-width="3" stroke-linecap="round"><path d="M40.5 22.5C34.9 22.5 32.1 22.5 29.9 23.4C27 24.6 24.6 27 23.4 29.9C22.5 32.1 22.5 34.9 22.5 40.5"/><path d="M89.6 22.5C95.2 22.5 98 22.5 100.2 23.4C103.1 24.6 105.5 27 106.7 29.9C107.6 32.1 107.6 34.9 107.6 40.5"/><path d="M40.5 108.5C34.9 108.5 32.1 108.5 29.9 107.6C27 106.4 24.6 104 23.4 101.1C22.5 98.9 22.5 96.1 22.5 90.5"/><path d="M89.6 108.5C95.2 108.5 98 108.5 100.2 107.6C103.1 106.4 105.5 104 106.7 101.1C107.6 98.9 107.6 96.1 107.6 90.5"/></g>' +
    '<defs><linearGradient id="nkcScanFace" x1="65" y1="33.4" x2="80.8" y2="134.2" gradientUnits="userSpaceOnUse"><stop style="stop-color:var(--nkc-scan-face)"/><stop offset="0.9" style="stop-color:var(--surface-screen-bk);stop-opacity:0"/></linearGradient></defs>' +
    '<path fill="url(#nkcScanFace)" d="M74.3 80.6C74.3 80.6 81.3 82.4 88.3 86.8C92.8 89.6 95.4 93.2 98 97.3C98.8 98.7 97.9 100.4 96.3 100.4H33.7C32.1 100.4 31.2 98.7 32 97.3C34.6 93.2 37.2 89.6 41.7 86.8C48.7 82.4 55.7 80.6 55.7 80.6C55.9 79.8 56.2 77.3 56.3 74.7C55.4 73.8 54.6 72.8 53.6 71.9C51.9 70.2 51.7 67.7 51 64.5C49.9 64.8 49.5 64.3 49.2 63.8C49 63.5 48.9 63.1 48.8 62.7L48 58.7C47.8 57.7 47.6 56.7 47.7 55.6C47.8 55.2 48 54.7 48.4 54.4C48.8 54.1 49.4 54.2 49.6 54.6L49 48.8C48.4 48.2 48 46.9 48.2 45.9C48.4 44.9 48.7 43.9 48.8 42.9C49 41.8 49 40.7 49.3 39.6C49.8 38.1 50.8 36.8 51.9 35.7C52.7 34.9 53.5 34.1 54.4 33.4C56.1 32 58.2 30.9 60.4 30.7C61.1 30.6 61.9 30.6 62.6 30.6H67.4C68.1 30.6 68.9 30.6 69.6 30.7C71.8 30.9 73.9 32 75.6 33.4C76.5 34.1 77.3 34.9 78.1 35.7C79.2 36.8 80.2 38.1 80.7 39.6C81 40.7 81 41.8 81.2 42.9C81.3 43.9 81.6 44.9 81.8 45.9C82 46.9 81.6 48.2 81 48.8L80.4 54.6C80.6 54.2 81.2 54.1 81.6 54.4C82 54.7 82.2 55.2 82.3 55.6C82.4 56.7 82.2 57.7 82 58.7L81.2 62.7C81.1 63.1 81 63.5 80.8 63.8C80.5 64.3 79.9 64.9 79 64.5C78.3 67.7 78.1 70.2 76.4 71.9C75.4 72.9 74.5 73.9 73.7 74.8C73.8 77.4 74.1 79.8 74.3 80.6Z"/>' +
    '<rect class="nkc-scan-line" x="31.5" y="43.5" width="68" height="4" rx="2" style="fill:var(--surface-longing)"/></svg>';
  var ASSET_BASE = { v: '' };
  /* ---------- Registration fields, Figma update 11 Nov 2026 (80607:*) ----------
     All share the Question shell (80453:2664). Inputs are composed from DL classes (nk-field / nk-field-box, nk-selcard,
     DL Checkbox, DL Hint, DL Button) because the DL TextField has no slot for the Figma trailing icons (view, camera-02, rajhi). */
  var BASIC = { type: 'المعلومات الأساسية', typeIcon: 'student-card' };
  function toLatin(s) { return String(s || '').replace(/[٠-٩]/g, function (c) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(c)); }); }
  function Fld(p) {
    var f = React.useState(false), focus = f[0], setFocus = f[1];
    var st = p.state || (focus ? 'focused' : 'default');
    var id = React.useRef('nkcf' + Math.random().toString(36).slice(2, 7)).current;
    var filled = p.value != null && String(p.value) !== '';
    var showLbl = p.floating && (filled || st === 'disabled');
    return h('div', { className: 'nk nk-field nkc-fld ' + (st !== 'default' ? st : ''), 'data-figma': p.figma },
      h('label', { className: 'nk-field-box' + (showLbl ? ' nkc-float' : ''), htmlFor: id },
        p.lead || null,
        h('span', { className: 'nkc-fld-col' },
          showLbl ? h('span', { className: 'nkc-fld-lbl notes-1-regular' }, p.label) : null,
          h('input', { id: id, className: 'body-2-regular', type: p.type || 'text', inputMode: p.inputMode, autoComplete: p.autoComplete || 'off', dir: p.dir, value: p.value || '', placeholder: showLbl ? '' : (p.placeholder || p.label), disabled: st === 'disabled', readOnly: p.readOnly, 'aria-label': p.label || p.placeholder, 'aria-invalid': st === 'error' || undefined, 'aria-describedby': p.hint ? id + 'h' : undefined,
            onFocus: function () { setFocus(true); }, onBlur: function () { setFocus(false); if (p.onBlur) p.onBlur(); }, onChange: function (e) { if (p.onChange) p.onChange(e.target.value); } })),
        p.trail || null),
      p.hint ? h(N.Hint, { type: st === 'error' ? 'error' : 'hint', id: id + 'h' }, p.hint) : null);
  }
  function SelCard(p) { // DL 3.10 Select Card (nk-selcard): icon alone in the top row, title 14 + description 16, no radio (Figma 16 Nov)
    var sel = !!p.selected;
    return h('button', { type: 'button', className: 'nk nk-selcard nkc-selcard ' + (sel ? 'selected' : '') + (p.disabled ? ' disabled' : ''), role: p.selected === undefined ? undefined : 'radio', 'aria-checked': p.selected === undefined ? undefined : sel, disabled: !!p.disabled, onClick: p.onClick, 'data-figma': p.figma },
      h('div', { className: 'top' }, FigIcon(p.icon, 24)),
      h('div', { className: 'cnt' }, p.desc ? h('span', { className: 'ttl notes-1-regular' }, p.title) : null, h('span', { className: 'dsc body-2-regular' }, p.desc || p.title)));
  }
  function useAnswer(p) { var a = React.useState(p.value || ''), v = a[0], set = a[1]; var e = React.useState(false), err = e[0], setErr = e[1]; return { v: v, set: function (x) { set(x); setErr(false); }, err: err, setErr: setErr }; }

  /* Password — 80607:16432 */
  var PW_RULES = [['8 أحرف على الأقل', function (s) { return s.length >= 8; }], ['حرف صغير واحد على الأقل', function (s) { return /[a-z]/.test(s); }], ['حرف كبير واحد على الأقل', function (s) { return /[A-Z]/.test(s); }]]; // Figma Style=Password lists three criteria (19 Nov 2026: code follows Figma; was five)
  /* ⌨️ Inputs › Input Type=Password (80607:16851): field 62, then the Strength Meter (17 Nov). PasswordField and ChatPassword share it;
     errHead (ChatPassword › Error, 2.12.0) is the line above the criteria once they are in error. */
  function PwBox(p) {
    var a = p.a, ok = p.ok, sh = React.useState(false), show = sh[0], setShow = sh[1], rid = React.useRef('nkcpwr' + Math.random().toString(36).slice(2, 7)).current;
    return h('div', { className: 'nk nk-field nkc-pw ' + (a.err ? 'error' : ''), 'data-figma': '80607:16851' },
      h('div', { className: 'nk-field-box nkc-pwbox' },
        h('div', { className: 'nkc-pwrow' },
          h('input', { className: 'body-2-regular', type: show ? 'text' : 'password', dir: a.v ? 'ltr' : undefined, autoComplete: 'new-password', placeholder: 'كلمة المرور', 'aria-label': 'كلمة المرور', 'aria-describedby': rid, 'aria-invalid': a.err || undefined, value: a.v, onChange: function (e) { a.set(e.target.value); } }),
          h('button', { type: 'button', className: 'nkc-ib', 'aria-label': show ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور', 'aria-pressed': show, onClick: function () { setShow(!show); } }, FigIcon('view', 24)))),
      p.errHead && a.err ? h(N.Hint, { type: 'error' }, p.errHead) : null,
      h('ul', { className: 'nkc-pwrules', id: rid, 'aria-live': 'polite' }, PW_RULES.map(function (r, i) {
        return h('li', { key: i, className: 'notes-1-regular' + (ok[i] ? ' ok' : a.err ? ' bad' : '') }, h('span', { className: 'nk-check' + (ok[i] ? ' on' : '') + (!ok[i] && a.err ? ' err' : ''), 'aria-hidden': true }, ok[i] ? Ic('tick-02', 'sm') : null), h('span', null, r[0]), h('span', { className: 'nkc-sr' }, ok[i] ? ' (مستوفى)' : ' (غير مستوفى)'));
      })));
  }
  function PasswordField(p) {
    var a = useAnswer(p);
    var ok = PW_RULES.map(function (r) { return r[1](a.v); }), all = ok.every(Boolean);
    return h(Question, { figma: '80607:16432', type: 'تغيير كلمة المرور', typeIcon: null, typeFig: 'security-password', title: 'يمكنك إدخال كلمة المرور الجديدة هنا لتستعملها لاحقًا', onBack: p.onBack,
      onConfirm: function () { if (all) { if (p.onConfirm) p.onConfirm(a.v); } else a.setErr(true); } },
      h(PwBox, { a: a, ok: ok }));
  }

  /* Mobile — 80607:17062 (variant is misnamed "Password" in Figma) */
  var DIAL = [['sa', '+966'], ['ae', '+971'], ['eg', '+20'], ['pk', '+92'], ['id', '+62']];
  /* Input/Type=Mobile country code (115): the code and arrow-down-01; opens the list. MobileField and ChatMobile share it (2.12.0). */
  function DialPicker(p) {
    var o = React.useState(false), open = o[0], setOpen = o[1], ci = p.ci || 0;
    function pick(i) { if (p.onPick) p.onPick(i); setOpen(false); }
    return h('div', { className: 'nk nk-field nkc-dial' },
      h('button', { type: 'button', className: 'nk-field-box', 'aria-haspopup': 'listbox', 'aria-expanded': open, 'aria-label': 'رمز الدولة ' + DIAL[ci][1], onClick: function () { setOpen(!open); } }, h('span', { className: 'body-2-regular', dir: 'ltr' }, DIAL[ci][1]), Ic('chevron-down', 'nr')),
      open ? h('ul', { className: 'nkc-dial-list', role: 'listbox' }, DIAL.map(function (d, i) { return h('li', { key: d[0], role: 'option', 'aria-selected': i === ci, tabIndex: 0, onClick: function () { pick(i); }, onKeyDown: function (e) { if (e.key === 'Enter') pick(i); } }, h(Flag, { code: d[0] }), h('span', { dir: 'ltr' }, d[1])); })) : null);
  }
  function MobileField(p) {
    var a = useAnswer(p), c = React.useState(0), ci = c[0], setCi = c[1];
    var digits = toLatin(a.v).replace(/\D/g, ''), valid = ci === 0 ? /^05\d{8}$/.test(digits) : digits.length >= 7;
    return h(Question, { figma: '80607:17062', type: 'رقم الجوال', typeIcon: 'student-card', title: 'يرجى تزويدنا برقم الجوال', desc: 'سيتم إرسال رمز تحقق عبر رسالة نصية', onBack: p.onBack,
      onConfirm: function () { if (valid) { if (p.onConfirm) p.onConfirm('\u2066' + DIAL[ci][1] + ' ' + digits + '\u2069'); } else a.setErr(true); } },
      h('div', { className: 'nkc-mobile', 'data-figma': '80607:17346' },
        h(DialPicker, { ci: ci, onPick: setCi }),
        h(Fld, { label: 'رقم الجوال', placeholder: 'مثل \u206605xxxxxxx\u2069', type: 'tel', inputMode: 'numeric', autoComplete: 'tel-national', dir: a.v ? 'ltr' : undefined, value: a.v, onChange: function (x) { a.set(toLatin(x).replace(/[^\d ]/g, '').slice(0, 12)); }, state: a.err ? 'error' : undefined, hint: a.err ? 'أدخل رقم جوال سعودي يبدأ بـ 05 ويتكوّن من 10 أرقام.' : null })));
  }

  /* Gender — 80607:17682 */
  function GenderField(p) {
    var s = React.useState(p.value || null), v = s[0], set = s[1], e = React.useState(false), err = e[0], setErr = e[1];
    return h(Question, Object.assign({ figma: '80607:17682', title: 'يُرجى تحديد النوع', onBack: p.onBack, onConfirm: function () { if (v) { if (p.onConfirm) p.onConfirm(v); } else setErr(true); } }, BASIC),
      h('div', { className: 'nkc-cards2', role: 'radiogroup', 'aria-label': 'النوع' },
        h(SelCard, { figma: '80607:18051', icon: 'haji', title: 'ذكر', selected: v === 'ذكر', onClick: function () { set('ذكر'); setErr(false); } }),
        h(SelCard, { figma: '80607:18050', icon: 'hijab', title: 'أنثى', selected: v === 'أنثى', onClick: function () { set('أنثى'); setErr(false); } })),
      err ? h(N.Hint, { type: 'error' }, 'اختر النوع للمتابعة.') : null);
  }

  /* Passport number — 80607:18228 (Style=Passport; "Pasport" until 14 Nov 2026) */
  function PassportNumber(p) {
    var a = useAnswer(p), valid = /^[A-Z0-9]{6,9}$/.test(a.v);
    return h(Question, Object.assign({ figma: '80607:18228', title: 'زودنا برقم جواز السفر', onBack: p.onBack, onConfirm: function () { if (valid) { if (p.onConfirm) p.onConfirm(a.v); } else a.setErr(true); } }, BASIC),
      h(Fld, { figma: '80607:18418', label: 'رقم جواز السفر', dir: a.v ? 'ltr' : undefined, autoComplete: 'off', value: a.v, onChange: function (x) { a.set(toLatin(x).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 9)); }, state: a.err ? 'error' : undefined, hint: a.err ? 'رقم الجواز من 6 إلى 9 أحرف وأرقام إنجليزية.' : null,
        trail: h('button', { type: 'button', className: 'nkc-ib', 'aria-label': 'امسح الجواز بالكاميرا', onClick: p.onScan }, FigIcon('camera-02', 24)) }));
  }

  /* Border / Visa number — 80607:18463 */
  function BorderNumber(p) {
    var k = React.useState(p.kind || null), kind = k[0], setKind = k[1], a = useAnswer(p);
    var label = kind ? 'رقم ' + (kind === 'border' ? 'الحدود' : 'التأشيرة') : 'رقم %s';
    var valid = kind && /^\d{10}$/.test(a.v);
    return h(Question, Object.assign({ figma: '80607:18463', slot: 'xs', title: 'زودنا برقم الحدود أو رقم التأشيرة', onBack: p.onBack, onConfirm: function () { if (valid) { if (p.onConfirm) p.onConfirm(label + ': ' + a.v); } else a.setErr(true); } }, BASIC),
      h('div', { className: 'nkc-cards2', role: 'radiogroup', 'aria-label': 'نوع الرقم' },
        h(SelCard, { figma: '80607:18656', icon: 'airplane-landing-02', title: 'رقم الحدود', selected: kind === 'border', onClick: function () { setKind('border'); a.setErr(false); } }),
        h(SelCard, { figma: '80607:18655', icon: 'audit-01', title: 'رقم التأشيرة', selected: kind === 'visa', onClick: function () { setKind('visa'); a.setErr(false); } })),
      h(Fld, { figma: '80607:18657', label: kind ? label : 'اختر نوع الرقم أولًا', placeholder: kind ? label : 'اختر نوع الرقم أولًا', inputMode: 'numeric', dir: a.v ? 'ltr' : undefined, value: a.v, state: !kind ? 'disabled' : a.err ? 'error' : undefined, onChange: function (x) { a.set(toLatin(x).replace(/\D/g, '').slice(0, 10)); }, hint: a.err ? (kind ? label + ' مكوّن من 10 أرقام.' : 'اختر رقم الحدود أو رقم التأشيرة.') : null }));
  }

  /* IBAN — 80607:18703. Bank name comes from the backend IBAN lookup; the demo resolves any valid SA IBAN to the Figma sample bank. */
  function IbanField(p) {
    var n = React.useState(p.name || ''), name = n[0], setName = n[1];
    var a = useAnswer({ value: p.iban || '' }), s = React.useState(p.verified ? 'ok' : 'idle'), st = s[0], setSt = s[1];
    var clean = a.v.replace(/\s/g, ''), valid = /^SA\d{22}$/.test(clean);
    function verify() { if (!valid) { a.setErr(true); return; } setSt('busy'); setTimeout(function () { setSt('ok'); }, 700); }
    return h(Question, { figma: '80607:18703', slot: 'sm', type: 'المعلومات البنكية', typeIcon: 'bank', title: 'أكمل معلوماتك البنكية', desc: 'سيتم استرداد قيمة الحجز في حال الإلغاء.', onBack: p.onBack, ctaState: st === 'ok' && name.trim() ? 'default' : undefined,
      onConfirm: function () { if (st === 'ok' && name.trim()) { if (p.onConfirm) p.onConfirm(name + ' · \u2066' + clean.slice(0, 4) + '…' + clean.slice(-4) + '\u2069'); } else if (st !== 'ok') verify(); } },
      h(Fld, { figma: '80607:19076', label: 'اسم صاحب الحساب', floating: true, autoComplete: 'name', value: name, onChange: setName }),
      h(Fld, { figma: '80607:19077', label: 'رقم الآيبان', floating: true, dir: 'ltr', autoComplete: 'off', value: a.v, state: a.err ? 'error' : st === 'ok' ? 'success' : undefined, hint: a.err ? 'يبدأ الآيبان السعودي بـ SA ويتبعه 22 رقمًا.' : null,
        onChange: function (x) { a.set(toLatin(x).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 24)); setSt('idle'); },
        trail: st === 'ok' ? h('span', { className: 'nkc-verified notes-1-regular', role: 'status', 'aria-label': 'تحقّقنا من الآيبان', title: 'تحقّقنا من الآيبان' }, Ic('tick-02', 'nr')) : h(N.Button, { kind: 'secondary', size: 'sm', state: st === 'busy' ? 'loading' : 'default', onClick: function (e) { e.preventDefault(); verify(); } }, 'تحقّق') }),
      st === 'ok' ? h(Fld, { figma: '80607:19078', label: 'البنك', floating: true, value: 'مصرف الراجحي', state: 'disabled', trail: FigIcon('rajhi', 24) }) : null);
  }

  /* Passport attach — 80607:19234 (no CTA: picking a card is the answer) */
  function PassportAttach(p) {
    var ref = React.useRef(null);
    function pick(mode) { if (mode === 'file' && ref.current && p.realPicker) ref.current.click(); else if (p.onPick) p.onPick(mode, null); }
    return h(Question, Object.assign({ figma: '80607:19234', title: 'زودنا بصورة من جواز السفر', onBack: p.onBack, cta: false, padEnd: 'md' }, BASIC),
      h('div', { className: 'nkc-cards2' },
        h(SelCard, { figma: '80607:19466', icon: 'camera-02', title: 'التقاط صورة', onClick: function () { pick('camera'); } }),
        h(SelCard, { figma: '80607:19465', icon: 'image-02', title: 'إرفاق الصورة', onClick: function () { pick('file'); } })),
      h('input', { ref: ref, type: 'file', accept: 'image/*', hidden: true, onChange: function (e) { var f = e.target.files && e.target.files[0]; if (f && p.onPick) p.onPick('file', URL.createObjectURL(f)); } }));
  }

  /* Passport preview — 80607:19494 */
  function PassportPreview(p) {
    return h(Question, Object.assign({ figma: '80607:19494', title: 'زودنا بصورة من جواز السفر', onBack: p.onBack, cta: false }, BASIC),
      h('figure', { className: 'nkc-passport', 'data-figma': '80607:19720' }, h('img', { src: p.src || (ASSET_BASE.v + 'assets/passport-sample.jpg'), alt: 'معاينة صورة جواز السفر', width: 480, height: 335 })),
      h('div', { className: 'nkc-cta2' },
        h(N.Button, { kind: 'secondary', size: 'sm', onClick: p.onEdit }, 'تعديل'),
        h(N.Button, { kind: 'primary', size: 'sm', icon: 'right', iconName: 'tick-02', onClick: p.onConfirm }, 'التأكيد والمتابعة')));
  }

  /* Liveness — 80607:20622 (variant also named "Passport Preview" in Figma) */
  function Liveness(p) {
    var s = React.useState(p.status || 'idle'), st = s[0], setSt = s[1];
    function start() { if (st !== 'idle') return; setSt('scanning'); setTimeout(function () { setSt('done'); if (p.onDone) setTimeout(p.onDone, 600); }, 2600); }
    return h(Question, Object.assign({ figma: '80607:20622', slot: 'nr', title: 'زودنا بصورة من جواز السفر', onBack: p.onBack,
      ctaEl: st === 'done' ? h('span', { className: 'nkc-verified body-2-regular' }, Ic('tick-02', 'nr'), 'اكتمل المسح الحيّ') :
        h(N.Button, { kind: 'primary', size: 'md', state: st === 'scanning' ? 'loading' : 'default', className: 'nkc-btn-fig', onClick: start }, h(F, null, h('span', null, 'ابدأ المسح الحيّ'), FigIcon('identification', 20))) }, BASIC),
      h('div', { className: 'nkc-photo' }, h('div', { className: 'nkc-scan ' + st, 'data-figma': '80607:20843', role: 'img', 'aria-label': st === 'done' ? 'اكتمل المسح' : 'إطار مسح الوجه', dangerouslySetInnerHTML: { __html: SCAN_SVG } })),
      h('div', { className: 'nkc-live-txt' },
        h('p', { className: 'nkc-live-copy body-1-regular' }, 'تتطلب الخطوة تصوير واضح للوجه في إضاءة واضحة باستخدام كاميرا الجوال.'),
        h(N.Hint, { type: 'warning' }, 'الهدف: حماية حسابك وتصريحك - لا نستخدم هذا للإعلانات إطلاقاً.')));
  }
  /* ---------- Figma pull 11 Nov 2026 (evening): Location Guide, Hotel Choose, Flights Selection, Booking_Ticket ---------- */
  Object.assign(FIG_ICONS, {
    'maps': ['0 0 24 24', 'M7.3 2.5C7.7 2.3 8.2 2.3 8.7 2.5L15.2 5.2H21C22 5.2 22.8 6 22.8 7V20C22.7 21 22 21.8 21 21.8H15C14.9 21.8 14.9 21.7 14.8 21.7L8 18.8L3.6 20.3C2.4 20.7 1.3 19.8 1.3 18.6V6.6C1.3 6 1.6 5.3 2.2 5.1L7.3 2.5ZM15.8 20.3H21C21.1 20.3 21.2 20.1 21.3 20V7C21.3 6.9 21.1 6.7 21 6.7H15.8V20.3ZM8.8 17.5L14.3 19.9V6.5L8.8 4.1V17.5ZM2.9 6.4C2.8 6.4 2.8 6.5 2.8 6.6V18.6C2.8 18.8 2.9 18.9 3.1 18.8L7.3 17.5V4.2L2.9 6.4Z'],
    'google-maps': ['0 0 24 26', [['M20 8.8V9C20 12.3 17.4 15.3 15.7 17.2C15.2 17.8 14.7 18.3 14.4 18.7C13.5 20.1 13 21.6 12.8 22.2C12.8 22.6 12.5 23 12 23C11.5 23 11.2 22.6 11.2 22.2C11 21.6 10.5 20.1 9.6 18.7C9.3 18.3 8.8 17.8 8.3 17.2C6.6 15.3 4 12.3 4 9V8.8C4 4.5 7.6 1 12 1C16.4 1 20 4.5 20 8.8ZM12 11.7C13.7 11.7 15.1 10.3 15.1 8.7C15.1 7 13.7 5.6 12 5.6C10.3 5.6 8.9 7 8.9 8.7C8.9 10.3 10.3 11.7 12 11.7Z', '#34A851'], ['M19.1 5.2C18.1 3.4 16.4 2 14.3 1.3L9.8 6.6C10.3 6 11.1 5.6 12 5.6C13.7 5.6 15.1 7 15.1 8.7C15.1 9.3 14.9 10 14.5 10.5L19.1 5.2Z', '#4285F5'], ['M8.4 17.3L8.3 17.2C7.2 15.9 5.7 14.2 4.8 12.2L9.5 6.8C9.1 7.3 8.9 8 8.9 8.7C8.9 10.3 10.3 11.7 12 11.7C12.9 11.7 13.7 11.3 14.2 10.8L8.4 17.3Z', '#F9BB0E'], ['M5.9 3.8C4.7 5.1 4 6.9 4 8.8V9C4 10.1 4.3 11.2 4.8 12.2L9.5 6.8L5.9 3.8Z', '#E74335'], ['M14.4 1.3C13.6 1.1 12.8 1 12 1C9.6 1 7.4 2.1 5.9 3.8L9.5 6.8C9.6 6.7 9.7 6.6 9.8 6.6L14.4 1.3Z', '#1A73E6']]],
    'user-group-02': ['0 0 24 24', 'M12 15.2C13.6 15.2 15.2 15.8 16.4 16.9C17 17.3 17.3 18 17.3 18.8V19.5C17.3 19.9 16.9 20.3 16.5 20.3C16.1 20.3 15.8 19.9 15.8 19.5V18.8C15.8 18.6 15.7 18.3 15.5 18C13.6 16.4 10.5 16.4 8.5 18C8.3 18.2 8.3 18.6 8.3 18.8V19.5C8.3 19.9 7.9 20.2 7.5 20.2C7.1 20.2 6.8 19.9 6.8 19.5V18.8C6.8 18 7 17.3 7.5 16.9C8.8 15.8 10.4 15.2 12 15.2ZM6.5 10.3C6.9 10.3 7.3 10.6 7.3 11C7.3 11.4 6.9 11.8 6.5 11.8C5.4 11.8 4.3 12.2 3.5 13C3.3 13.2 3.3 13.5 3.3 13.7V14.5C3.3 14.9 2.9 15.3 2.5 15.3C2.1 15.3 1.8 14.9 1.8 14.5V13.7C1.8 13 2 12.4 2.5 12C3.6 10.9 5 10.3 6.5 10.3ZM17.5 10.3C19 10.3 20.4 10.9 21.5 11.9C22 12.4 22.3 13 22.3 13.7V14.5C22.3 14.9 21.9 15.3 21.5 15.3C21.1 15.3 20.8 14.9 20.8 14.5V13.7C20.8 13.5 20.7 13.2 20.5 13C19.7 12.2 18.6 11.8 17.5 11.8C17.1 11.8 16.8 11.4 16.8 11C16.8 10.6 17.1 10.3 17.5 10.3ZM12 7.8C13.8 7.8 15.3 9.2 15.3 11C15.3 12.8 13.8 14.3 12 14.3C10.2 14.3 8.8 12.8 8.8 11C8.8 9.2 10.2 7.8 12 7.8ZM12 9.3C11 9.3 10.3 10 10.3 11C10.3 12 11 12.8 12 12.8C13 12.8 13.8 12 13.8 11C13.8 10 13 9.3 12 9.3ZM6.5 3.8C8 3.8 9.3 5 9.3 6.5C9.3 8 8 9.3 6.5 9.3C5 9.3 3.8 8 3.8 6.5C3.8 5 5 3.8 6.5 3.8ZM17.5 3.8C19 3.8 20.3 5 20.3 6.5C20.3 8 19 9.3 17.5 9.3C16 9.3 14.8 8 14.8 6.5C14.8 5 16 3.8 17.5 3.8ZM6.5 5.3C5.8 5.3 5.3 5.8 5.3 6.5C5.3 7.2 5.8 7.8 6.5 7.8C7.2 7.8 7.8 7.2 7.8 6.5C7.8 5.8 7.2 5.3 6.5 5.3ZM17.5 5.3C16.8 5.3 16.3 5.8 16.3 6.5C16.3 7.2 16.8 7.8 17.5 7.8C18.2 7.8 18.8 7.2 18.8 6.5C18.8 5.8 18.2 5.3 17.5 5.3Z'],
    'favourite': ['0 0 24 24', 'M16.3 2.3C20.4 2.3 22.7 5.6 22.8 9.2C22.8 12.4 21.3 14.9 19.3 17C17.3 19 14.7 20.5 12.3 21.7C12.1 21.8 11.9 21.8 11.7 21.7C9.3 20.5 6.7 19 4.7 17C2.7 14.9 1.3 12.4 1.3 9.2C1.3 5.6 3.6 2.3 7.7 2.3C9.6 2.3 11 3.1 12 4.3C13 3.1 14.4 2.3 16.3 2.3Z'],
    'man-woman': ['0 0 16 16', 'M5.3 5.2C6.3 5.2 7.2 6 7.2 7V10.7C7.2 10.9 6.9 11.2 6.7 11.2H5.8V14.7C5.8 14.9 5.6 15.2 5.3 15.2H2.7C2.4 15.2 2.2 14.9 2.2 14.7V11.2H1.3C1.1 11.2 0.8 10.9 0.8 10.7V7C0.8 6 1.7 5.2 2.7 5.2H5.3ZM11.7 5.2C12.5 5.2 13.2 5.6 13.5 6.4L15.1 9.8C15.2 9.9 15.2 9.9 15.2 10V10.7C15.2 10.9 14.9 11.2 14.7 11.2H13.5V14.7C13.5 14.9 13.3 15.2 13 15.2H10.3C10.1 15.2 9.8 14.9 9.8 14.7V11.2H8.7C8.4 11.2 8.2 10.9 8.2 10.7V10C8.2 9.9 8.2 9.9 8.2 9.8L9.8 6.4C10.1 5.6 10.9 5.2 11.7 5.2ZM2.7 6.2C2.2 6.2 1.8 6.5 1.8 7V10.2H2.7C2.9 10.2 3.2 10.4 3.2 10.7V14.2H4.8V10.7C4.8 10.4 5.1 10.2 5.3 10.2H6.2V7C6.2 6.5 5.8 6.2 5.3 6.2H2.7ZM11.7 6.2C11.3 6.2 10.9 6.4 10.7 6.8L9.2 10.2H10.3C10.6 10.2 10.8 10.4 10.8 10.7V14.2H12.5V10.7C12.5 10.4 12.7 10.2 13 10.2H14.2V10.1L12.6 6.8C12.5 6.4 12.1 6.2 11.7 6.2ZM4 0.8C5 0.8 5.8 1.7 5.8 2.7C5.8 3.7 5 4.5 4 4.5C3 4.5 2.2 3.7 2.2 2.7C2.2 1.7 3 0.8 4 0.8ZM11.7 0.8C12.7 0.8 13.5 1.7 13.5 2.7C13.5 3.7 12.7 4.5 11.7 4.5C10.7 4.5 9.8 3.7 9.8 2.7C9.8 1.7 10.7 0.8 11.7 0.8ZM4 1.8C3.5 1.8 3.2 2.2 3.2 2.7C3.2 3.1 3.5 3.5 4 3.5C4.5 3.5 4.8 3.1 4.8 2.7C4.8 2.2 4.5 1.8 4 1.8ZM11.7 1.8C11.2 1.8 10.8 2.2 10.8 2.7C10.8 3.1 11.2 3.5 11.7 3.5C12.1 3.5 12.5 3.1 12.5 2.7C12.5 2.2 12.1 1.8 11.7 1.8Z'],
    'door-02': ['0 0 16 16', 'M11.3 0.8C12.3 0.8 13.2 1.7 13.2 2.7V14.2H14C14.3 14.2 14.5 14.4 14.5 14.7C14.5 14.9 14.3 15.2 14 15.2H2C1.7 15.2 1.5 14.9 1.5 14.7C1.5 14.4 1.7 14.2 2 14.2H2.8V2.7C2.8 1.7 3.7 0.8 4.7 0.8H11.3ZM4.7 1.8C4.2 1.8 3.8 2.2 3.8 2.7V14.2H12.2V2.7C12.2 2.2 11.8 1.8 11.3 1.8H4.7ZM10.7 6.8C10.9 6.8 11.2 7.1 11.2 7.3V8.7C11.2 8.9 10.9 9.2 10.7 9.2C10.4 9.2 10.2 8.9 10.2 8.7V7.3C10.2 7.1 10.4 6.8 10.7 6.8Z'],
    'arrow-expand-02': ['0 0 20 20', 'M11.2 11.2C11.5 11 11.9 11 12.1 11.2L16.9 16V13.3C16.9 13 17.2 12.7 17.5 12.7C17.8 12.7 18.1 13 18.1 13.3V17.5C18.1 17.8 17.8 18.1 17.5 18.1H13.3C13 18.1 12.7 17.8 12.7 17.5C12.7 17.2 13 16.9 13.3 16.9H16L11.2 12.1C11 11.9 11 11.5 11.2 11.2ZM6.7 1.9C7 1.9 7.3 2.2 7.3 2.5C7.3 2.8 7 3.1 6.7 3.1H4L8.8 7.9C9 8.1 9 8.5 8.8 8.8C8.5 9 8.1 9 7.9 8.8L3.1 4V6.7C3.1 7 2.8 7.3 2.5 7.3C2.2 7.3 1.9 7 1.9 6.7V2.5C1.9 2.2 2.2 1.9 2.5 1.9H6.7Z'],
    'fire-03': ['0 0 20 20', 'M9.24 1.7C9.04 1.43 8.66 1.38 8.38 1.57C6.86 2.67 5.44 4.21 4.42 5.9C3.38 7.58 2.71 9.47 2.71 11.25C2.71 15.27 5.98 18.54 10 18.54C14.03 18.54 17.29 15.27 17.29 11.25C17.29 8.61 15.88 5.17 13.77 3.16C13.63 3.03 13.46 2.97 13.28 2.99C13.1 3.01 12.94 3.1 12.83 3.24L11.66 4.81L9.24 1.7ZM9.25 7.54C9.14 7.4 8.98 7.31 8.79 7.29C8.62 7.27 8.43 7.34 8.31 7.47C7.88 7.9 7.33 8.47 6.88 9.17C6.42 9.87 6.04 10.72 6.04 11.67C6.04 14.01 7.75 16.04 10 16.04C12.25 16.04 13.96 14.01 13.96 11.67C13.96 10.91 13.78 10.2 13.48 9.57C13.39 9.4 13.23 9.27 13.04 9.24C12.86 9.2 12.66 9.25 12.52 9.37L11.35 10.35L9.25 7.54Z'],
    'nusuk-mark': ['0 0 14 14', 'M12.5 7.4L12.8 7.3V7.2C12.8 6.7 12.6 6.3 12.4 5.9L12.8 5.8V5C12.8 4.6 12.3 4.3 11.4 3.9L12.7 3.5C12.8 3.5 12.8 3.4 12.8 3.4C12.8 3.3 12.8 3.2 12.7 3.2L7 1.3L1.3 3.2C1.2 3.2 1.2 3.3 1.2 3.4C1.2 3.4 1.2 3.5 1.3 3.5L2.4 3.9C1.6 4.2 1.2 4.5 1.2 4.8V5.8L1.6 5.9C1.3 6.2 1.2 6.6 1.2 7.1V7.3L1.4 7.4C1.3 7.8 1.2 8.3 1.2 8.9V9.1L1.3 9.1C1.2 9.6 1.2 10.1 1.2 10.6V10.8L7 12.7L12.8 10.8V10.7C12.8 10.1 12.8 9.6 12.6 9.2L12.8 9.1V9C12.8 8.4 12.7 7.9 12.5 7.5ZM7 7.7L10.1 6.7C10.5 6.9 10.8 7.1 11.2 7.4L6.7 8.8L2.7 7.5C3 7.2 3.5 6.9 3.9 6.7L7 7.7ZM7.6 5.1C8 5.5 8.4 5.8 8.9 6L7 6.7L5 6C5.5 5.8 6 5.5 6.4 5.1L7 5.3L7.6 5.1ZM2.5 7.8L7 9.2L11.5 7.8C11.8 8.1 12 8.4 12.2 8.8L6.7 10.6L1.7 9C1.9 8.5 2.2 8.1 2.5 7.8ZM7.1 1.6L11.9 3.2L10.7 3.7C10.6 3.6 10.5 3.6 10.3 3.5C9.3 3.1 8.1 2.7 7.4 2.2C7.2 2.1 7.1 1.9 7.1 1.7ZM1.8 3.4L6.8 1.6V1.7C6.8 1.8 6.8 1.9 6.7 2C6.1 2.5 4.8 3 3.6 3.4C3.4 3.5 3.1 3.6 2.8 3.7ZM6.7 12.3L1.5 10.6C1.5 10.1 1.5 9.6 1.6 9.2L7 11L12.3 9.3C12.4 9.6 12.5 10 12.5 10.5Z', 'var(--surface-illumination)']
  });
  function A(path) { return ASSET_BASE.v + 'assets/' + path; }


  /* Logo Icons + Logos Group (Figma 637:23*) rebuilt as code: gradient circles in CSS, vector marks inline,
     raster brand marks (Saudia, Marriott, Egyptair) as 4x PNG exports of the Figma originals. */
  var LOGO = {
    saudia: { bg: 'linear-gradient(0deg, rgba(2,103,51,.63), rgba(2,103,51,.81))', img: 'logos/saudia.png', box: [8, 8, 16, 16], label: 'الخطوط السعودية' },
    marriott: { bg: 'linear-gradient(0deg, rgba(251,53,96,.63), rgba(204,30,68,.72) 51%, rgba(159,7,40,.81))', img: 'logos/marriott.png', box: [6, 8.7, 20, 15], label: 'ماريوت' },
    egyptair: { bg: 'linear-gradient(0deg, rgba(4,41,90,.63), rgba(4,41,90,.81))', img: 'logos/egyptair.png', box: [6.4, 6, 15, 16], label: 'مصر للطيران', size: 28 },
    riyadhair: { bg: 'linear-gradient(0deg, rgba(35,7,81,.63), rgba(35,7,81,.81))', svg: '<svg viewBox="13.33 20 32 32" width="100%" height="100%" aria-hidden="true"><path d="M30.01 42.72C29.66 42.77 29.31 42.79 28.96 42.78C27.35 42.77 25.74 41.93 24.91 40.52C24.57 39.95 24.38 39.29 24.33 38.63C24.32 38.33 24.31 38.03 24.30 37.73C24.28 37.03 24.29 36.04 24.28 35.33C24.28 34.63 24.24 33.62 24.25 32.94C24.26 32.67 24.27 32.39 24.33 32.12H24.30C24.22 32.38 24.16 32.65 24.13 32.93C24.02 33.61 24.04 34.63 24.03 35.33C24.03 36.04 23.97 38.53 23.98 38.95C24.02 40.44 24.70 41.930 25.86 42.89C27.05 43.89 28.78 44.29 30.27 43.78C31.38 43.38 32.26 42.50 32.83 41.48L32.79 41.47C32.09 42.25 31.02 42.61 30.01 42.72" fill="#fff"/><path d="M30.93 38.49C29.99 37.53 29.16 37.13 28.46 36.95L28.48 36.95C29.84 36.75 30.97 35.47 30.97 34.07C30.97 32.55 29.69 31.19 28.17 31.19H24.75C24.84 31.02 25.23 30.57 25.54 30.32C26.15 29.83 26.86 29.53 27.61 29.36C29.02 29.03 30.54 29.26 31.73 30.10C32.67 30.75 33.37 31.78 33.54 32.92C33.63 33.47 33.62 34.18 33.64 34.74C33.64 35.33 33.65 35.99 33.65 36.58C33.64 37.40 33.69 38.22 33.67 39.03C33.66 39.29 33.64 39.56 33.59 39.82L33.63 39.84C33.71 39.58 33.75 39.31 33.79 39.05C33.87 38.23 33.89 37.40 33.90 36.58C33.90 35.79 33.97 33.24 33.94 32.87C33.84 31.10 32.85 29.40 31.25 28.56C30.44 28.12 29.51 27.94 28.59 28.02C26.73 28.18 25.41 29.55 24.67 31.18L24.64 31.24H26.32C27.84 31.33 29.84 31.77 29.84 34.07C29.84 36.37 27.81 36.84 26.29 36.93H25.27V36.98H26.31C26.62 36.99 28 37.16 29.70 39.03C31 40.47 32.81 41.21 34.69 40.48C32.79 41 32.29 39.89 30.93 38.49" fill="#fff"/></svg>', label: 'طيران الرياض' },
    madinah: { bg: 'linear-gradient(0deg, var(--nkc-city-madinah-b), var(--nkc-city-madinah))', svg: '<svg viewBox="20 30 48 48" width="100%" height="100%" aria-hidden="true"><path d="M52.39 57.38V52.39C52.39 49.09 50.45 46.11 47.45 44.82L43.98 43.32L40.53 44.81C37.55 46.11 35.61 49.08 35.61 52.37V57.33L34 59.41V64.32H54V59.41L52.39 57.38Z" fill="#fff"/></svg>', label: 'المدينة المنورة', size: 48 }
  };
  var CITY = {
    madinah: '<svg viewBox="0 0 14.67 14.67" width="15" height="15" aria-hidden="true"><rect width="14.67" height="14.67" rx="7.33" style="fill:var(--nkc-city-madinah)"/><path d="M10.13 8.05V6.41C10.13 5.32 9.48 4.34 8.48 3.92L7.33 3.42L6.18 3.91C5.18 4.34 4.54 5.32 4.54 6.40V8.03L4 8.72V10.33H10.67V8.72L10.13 8.05Z" fill="#fff"/></svg>',
    makkah: '<svg viewBox="0 0 14.67 14.67" width="15" height="15" aria-hidden="true"><rect width="14.67" height="14.67" rx="7.33" style="fill:var(--brand-kiswah-reverence)"/><path d="M2.55 5.01V10.61L8.30 12.81L12.05 9.81V4.01L6.34 1.81L2.55 5.01Z" fill="#fff"/></svg>'
  };
  function LogoIcon(p) {
    var L = LOGO[p.entity], sz = p.size || L.size || 32, k = sz / 32;
    var mark = L.img ? h('img', { src: A(L.img), alt: '', style: { position: 'absolute', left: L.box[0] * k, top: L.box[1] * k, width: L.box[2] * k, height: L.box[3] * k } })
      : h('span', { style: { position: 'absolute', inset: 0 }, dangerouslySetInnerHTML: { __html: L.svg } });
    return h('span', { className: 'nkc-logo', role: 'img', 'aria-label': L.label, title: L.label, style: { width: sz, height: sz, background: L.bg } }, mark,
      p.city ? h('span', { className: 'nkc-logo-city', dangerouslySetInnerHTML: { __html: CITY[p.city] } }) : null);
  }
  function LogosGroup(p) { // items: [{ entity, city? }]
    return h('span', { className: 'nkc-logos', dir: 'ltr', 'data-figma': 'Logos Group' }, p.items.map(function (x, i) { return h(LogoIcon, Object.assign({ key: i, size: p.size }, x)); }));
  }

  /* Location Guide — 80622:21047 */
  function LocationGuide(p) {
    var q = encodeURIComponent(p.query || 'Ajyad electric carts, Makkah');
    return h(Message, { bot: p.bot, from: 'nusuk', figma: '80622:21047', padEnd: 'md' },
      h('p', { className: 'nkc-lg-title body-1-regular' }, p.title || 'إتبع الإرشادات التالية للوصول لموقع العربات الكهربائية في منطقة أجياد.'),
      h('div', { className: 'nkc-lg-body' },
      h('figure', { className: 'nkc-lg-img' }, h('img', { className: 'glow', src: p.image || A('ajyad-guide.jpg'), alt: '', 'aria-hidden': true, loading: 'lazy' }), h('img', { src: p.image || A('ajyad-guide.jpg'), alt: p.imageAlt || 'منطقة العربات الكهربائية في أجياد', loading: 'lazy' })),
      h('p', { className: 'nkc-lg-steps body-2-regular' }, p.steps || 'توجه إلى (باب 3) أمام فندق الصفوة ← واصل السير حتى مفترق الطريق ← اتجه يمينًا نحو منطقة الفرز والانتظار حتى تصل'),
      h('div', { className: 'nkc-cards2' },
        h(SelCard, { icon: 'maps', title: 'فتح خرائط نسك', onClick: p.onNusukMaps }),
        h(SelCard, { icon: 'google-maps', title: 'فتح خرائط Google', onClick: function () { if (p.onGoogleMaps) p.onGoogleMaps(); else window.open('https://www.google.com/maps/search/?api=1&query=' + q, '_blank', 'noopener'); } }))));
  }

  /* Shared filter strip (Input/Type=Select × 3, Filled) used by Hotel Choose and Flights Selection */
  function Filters(p) {
    return h('div', { className: 'nkc-filters' }, (p.items || []).map(function (f, i) {
      return h('button', { key: i, type: 'button', className: 'nk nk-field nkc-filter', onClick: function () { if (p.onEdit) p.onEdit(f.key || i); }, 'aria-label': f.label + ': ' + f.value },
        h('span', { className: 'nk-field-box' }, f.icon && FIG_ICONS[f.icon] ? FigIcon(f.icon, 24) : Ic(f.icon, 'nr'),
          h('span', { className: 'nkc-fld-col' }, h('span', { className: 'nkc-fld-lbl notes-1-regular' }, f.label), h('span', { className: 'body-2-regular nkc-ellipsis' }, f.value))));
    }));
  }
  var HOTEL_FILTERS = [{ key: 'area', label: 'المنطقة', value: 'جدة', icon: 'location-01' }, { key: 'guests', label: 'النزلاء', value: '4 بالغون', icon: 'user-group-02' }, { key: 'date', label: 'التاريخ', value: '12 يناير إلى 18 يناير', icon: 'calendar-04' }];
  var HOTELS = [{ id: 'h1', name: 'دار التوحيد انتركونتيننتال', rating: 5, reviews: 234, dist: '400 متر من الحرم المكي', rooms: 3, beds: 3, baths: 'دورة مياه واحدة', nights: 3, price: '1,000', was: '1,000', off: 'خصم 25%', urgency: '20 حجز في الساعة الأخيرة', nusuk: true, freeCancel: true },
    { id: 'h2', name: 'دار التوحيد انتركونتيننتال', rating: 5, reviews: 234, dist: '400 متر من الحرم المكي', rooms: 3, beds: 3, baths: 'دورة مياه واحدة', nights: 3, price: '1,000', was: '1,000', off: 'خصم 25%', urgency: '20 حجز في الساعة الأخيرة', nusuk: true, freeCancel: false },
    { id: 'h3', name: 'دار التوحيد انتركونتيننتال', rating: 5, reviews: 234, dist: '400 متر من الحرم المكي', rooms: 3, beds: 3, baths: 'دورة مياه واحدة', nights: 3, price: '1,000', was: '1,000', off: 'خصم 25%', urgency: '20 حجز في الساعة الأخيرة', nusuk: true, freeCancel: true },
    { id: 'h4', name: 'دار التوحيد انتركونتيننتال', rating: 5, reviews: 234, dist: '400 متر من الحرم المكي', rooms: 3, beds: 3, baths: 'دورة مياه واحدة', nights: 3, price: '1,000', was: '1,000', off: 'خصم 25%', urgency: '20 حجز في الساعة الأخيرة', nusuk: false, freeCancel: true }];
  /* Hotel Offer card (Figma "Hotel Offer"). `urgency` renders the Figma fire line — see QA F29 before shipping. */
  function HotelCard(p) {
    var x = p.hotel, f = React.useState(false), fav = f[0], setFav = f[1];
    return h('article', { className: 'nkc-hotel' + (p.selected ? ' selected' : ''), 'data-figma': 'Hotel Offer' },
      h('button', { type: 'button', className: 'nkc-hotel-hit', 'aria-pressed': !!p.selected, 'aria-label': 'اختر ' + x.name + '، ' + x.price + ' ريال لـ ' + x.nights + ' ليالٍ', onClick: p.onSelect }),
      h('div', { className: 'nkc-hotel-img' }, h('img', { src: x.image || A('hotel-1.jpg'), alt: '', loading: 'lazy' }),
        h('div', { className: 'nkc-hotel-tags' }, x.nusuk ? h(N.Chip, { state: 'gold', size: 'md' }, FigIcon('nusuk-mark', 14), 'إختيارات نسك') : null, x.freeCancel ? h(N.Chip, { state: 'white', size: 'md' }, 'إلغاء حجز مجاني') : null),
        h('button', { type: 'button', className: 'nkc-fav' + (fav ? ' on' : ''), 'aria-pressed': fav, 'aria-label': fav ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة', onClick: function () { setFav(!fav); } }, FigIcon('favourite', 24))),
      h('div', { className: 'nkc-hotel-body' },
        h('div', { className: 'nkc-hotel-head' },
          h('div', null, h('h3', { className: 'body-1-regular' }, x.name), h('div', { className: 'nkc-hotel-dist notes-1-regular' }, Ic('hajj-service-solid', 'sm'), x.dist)),
          h('div', { className: 'nkc-hotel-rate' }, h('span', { className: 'notes-1-regular' }, Ic('star', 'sm'), h('bdi', null, x.rating)), h('span', { className: 'notes-2-regular' }, x.reviews + ' تقييم'))),
        h('div', { className: 'nkc-hotel-specs notes-2-regular' }, h('span', null, FigIcon('door-02', 16), x.rooms + ' غرف'), h('i', null, '·'), h('span', null, Ic('bed-double', 'sm'), x.beds + ' أسرّة'), h('i', null, '·'), h('span', null, FigIcon('man-woman', 16), x.baths))),
      h('div', { className: 'nkc-hotel-foot' },
        h('div', { className: 'nkc-hotel-price' }, h('span', { className: 'notes-1-regular nkc-muted' }, x.nights + ' ليالي'), h('span', { className: 'nkc-amt', dir: 'ltr' }, Ic('riyal', 'nr'), h('span', { className: 'display-2-light' }, x.price))),
        h('div', { className: 'nkc-hotel-promo' }, p.urgency === true && x.urgency ? h('span', { className: 'nkc-urg notes-2-regular' }, FigIcon('fire-03', 16), x.urgency) : null,
          x.off ? h('span', { className: 'nkc-was' }, h('s', { dir: 'ltr', className: 'notes-1-regular' }, x.was), h(N.Chip, { state: 'error', size: 'xs' }, x.off)) : null)));
  }
  function HotelChoose(p) {
    var s = React.useState(p.selected || null), sel = s[0], setSel = s[1], e = React.useState(false), err = e[0], setErr = e[1];
    var list = p.hotels || HOTELS;
    return h(Message, { bot: p.bot, from: 'nusuk', bg: false, actions: true, figma: '80625:21403', copyText: 'حجز الفنادق' },
      h('div', { className: 'nkc-qcard' }, h('div', { className: 'nkc-qb' }, h('div', { className: 'nkc-type' }, Ic('bed-double', 'sm'), h('span', null, 'حجز الفنادق'), h('span', { className: 'grow' })), h('div', { className: 'nkc-title' }, p.title || 'إختر من بين الفنادق المتنوعة في جدة.')), h(Filters, { items: p.filters || HOTEL_FILTERS, onEdit: p.onEditFilter })),
      h('div', { className: 'nkc-rail', role: 'listbox', 'aria-label': 'الفنادق المتاحة' }, list.map(function (x) { return h(HotelCard, { key: x.id, hotel: x, urgency: p.urgency, selected: sel === x.id, onSelect: function () { setSel(x.id); setErr(false); } }); })),
      err ? h(N.Hint, { type: 'error' }, 'اختر فندقًا للمتابعة.') : null,
      h('div', { className: 'nkc-cta' }, h(N.Button, { kind: 'primary', size: 'md', icon: 'right', iconName: 'tick-02', onClick: function () { var x = list.filter(function (y) { return y.id === sel; })[0]; if (x) { if (p.onConfirm) p.onConfirm(x); } else setErr(true); } }, 'التأكيد والمتابعة')));
  }

  /* Flights Selection — 80626:36740, Flight Ticket (Selected=Off, Version=Full) */
  var FLIGHTS = [{ id: 'f1', from: { country: 'السعودية', flag: '🇸🇦', time: '10:30', code: 'JED' }, to: { country: 'بريطانيا', flag: '🇬🇧', time: '02:22', code: 'LCY' }, dur: '1 ساعة 22 دقيقة', stops: 'رحلة مباشرة', tags: ['اقتصادية', 'حقيبتين - 23 كجم', 'الاقتصادية'], ribbon: 'الارخص', seats: '3 مقاعد', price: '3600', airline: 'الخطوط السعودية', operator: 'تدار بواسطة فلاى ناس' },
    { id: 'f2', from: { country: 'السعودية', flag: '🇸🇦', time: '10:30', code: 'JED' }, to: { country: 'بريطانيا', flag: '🇬🇧', time: '02:22', code: 'LCY' }, dur: '1 ساعة 22 دقيقة', stops: 'رحلة مباشرة', tags: ['اقتصادية', 'حقيبتين - 23 كجم', 'الاقتصادية'], ribbon: 'الارخص', seats: '3 مقاعد', price: '3600', airline: 'الخطوط السعودية', operator: 'تدار بواسطة فلاى ناس' },
    { id: 'f3', from: { country: 'السعودية', flag: '🇸🇦', time: '10:30', code: 'JED' }, to: { country: 'بريطانيا', flag: '🇬🇧', time: '02:22', code: 'LCY' }, dur: '1 ساعة 22 دقيقة', stops: 'رحلة مباشرة', tags: ['اقتصادية', 'حقيبتين - 23 كجم', 'الاقتصادية'], seats: '3 مقاعد', price: '3600', airline: 'الخطوط السعودية', operator: 'تدار بواسطة فلاى ناس' }];
  function FlightTicketFull(p) {
    var x = p.flight;
    function end(e, cls) { return h('div', { className: 'nkc-ft-end ' + cls }, h('span', { className: 'notes-1-regular' }, h('span', { 'aria-hidden': true }, e.flag + ' '), e.country), h('span', { className: 'headline-1-regular', dir: 'ltr' }, e.time), h('span', { className: 'notes-1-regular nkc-muted', dir: 'ltr' }, e.code)); }
    return h('article', { className: 'nkc-ft' + (p.selected ? ' selected' : ''), 'data-figma': 'Flight Ticket/Selected=' + (p.selected ? 'On' : 'Off') + ', Version=Full' },
      h('button', { type: 'button', className: 'nkc-hotel-hit', 'aria-pressed': !!p.selected, 'aria-label': 'اختر رحلة ' + x.airline + ' من ' + x.from.code + ' ' + x.from.time + ' إلى ' + x.to.code + ' ' + x.to.time + '، ' + x.price + ' ريال لكل مسافر', onClick: p.onSelect }),
      x.ribbon ? h('span', { className: 'nkc-ft-ribbon notes-2-regular' }, x.ribbon) : null,
      h('div', { className: 'nkc-ft-top' },
        h('div', { className: 'nkc-ft-route' }, end(x.from, 'from'),
          h('div', { className: 'nkc-ft-mid' }, h('span', { className: 'notes-2-regular' }, x.dur), h('span', { className: 'nkc-ft-arc', 'aria-hidden': true }, h('i'), h('b', null, Ic('airplane-02', 'sm')), h('i')), h('span', { className: 'notes-2-regular' }, x.stops)),
          end(x.to, 'to')),
        h('div', { className: 'nkc-ft-tags' }, x.tags.map(function (t, i) { return h(N.Chip, { key: i, state: 'default', size: 'xs' }, t); }))),
      h('div', { className: 'nkc-ft-bottom' },
        h('div', { className: 'nkc-ft-air' }, h(LogosGroup, { size: 28, items: x.logos || [{ entity: 'egyptair' }, { entity: 'riyadhair' }, { entity: 'saudia' }] }), h('span', { className: 'body-2-regular' }, x.airline), h('span', { className: 'notes-2-regular nkc-muted' }, x.operator)),
        h('div', { className: 'nkc-ft-price' }, p.urgency === true && x.seats ? h('span', { className: 'nkc-urg notes-2-regular' }, x.seats) : null, h('span', { className: 'nkc-amt', dir: 'ltr' }, Ic('riyal', 'nr'), h('span', { className: 'headline-1-regular' }, x.price)), h('span', { className: 'notes-2-regular nkc-muted' }, 'لكل مسافر'))));
  }
  function FlightsSelection(p) {
    var s = React.useState(p.selected || null), sel = s[0], setSel = s[1], a = React.useState(false), all = a[0], setAll = a[1], e = React.useState(false), err = e[0], setErr = e[1];
    var list = p.flights || FLIGHTS, shown = all ? list.concat(list.map(function (x) { return Object.assign({}, x, { id: x.id + 'b', ribbon: null }); })) : list;
    return h(Message, { bot: p.bot, from: 'nusuk', bg: false, actions: true, figma: '80652:10299', copyText: 'حجز الطيران' },
      h('div', { className: 'nkc-qcard' }, h('div', { className: 'nkc-qb' }, h('div', { className: 'nkc-type' }, Ic('airplane-01', 'sm'), h('span', null, 'حجز الطيران'), h('span', { className: 'grow' })), h('div', { className: 'nkc-title' }, p.title || 'اختر رحلتك من بين الرحلات المتاحة.')), h(Filters, { items: p.filters || HOTEL_FILTERS, onEdit: p.onEditFilter })),
      h('div', { className: 'nkc-ftlist', role: 'listbox', 'aria-label': 'الرحلات المتاحة' }, shown.map(function (x) { return h(FlightTicketFull, { key: x.id, flight: x, urgency: p.urgency, selected: sel === x.id, onSelect: function () { setSel(x.id); setErr(false); } }); })),
      all ? null : h('div', { className: 'nkc-showall' }, h(N.Button, { kind: 'ghost', size: 'md', icon: 'none', onClick: function () { setAll(true); }, className: 'nkc-btn-fig' }, h(F, null, h('span', null, 'عرض كافة الرحلات المتاحة'), FigIcon('arrow-expand-02', 20)))),
      err ? h(N.Hint, { type: 'error' }, 'اختر رحلة للمتابعة.') : null,
      h('div', { className: 'nkc-cta' }, h(N.Button, { kind: 'primary', size: 'md', icon: 'right', iconName: 'tick-02', onClick: function () { var x = shown.filter(function (y) { return y.id === sel; })[0]; if (x) { if (p.onConfirm) p.onConfirm(x); } else setErr(true); } }, 'التأكيد والمتابعة')));
  }

  /* Style=Single Choose — 80626:36740 (12 November 2026): one answer from a list of DL Option Cards (Icon with Action). The chosen card turns success. */
  var CHOICES = [{ icon: 'alert-circle', title: 'الحجوزات' }, { icon: 'alert-circle', title: 'المدفوعات والاسترداد' }, { icon: 'alert-circle', title: 'تصريح الحج' }, { icon: 'alert-circle', title: 'الحساب والبيانات' }]; // as written in Figma; lead icon alert-circle (DL) since 15 Nov 2026
  function SingleChoose(p) {
    /* Single Choose 80626:36740 (Figma 6 Dec 2026): Ivory option cards, Primary XS tick-02 on every card, green fill when chosen.
       search: Search Country 80867:23484 / Search City 80867:23982 add a search pill (Buttons/Surface/Reject, 44 high) that filters the list;
       there the tick is Secondary until the card is chosen. Options may carry flag (FLAGS code) instead of icon. */
    var s = React.useState(p.selected == null ? null : p.selected), sel = s[0], setSel = s[1], e = React.useState(false), err = e[0], setErr = e[1];
    var q = React.useState(''), query = q[0], setQuery = q[1];
    var list = p.options || CHOICES, title = p.title || 'استفسارك بخصوص أي موضوع من التالي:';
    var shown = list.map(function (o, i) { return [o, i]; }).filter(function (x) { return !query || x[0].title.indexOf(query.trim()) > -1; });
    return h(Question, { figma: p.figma || '80626:36740', type: p.type || 'المساعدة والدعم', typeIcon: p.typeIcon || 'support', title: title, cta: p.cta, onConfirm: function () { if (sel == null) setErr(true); else if (p.onConfirm) p.onConfirm(list[sel], sel); } },
      h('div', { className: 'nkc-choices' + (p.search ? ' search' : '') },
        p.search ? h('label', { className: 'nkc-choice-search' }, Ic('search-01', 'nr'), h('input', { type: 'search', className: 'body-2-regular', placeholder: p.search, 'aria-label': p.search, value: query, onChange: function (ev) { setQuery(ev.target.value); } })) : null,
        h('div', { className: 'nkc-choices-list', role: 'radiogroup', 'aria-label': title }, shown.map(function (x) {
          var o = x[0], i = x[1], on = sel === i;
          return h('button', { key: i, type: 'button', role: 'radio', 'aria-checked': on, className: 'nk nk-shell nk-opt nkc-choice' + (on ? ' on' : ''), onClick: function () { setSel(i); setErr(false); } },
            o.flag ? h('span', { className: 'lead' }, h(Flag, { code: o.flag })) : o.icon ? h('span', { className: 'lead' }, FIG_ICONS[o.icon] ? FigIcon(o.icon, 24) : Ic(o.icon)) : null,
            h('span', { className: 'txt body-2-regular' }, o.title),
            h('span', { className: 'act', 'aria-hidden': true }, h('span', { className: 'nkc-choice-go' + (p.search && !on ? ' secondary' : '') }, Ic('tick-02', 'sm'))));
        }), shown.length ? null : h('p', { className: 'nkc-choice-none body-2-regular' }, 'لا توجد نتائج مطابقة.'))),
      err ? h(N.Hint, { type: 'error' }, p.errorText || 'اختر خيارًا للمتابعة.') : null);
  }
  /* Search Country / Search City presets (Figma 6 Dec 2026) */
  var SEARCH_COUNTRY = { figma: '80867:23484', type: 'شركات الحج والعمرة', typeIcon: 'building-03', title: 'في أي دولة تبحث عن وكيل أو شركة؟', search: 'ابحث باسم الدولة', selected: 1, options: [{ flag: 'id', title: 'إندونيسيا' }, { flag: 'eg', title: 'مصر' }, { flag: 'pk', title: 'باكستان' }, { flag: 'in', title: 'الهند' }, { flag: 'bd', title: 'بنغلادش' }, { flag: 'tr', title: 'تركيا' }] };
  var SEARCH_CITY = { figma: '80867:23982', type: 'شركات الحج والعمرة', typeIcon: 'building-03', title: 'في أي مدينة؟', search: 'ابحث باسم المدينة', selected: 2, options: [{ title: 'كل المدن في مصر' }, { title: 'القاهرة' }, { title: 'الإسكندرية' }, { title: 'الجيزة' }, { title: 'المنصورة' }, { title: 'أسيوط' }] };
  function SearchChoose(p) { var base = p.kind === 'city' ? SEARCH_CITY : SEARCH_COUNTRY; return h(SingleChoose, Object.assign({}, base, p)); }

  /* Screen closure — Companion visit notes (80852:64821, Figma 6 Dec 2026).
     Header: _NoticeBar Master, gradient Surface/shade 2 → Screen BK, radius 18/18/0/0, bot 38 + Notes 1 (Alerts/Text/Reject) + Body 2.
     Notes: white card, radius 18 (0 at the bottom when Ask is shown), padding 26/18/32/18, items gap 12 with a 44 image icon and a hairline under all but the last.
     Ask Nusuk (Proposed in Figma): bot 38, Body 1 title, Notes 1 subtitle, Secondary XS suggestion buttons, Secondary MD customer-support button. */
  var CLOSURE_ICONS = { permit: 'closure/permit.png', clock: 'closure/clock.png', calendar: 'closure/calendar.png', person: 'closure/person.png', disability: 'closure/disability.png' /* Type=Disability 80959:18059, Figma 12 Dec 2026 */ };
  var VISIT_NOTES = {
    lead: 'سعة الحِجر 4,000 مصل يوميًا، مناصفة بين الرجال والنساء. وإن لم تجد موعدًا، فلعلّ الله يكتب لك أجر ما نويت.',
    title: 'دعنى اساعدك للإستعداد لصلاتك القادمة 💚',
    items: [
      { icon: 'permit', text: 'يعرض كل شخص تصريحه عند البوابة، ويمكن لصاحب الحجز عرض تصاريح مرافقيه من حسابه.' },
      { icon: 'clock', text: 'احضر قبل موعدك بوقت كافٍ؛ يكون الدخول في الفترة المحددة في التصريح.' },
      { icon: 'calendar', text: 'إن تعذّرت زيارتك فألغِ الحجز من «حجوزاتي» ليتاح المكان لغيرك.' },
      { icon: 'person', text: 'إن احتجت مساعدة في الحركة فأخبر المنظمين عند البوابة.' }
    ],
    ask: { title: 'اسأل نسك عن زيارتك', sub: 'إجابات من مصادر نسك فقط، ومعها حجوزاتك.', questions: ['تصريحي لا يظهر', 'منعت من الدخول رغم وجود تصريح', 'أريد تغيير موعد زيارتي'], help: 'ما زلت أواجه مشكلة' }
  };
  function ScreenClosure(p) {
    var d = Object.assign({}, VISIT_NOTES, p.content || {}), ask = p.ask === false ? null : Object.assign({}, VISIT_NOTES.ask, p.ask || {}), loc = p.location || C_LOC.value;
    return h('section', { className: 'nkc-sclose' + (ask ? ' has-ask' : ''), 'data-figma': '80852:64821', 'aria-label': p.label || 'ملاحظات الزيارة' },
      h('header', { className: 'nkc-sclose-head' }, h(Bot, { location: loc, size: 38, mirror: true, motion: p.motion }),
        h('div', { className: 'nkc-sclose-htxt' }, d.lead ? h('p', { className: 'nkc-sclose-lead' }, d.lead) : null, h('p', { className: 'nkc-sclose-title' }, d.title))),
      h('ul', { className: 'nkc-sclose-notes' }, d.items.map(function (it, i) {
        return h('li', { key: i, className: 'nkc-sclose-item' }, h('img', { className: 'nkc-sclose-ic', src: it.src || A(CLOSURE_ICONS[it.icon] || it.icon), alt: '', width: 44, height: 44 }), h('p', null, it.text));
      })),
      ask ? h('div', { className: 'nkc-sclose-ask', 'data-figma': '80852:64821', 'data-proposed': 'true' },
        h(Bot, { location: loc, size: 38, mirror: true, motion: p.motion }),
        h('div', { className: 'nkc-sclose-acol' }, h('div', { className: 'nkc-sclose-atxt' }, h('h3', { className: 'body-1-regular' }, ask.title), h('p', { className: 'notes-1-regular' }, ask.sub)),
          h('div', { className: 'nkc-sclose-qs' }, ask.questions.map(function (t, i) { return h(N.Button, { key: i, kind: 'secondary', size: 'xs', onClick: function () { if (p.onAsk) p.onAsk(t, i); } }, t); })),
          h('div', { className: 'nkc-sclose-help' }, h(N.Button, { kind: 'secondary', size: 'md', icon: 'left', iconName: 'customer-support', onClick: p.onHelp }, ask.help)))) : null);
  }

  /* Booking_Ticket — 80632:38114 (4 statuses; master 80632:38068) */
  var BOOKING = {
    umrah: { node: '80632:38115', title: 'استكمل إجراءات إصدار التأشيرة لعمرتك ✈️', chips: [['pending', 'التأشيرة'], ['default', 'الفنادق'], ['default', 'الطيران']], logos: [{ entity: 'saudia' }, { entity: 'marriott', city: 'madinah' }], from: { label: 'الذهاب', value: '22 يونيو' }, to: { label: 'العودة', value: '30 يونيو' }, cta: true, aria: 'متابعة إصدار التأشيرة' },
    flight: { node: '80632:38117', title: 'رحلتك من 🇯🇵 طوكيو\nإلى 🇸🇦 جدة', chips: [['default', 'SV1051'], ['pending', 'بدء تسجيل الرحلة']], logos: [{ entity: 'riyadhair' }, { entity: 'marriott', city: 'makkah' }], from: { value: '02:22', meta: 'اليوم · بعد صلاة العصر', ltr: true }, to: { value: '22:02', meta: 'اليوم · بعد صلاة العصر', ltr: true }, cta: false },
    rawdah: { node: '80632:38119', title: 'اليوم زيارتك للروضة الشريفة 🙏', chips: [['default', 'موعد رجال'], ['success', 'حجز مؤكد']], logos: [{ entity: 'madinah' }], bot: 'madinah', from: { value: '04:20', meta: 'اليوم · بعد صلاة العصر', ltr: true }, to: null, cta: true, aria: 'عرض حجز الروضة الشريفة' },
  };
  function BookingTicket(p) {
    var k = p.status || 'umrah', b = BOOKING[k];
    function pt(x, cls) { return x ? h('div', { className: 'nkc-bt-pt ' + cls }, x.label ? h('span', { className: 'notes-2-regular nkc-muted' }, x.label) : null, h('span', { className: x.ltr ? 'body-1-regular' : 'body-2-regular', dir: x.ltr ? 'ltr' : undefined }, x.value), x.meta ? h('span', { className: 'notes-2-regular nkc-muted' }, x.meta) : null) : null; }
    return h('article', { className: 'nkc-bt ' + k, 'data-figma': b.node },
      h('div', { className: 'nkc-bt-top' }, b.bg ? h('img', { className: 'nkc-bt-bg', src: A(b.bg), alt: '', 'aria-hidden': true }) : null,
        h(Bot, { location: b.bot || 'makkah', size: 36 }),
        h('div', { className: 'nkc-bt-main' }, h('h3', { className: 'body-1-regular' }, b.title), h('div', { className: 'nkc-bt-chips' }, b.chips.map(function (c, i) { return h(N.Chip, { key: i, state: c[0], size: 'md' }, c[1]); }))),
        b.logos ? h('span', { className: 'nkc-bt-logos' }, h(LogosGroup, { items: b.logos })) : null),
      h('div', { className: 'nkc-bt-bottom' }, pt(b.from, 'from'), b.to ? h('span', { className: 'nkc-bt-line', 'aria-hidden': true }, h('i')) : h('span', { style: { flex: 1 } }), pt(b.to, 'to'),
        b.cta ? h(N.Button, { kind: 'primary', size: 'sm', icon: 'only', iconName: 'arrow-left-02', ariaLabel: b.aria, onClick: p.onOpen }) : null));
  }
  /* ================= Conversation flows · NusukChat 2.12.0 (Figma pull 9 December 2026) =================
     💬 Chat UI › page 2402:18252: the 19 `_Chat …` sets (80773:*). One component per set; `status` picks the state.
     Status names say what the state is. FLOW_SETS maps each status to the Figma variant it draws, because some Figma
     names say otherwise (GCC ID Filled/Error are swapped; Email OTP "Filled" and Phone OTP "Failed" are the failure
     message; Nafath "Filled" is the ID error; two sets are both named "_Chat Visa-Border").
     Texts are Figma's with the spelling fixes in FLOW_COPY_FIXES; every %s is a prop. "Conv. closure" states are
     _Chat General instances in Figma, so they render ChatGeneral. CTAs stay enabled (DESIGN.md: never disable the main
     action to hide validation): a tap with a missing or invalid answer shows the error state, as PasswordField does. */
  Object.assign(FIG_ICONS, {
    /* Hugeicons Stroke Rounded 24, exported from the _Chat sets on 9 Dec 2026: not in the DL icon set */
    'smart-phone-01': ['0 0 24 24', 'M12.0557 1.25C13.6583 1.24998 14.9373 1.2499 15.9404 1.38477C16.9767 1.52409 17.8298 1.81998 18.5049 2.49512C19.18 3.17025 19.4759 4.02332 19.6152 5.05957C19.7501 6.06266 19.75 7.34174 19.75 8.94434V15.0557C19.75 16.6583 19.7501 17.9373 19.6152 18.9404C19.4759 19.9767 19.18 20.8298 18.5049 21.5049C17.8298 22.18 16.9767 22.4759 15.9404 22.6152C14.9373 22.7501 13.6583 22.75 12.0557 22.75H11.9443C10.3417 22.75 9.06266 22.7501 8.05957 22.6152C7.02332 22.4759 6.17025 22.18 5.49512 21.5049C4.81999 20.8298 4.52409 19.9767 4.38477 18.9404C4.2499 17.9373 4.24998 16.6583 4.25 15.0557V8.94434C4.24998 7.34174 4.2499 6.06266 4.38477 5.05957C4.52409 4.02332 4.81998 3.17025 5.49512 2.49512C6.17025 1.81998 7.02332 1.52409 8.05957 1.38477C9.06266 1.2499 10.3417 1.24998 11.9443 1.25H12.0557ZM15.6172 2.85645C15.5374 3.33254 15.465 3.75 15.3652 4.08984C15.2461 4.49551 15.0673 4.87674 14.7236 5.18164C14.3682 5.49683 13.959 5.62981 13.5205 5.69043C13.107 5.74758 12.5966 5.74805 12.002 5.74805C11.4072 5.74805 10.896 5.74759 10.4824 5.69043C10.044 5.6298 9.63473 5.49685 9.2793 5.18164C8.93564 4.87674 8.7568 4.49552 8.6377 4.08984C8.53794 3.74996 8.46452 3.33261 8.38477 2.85645C8.34253 2.86147 8.30077 2.86558 8.25977 2.87109C7.38983 2.98805 6.90565 3.20568 6.55566 3.55566C6.20568 3.90565 5.98805 4.38983 5.87109 5.25977C5.75128 6.15123 5.75 7.32908 5.75 9V15C5.75 16.6709 5.75128 17.8488 5.87109 18.7402C5.98805 19.6102 6.20568 20.0944 6.55566 20.4443C6.90565 20.7943 7.38983 21.0119 8.25977 21.1289C9.15123 21.2487 10.3291 21.25 12 21.25C13.6709 21.25 14.8488 21.2487 15.7402 21.1289C16.6102 21.0119 17.0943 20.7943 17.4443 20.4443C17.7943 20.0944 18.0119 19.6102 18.1289 18.7402C18.2487 17.8488 18.25 16.6709 18.25 15V9C18.25 7.32908 18.2487 6.15123 18.1289 5.25977C18.0119 4.38983 17.7943 3.90565 17.4443 3.55566C17.0943 3.20568 16.6102 2.98805 15.7402 2.87109C15.6999 2.86567 15.6588 2.8614 15.6172 2.85645ZM13 18.25C13.4142 18.25 13.75 18.5858 13.75 19C13.75 19.4142 13.4142 19.75 13 19.75H11C10.5858 19.75 10.25 19.4142 10.25 19C10.25 18.5858 10.5858 18.25 11 18.25H13ZM12 2.75C11.1889 2.75 10.494 2.75056 9.8916 2.76465C9.95992 3.16482 10.0127 3.4473 10.0771 3.66699C10.1537 3.9278 10.2213 4.01247 10.2744 4.05957C10.3328 4.11137 10.4244 4.1676 10.6885 4.2041C10.9778 4.24405 11.3732 4.24805 12.002 4.24805C12.6304 4.24804 13.0252 4.24402 13.3145 4.2041C13.5785 4.16761 13.6701 4.11136 13.7285 4.05957C13.7816 4.01247 13.8492 3.92778 13.9258 3.66699C13.9902 3.44733 14.042 3.16472 14.1104 2.76465C13.5075 2.75051 12.812 2.75 12 2.75Z'],
    'user-id-verification': ['0 0 24 24', 'M2.46289 15.0508C2.87652 15.0303 3.22842 15.3491 3.24902 15.7627C3.35203 17.8338 3.6597 18.8799 4.37598 19.5938C5.20224 20.4171 6.45723 20.6886 9.15137 20.75C9.56531 20.7594 9.89296 21.1027 9.88379 21.5166C9.87435 21.9307 9.53129 22.2594 9.11719 22.25C6.47886 22.1899 4.61922 21.9536 3.31738 20.6562C2.17116 19.514 1.85609 17.9506 1.75098 15.8369C1.73059 15.4234 2.0493 15.0714 2.46289 15.0508ZM21.5371 15.0508C21.9507 15.0714 22.2694 15.4234 22.249 15.8369C22.1439 17.9506 21.8288 19.514 20.6826 20.6562C19.3808 21.9535 17.5211 22.1899 14.8828 22.25C14.4687 22.2594 14.1256 21.9307 14.1162 21.5166C14.107 21.1027 14.4347 20.7594 14.8486 20.75C17.5428 20.6886 18.7978 20.4171 19.624 19.5938C20.3403 18.8799 20.648 17.8339 20.751 15.7627C20.7716 15.3491 21.1235 15.0303 21.5371 15.0508ZM6.95801 16.4824C9.57101 13.7457 14.3844 13.598 17.0518 16.4922C17.3321 16.7968 17.3123 17.2712 17.0078 17.5518C16.7032 17.8321 16.2288 17.8123 15.9482 17.5078C13.902 15.2881 10.0923 15.3701 8.04199 17.5176C7.75595 17.8171 7.28199 17.828 6.98242 17.542C6.68288 17.2559 6.67199 16.782 6.95801 16.4824ZM11.9912 6.25C13.7871 6.25 15.2451 7.70407 15.2451 9.5C15.2451 11.2959 13.7871 12.75 11.9912 12.75C10.1955 12.7498 8.73828 11.2958 8.73828 9.5C8.73828 7.70417 10.1955 6.25017 11.9912 6.25ZM11.9912 7.75C11.0219 7.75017 10.2383 8.53462 10.2383 9.5C10.2383 10.4654 11.0219 11.2498 11.9912 11.25C12.9607 11.25 13.7451 10.4655 13.7451 9.5C13.7451 8.53451 12.9607 7.75 11.9912 7.75ZM9.11719 1.75C9.53129 1.74056 9.87435 2.06929 9.88379 2.4834C9.89297 2.89729 9.56532 3.24057 9.15137 3.25C6.45723 3.31139 5.20224 3.58286 4.37598 4.40625C3.6597 5.1201 3.35203 6.16615 3.24902 8.2373C3.22842 8.65094 2.87652 8.96972 2.46289 8.94922C2.0493 8.92865 1.73059 8.57664 1.75098 8.16309C1.85609 6.04945 2.17116 4.48599 3.31738 3.34375C4.61922 2.04645 6.47887 1.81012 9.11719 1.75ZM14.8828 1.75C17.5211 1.81012 19.3808 2.04646 20.6826 3.34375C21.8288 4.48599 22.1439 6.04945 22.249 8.16309C22.2694 8.57664 21.9507 8.92865 21.5371 8.94922C21.1235 8.9697 20.7716 8.65093 20.751 8.2373C20.648 6.16613 20.3403 5.1201 19.624 4.40625C18.7978 3.58285 17.5428 3.31139 14.8486 3.25C14.4347 3.24057 14.107 2.89729 14.1162 2.4834C14.1256 2.06929 14.4687 1.74056 14.8828 1.75Z'],
    'mail-at-sign-02': ['0 0 24 24', 'M17.4996 11.7419C20.3946 11.7419 22.7495 14.097 22.7496 16.9919V17.4919C22.7496 18.7329 21.7406 19.7419 20.4996 19.7419C19.7808 19.7418 19.1401 19.4026 18.7281 18.8767C18.3751 19.1077 17.9526 19.2419 17.4996 19.2419C16.2588 19.2417 15.2496 18.2328 15.2496 16.9919C15.2497 15.7512 16.2589 14.7421 17.4996 14.7419C18.7406 14.7419 19.7495 15.751 19.7496 16.9919V17.4919C19.7496 17.9048 20.0858 18.2417 20.4996 18.2419C20.9136 18.2419 21.2496 17.9049 21.2496 17.4919V16.9919C21.2495 14.924 19.5676 13.2419 17.4996 13.2419C15.4319 13.2421 13.7497 14.9241 13.7496 16.9919C13.7496 19.0598 15.4318 20.7417 17.4996 20.7419C17.9136 20.7419 18.2495 21.078 18.2496 21.4919C18.2496 21.9059 17.9136 22.2419 17.4996 22.2419C14.6048 22.2417 12.2496 19.8868 12.2496 16.9919C12.2497 14.0971 14.6049 11.7421 17.4996 11.7419ZM9.07874 1.78784C11.0437 1.73784 12.9536 1.73785 14.9186 1.78784C18.1566 1.86984 19.9408 1.91559 21.2838 3.25659C22.6287 4.61258 22.666 6.35255 22.733 9.51147V9.52515C22.743 9.96815 22.7477 10.1919 22.7487 10.4949C22.7494 10.9087 22.4155 11.2458 22.0006 11.2478H21.9977C21.5848 11.2477 21.2488 10.9136 21.2477 10.5007C21.2477 10.2107 21.2421 9.99333 21.2321 9.55933V9.54468C21.1691 6.59168 21.1404 5.24319 20.2194 4.31519C19.3024 3.39951 17.9162 3.36386 14.8785 3.28687C12.9396 3.23687 11.0538 3.23687 9.11487 3.28687C6.07718 3.36386 4.6911 3.39842 3.77209 4.31714C2.85409 5.24314 2.82433 6.59072 2.76233 9.54272C2.74134 10.5106 2.74133 11.4928 2.76233 12.4607C2.82433 15.4126 2.85405 16.7603 3.77502 17.6882C4.69202 18.6042 6.0779 18.6405 9.11584 18.7175L10.5143 18.7478C10.9281 18.7571 11.2567 19.0996 11.2477 19.5134C11.2387 19.9224 10.9047 20.2478 10.4977 20.2478L10.4996 20.2458H10.484L9.08264 20.2156C5.84175 20.1336 4.05746 20.0878 2.71448 18.7468C1.36948 17.3918 1.33324 15.6499 1.26624 12.4919C1.24525 11.5031 1.24524 10.4993 1.26624 9.5105C1.33323 6.35162 1.3697 4.61152 2.71155 3.25854C4.05655 1.91455 5.84074 1.86984 9.07874 1.78784ZM17.4996 16.2419C17.0859 16.2421 16.7497 16.5791 16.7496 16.9919C16.7496 17.4048 17.0858 17.7417 17.4996 17.7419C17.9136 17.7419 18.2496 17.4049 18.2496 16.9919C18.2495 16.579 17.9136 16.2419 17.4996 16.2419ZM16.6188 6.84741C16.9757 6.63652 17.4351 6.75427 17.6451 7.11108C17.8561 7.46808 17.7385 7.92843 17.3815 8.13843L14.4391 9.87769C13.4582 10.4556 12.7296 10.7438 11.9996 10.7439C11.2706 10.7439 10.5412 10.4547 9.56116 9.87769L6.61877 8.13745C6.26282 7.92648 6.14324 7.46609 6.35413 7.11011C6.56513 6.75411 7.02547 6.63644 7.38147 6.84644L10.3239 8.58569C11.7958 9.45265 12.2034 9.45268 13.6774 8.58569L16.6188 6.84741Z'],
    'sms-code': ['0 0 24 24', 'M4.9541 17.251C5.36751 17.2256 5.72364 17.5407 5.74902 17.9541C5.83398 19.3377 6.06183 19.9965 6.51074 20.4424C6.86418 20.7933 7.35374 21.0117 8.23145 21.1289C9.13016 21.2489 10.3173 21.25 12 21.25C13.6827 21.25 14.8698 21.2489 15.7686 21.1289C16.6463 21.0117 17.1358 20.7933 17.4893 20.4424C17.9382 19.9965 18.166 19.3377 18.251 17.9541C18.2764 17.5407 18.6325 17.2257 19.0459 17.251C19.4593 17.2764 19.7744 17.6325 19.749 18.0459C19.6597 19.5008 19.4091 20.6497 18.5459 21.5068C17.8669 22.181 17.0089 22.4761 15.9668 22.6152C14.9573 22.75 13.67 22.75 12.0557 22.75H11.9443C10.33 22.75 9.04265 22.75 8.0332 22.6152C6.9911 22.4761 6.13311 22.181 5.4541 21.5068C4.59091 20.6497 4.34031 19.5008 4.25098 18.0459C4.22564 17.6325 4.5407 17.2764 4.9541 17.251ZM12 18C12.5523 18 13 18.4477 13 19V19.0098C13 19.562 12.5523 20.0098 12 20.0098C11.4477 20.0098 11 19.562 11 19.0098V19C11 18.4477 11.4477 18 12 18ZM17.0518 6.25C17.9502 6.24997 18.7001 6.25011 19.2949 6.33008C19.9225 6.41451 20.489 6.60031 20.9443 7.05566C21.3997 7.51102 21.5855 8.07747 21.6699 8.70508C21.7499 9.29986 21.75 10.0498 21.75 10.9482V11.0518C21.75 11.9502 21.7499 12.7001 21.6699 13.2949C21.5855 13.9225 21.3997 14.489 20.9443 14.9443C20.489 15.3997 19.9225 15.5855 19.2949 15.6699C18.7001 15.7499 17.9502 15.75 17.0518 15.75L6.94824 15.75C6.04976 15.75 5.29986 15.7499 4.70508 15.6699C4.07747 15.5855 3.51102 15.3997 3.05566 14.9443C2.60031 14.489 2.41451 13.9225 2.33008 13.2949C2.25011 12.7001 2.24997 11.9502 2.25 11.0518V10.9482C2.24997 10.0498 2.25011 9.29986 2.33008 8.70508C2.41451 8.07747 2.60031 7.51102 3.05566 7.05566C3.51102 6.60031 4.07747 6.41451 4.70508 6.33008C5.29986 6.25011 6.04976 6.24997 6.94824 6.25L17.0518 6.25ZM7 7.75C6.03599 7.75 5.38831 7.75146 4.90527 7.81641C4.44388 7.87845 4.24652 7.9859 4.11621 8.11621C3.9859 8.24652 3.87845 8.44388 3.81641 8.90527C3.75146 9.38831 3.75 10.036 3.75 11C3.75 11.964 3.75146 12.6117 3.81641 13.0947C3.87845 13.5561 3.9859 13.7535 4.11621 13.8838C4.24652 14.0141 4.44389 14.1215 4.90527 14.1836C5.38831 14.2485 6.03599 14.25 7 14.25L17 14.25C17.964 14.25 18.6117 14.2485 19.0947 14.1836C19.5561 14.1215 19.7535 14.0141 19.8838 13.8838C20.0141 13.7535 20.1215 13.5561 20.1836 13.0947C20.2485 12.6117 20.25 11.964 20.25 11C20.25 10.036 20.2485 9.38831 20.1836 8.90527C20.1215 8.44388 20.0141 8.24652 19.8838 8.11621C19.7535 7.9859 19.5561 7.87845 19.0947 7.81641C18.6117 7.75146 17.964 7.75 17 7.75L7 7.75ZM7.46973 9.46973C7.76262 9.17683 8.23738 9.17683 8.53027 9.46973C8.82317 9.76262 8.82317 10.2374 8.53027 10.5303L8.06055 11L8.53027 11.4697C8.82317 11.7626 8.82317 12.2374 8.53027 12.5303C8.23738 12.8232 7.76262 12.8232 7.46973 12.5303L7 12.0605L6.53027 12.5303C6.23738 12.8232 5.76262 12.8232 5.46973 12.5303C5.17683 12.2374 5.17683 11.7626 5.46973 11.4697L5.93945 11L5.46973 10.5303C5.17683 10.2374 5.17683 9.76262 5.46973 9.46973C5.76262 9.17683 6.23738 9.17683 6.53027 9.46973L7 9.93945L7.46973 9.46973ZM12.4697 9.46973C12.7626 9.17683 13.2374 9.17683 13.5303 9.46973C13.8232 9.76262 13.8232 10.2374 13.5303 10.5303L13.0605 11L13.5303 11.4697C13.8232 11.7626 13.8232 12.2374 13.5303 12.5303C13.2374 12.8232 12.7626 12.8232 12.4697 12.5303L12 12.0605L11.5303 12.5303C11.2374 12.8232 10.7626 12.8232 10.4697 12.5303C10.1768 12.2374 10.1768 11.7626 10.4697 11.4697L10.9395 11L10.4697 10.5303C10.1768 10.2374 10.1768 9.76262 10.4697 9.46973C10.7626 9.17683 11.2374 9.17683 11.5303 9.46973L12 9.93945L12.4697 9.46973ZM17.4697 9.46973C17.7626 9.17683 18.2374 9.17683 18.5303 9.46973C18.8232 9.76262 18.8232 10.2374 18.5303 10.5303L18.0605 11L18.5303 11.4697C18.8232 11.7626 18.8232 12.2374 18.5303 12.5303C18.2374 12.8232 17.7626 12.8232 17.4697 12.5303L17 12.0605L16.5303 12.5303C16.2374 12.8232 15.7626 12.8232 15.4697 12.5303C15.1768 12.2374 15.1768 11.7626 15.4697 11.4697L15.9395 11L15.4697 10.5303C15.1768 10.2374 15.1768 9.76262 15.4697 9.46973C15.7626 9.17683 16.2374 9.17683 16.5303 9.46973L17 9.93945L17.4697 9.46973ZM12.0557 1.25C13.67 1.24998 14.9573 1.25005 15.9668 1.38477C17.0089 1.52388 17.8669 1.81897 18.5459 2.49316C18.9032 2.84794 19.1603 3.25815 19.3428 3.72949C19.4922 4.11572 19.3003 4.54968 18.9141 4.69922C18.5279 4.84859 18.0939 4.65669 17.9443 4.27051C17.8306 3.97694 17.6834 3.75044 17.4893 3.55762C17.1358 3.20668 16.6463 2.98826 15.7686 2.87109C14.8698 2.75114 13.6827 2.75 12 2.75C10.3173 2.75 9.13016 2.75113 8.23145 2.87109C7.35374 2.98826 6.86418 3.20668 6.51074 3.55762C6.31661 3.75044 6.16936 3.97695 6.05566 4.27051C5.90613 4.6567 5.47215 4.84862 5.08594 4.69922C4.69973 4.54968 4.5078 4.11571 4.65723 3.72949C4.83972 3.25817 5.09683 2.84794 5.4541 2.49316C6.13311 1.81897 6.9911 1.52388 8.0332 1.38477C9.04265 1.25004 10.33 1.24998 11.9443 1.25H12.0557Z'],
    'pencil-edit-02': ['0 0 24 24', 'M12 2.25C12.4142 2.25 12.75 2.58579 12.75 3C12.75 3.41421 12.4142 3.75 12 3.75C9.85748 3.75 8.32593 3.75173 7.16211 3.9082C6.01994 4.06178 5.34505 4.35222 4.84863 4.84863C4.35222 5.34505 4.06178 6.01994 3.9082 7.16211C3.75173 8.32593 3.75 9.85748 3.75 12C3.75 14.1425 3.75173 15.6741 3.9082 16.8379C4.06178 17.9801 4.35222 18.655 4.84863 19.1514C5.34505 19.6478 6.01994 19.9382 7.16211 20.0918C8.32593 20.2483 9.85748 20.25 12 20.25C14.1425 20.25 15.6741 20.2483 16.8379 20.0918C17.9801 19.9382 18.655 19.6478 19.1514 19.1514C19.6478 18.655 19.9382 17.9801 20.0918 16.8379C20.2483 15.6741 20.25 14.1425 20.25 12C20.25 11.5858 20.5858 11.25 21 11.25C21.4142 11.25 21.75 11.5858 21.75 12V12.0566C21.75 14.1297 21.7496 15.7627 21.5781 17.0381C21.4022 18.3464 21.0334 19.3904 20.2119 20.2119C19.3904 21.0334 18.3464 21.4022 17.0381 21.5781C15.7627 21.7496 14.1297 21.75 12.0566 21.75H11.9434C9.87032 21.75 8.23726 21.7496 6.96191 21.5781C5.65356 21.4022 4.60957 21.0334 3.78809 20.2119C2.9666 19.3904 2.59783 18.3464 2.42188 17.0381C2.25041 15.7627 2.24999 14.1297 2.25 12.0566V11.9434C2.24999 9.87032 2.25041 8.23726 2.42188 6.96191C2.59783 5.65356 2.9666 4.60957 3.78809 3.78809C4.60957 2.9666 5.65356 2.59783 6.96191 2.42188C8.23726 2.25041 9.87032 2.24999 11.9434 2.25H12ZM17.0859 3.05078C18.153 1.98372 19.8831 1.98372 20.9502 3.05078C22.0166 4.11774 22.0166 5.84712 20.9502 6.91406L14.2334 13.6309C13.2652 14.5993 12.6729 15.1915 11.9443 15.5986C11.5379 15.8256 10.9216 16.0237 10.291 16.1992C9.64208 16.3798 8.89538 16.5578 8.18262 16.7275L8.17383 16.7295C7.92046 16.7898 7.65389 16.7144 7.46973 16.5303C7.28557 16.3461 7.21018 16.0795 7.27051 15.8262L7.27246 15.8174C7.44217 15.1046 7.62019 14.3579 7.80078 13.709C7.97627 13.0784 8.17437 12.4621 8.40137 12.0557C8.8085 11.3271 9.40069 10.7348 10.3691 9.7666C10.3957 9.74007 10.4231 9.71265 10.4502 9.68555L17.0859 3.05078ZM11.5107 10.7471C10.4368 11.8211 10.0044 12.262 9.71094 12.7871C9.58218 13.0176 9.4241 13.4717 9.24609 14.1113C9.17001 14.3847 9.09352 14.6779 9.01758 14.9824C9.32206 14.9065 9.61528 14.83 9.88867 14.7539C10.5283 14.5759 10.9824 14.4178 11.2129 14.2891C11.7381 13.9956 12.1798 13.5634 13.2539 12.4893L17.957 7.78613L16.2139 6.04297L11.5107 10.7471ZM19.8887 4.11133C19.4074 3.63006 18.6278 3.63005 18.1465 4.11133L17.2744 4.98242L19.0176 6.72559L19.8887 5.85352C20.37 5.37224 20.3699 4.59261 19.8887 4.11133Z'],
    /* the DL's checkmark-badge-02 is the solid badge (alias verified); _Chat General draws Style=Stroke (80710:10992) */
    'checkmark-badge-02-stroke': ['0 0 24 24', 'M12 1.25C12.973 1.25 13.62 1.89634 14.792 3.06934C15.3149 3.59223 15.7643 3.78613 16.4482 3.78613C16.5682 3.78613 16.6952 3.78232 16.8281 3.77832C17.647 3.75432 18.7666 3.72219 19.5186 4.4668C20.2765 5.21974 20.2447 6.34787 20.2207 7.17285C20.2167 7.30474 20.2129 7.43284 20.2129 7.55176C20.2129 8.33269 20.3338 8.61111 20.9297 9.20801C22.1027 10.381 22.749 11.027 22.749 12C22.749 12.973 22.1027 13.62 20.9297 14.792C20.3328 15.3889 20.2129 15.6673 20.2129 16.4482C20.2129 16.5672 20.2167 16.6952 20.2207 16.8271C20.2447 17.6511 20.2765 18.7803 19.5186 19.5322C18.7666 20.2769 17.646 20.2447 16.8271 20.2207C16.6952 20.2167 16.5672 20.2129 16.4482 20.2129C15.6672 20.2129 15.3977 20.325 14.8447 20.877C14.7518 20.9699 14.648 21.0822 14.5381 21.2002C13.9301 21.8542 13.098 22.749 12 22.749C10.902 22.749 10.0699 21.8542 9.46191 21.2002C9.35197 21.0813 9.24824 20.9699 9.15527 20.876C8.60327 20.324 8.33276 20.2129 7.55176 20.2129C7.43283 20.2129 7.30476 20.2167 7.17285 20.2207C6.35398 20.2447 5.2334 20.2769 4.48145 19.5322C3.7225 18.7793 3.75432 17.6502 3.77832 16.8262C3.78232 16.6942 3.78613 16.5662 3.78613 16.4473C3.78613 15.6663 3.66519 15.3879 3.06934 14.791C1.89634 13.618 1.25 12.972 1.25 11.999C1.25 11.026 1.89634 10.379 3.06934 9.20703C3.59221 8.6841 3.78613 8.23471 3.78613 7.55078C3.78613 7.43084 3.78232 7.30383 3.77832 7.1709C3.75432 6.35303 3.72216 5.23242 4.4668 4.48047C5.21975 3.72251 6.34786 3.75432 7.17285 3.77832C7.30476 3.78232 7.43183 3.78613 7.55176 3.78613C8.23569 3.78613 8.68507 3.59223 9.20801 3.06934C10.381 1.89634 11.027 1.25 12 1.25ZM11.999 2.74707C11.646 2.74707 11.1266 3.26598 10.2666 4.12598C9.46665 4.92586 8.6287 5.2832 7.55078 5.2832C7.41784 5.2832 7.27583 5.27939 7.12891 5.27539C6.54795 5.25839 5.82627 5.23825 5.53125 5.53418C5.23825 5.82918 5.25937 6.548 5.27637 7.125C5.28036 7.27292 5.28418 7.41489 5.28418 7.54883C5.28418 8.62775 4.92683 9.4657 4.12695 10.2646C3.26695 11.1246 2.74805 11.6441 2.74805 11.9971C2.74805 12.3501 3.26695 12.8685 4.12695 13.7295C4.98678 14.5904 5.28418 15.2654 5.28418 16.4453C5.28417 16.5782 5.28036 16.7203 5.27637 16.8672C5.25937 17.4481 5.23921 18.1699 5.53516 18.4648C5.83015 18.7568 6.54894 18.7357 7.12793 18.7197C7.27486 18.7157 7.41686 18.7119 7.5498 18.7119L7.55176 18.7129C8.73176 18.7129 9.37884 18.9814 10.2148 19.8154C10.3277 19.9283 10.4407 20.0499 10.5605 20.1777C10.9805 20.6297 11.556 21.248 12 21.248C12.444 21.248 13.0195 20.6287 13.4395 20.1777C13.5593 20.0489 13.6723 19.9273 13.7842 19.8154C14.6202 18.9804 15.2673 18.7119 16.4473 18.7119C16.5802 18.7119 16.7222 18.7157 16.8691 18.7197C17.4471 18.7367 18.1669 18.7578 18.4619 18.4648C18.7578 18.1698 18.7377 17.4481 18.7207 16.8682C18.7167 16.7213 18.7129 16.5792 18.7129 16.4463C18.7129 15.2654 18.9943 14.6054 19.8701 13.7305C20.7461 12.8555 21.249 12.351 21.249 11.998C21.249 11.645 20.7301 11.1266 19.8701 10.2656C19.0102 9.4047 18.7129 8.72974 18.7129 7.5498C18.7129 7.41686 18.7167 7.27486 18.7207 7.12793C18.7377 6.54699 18.7578 5.8253 18.4619 5.53027C18.1669 5.23729 17.4481 5.25839 16.8711 5.27539C16.7232 5.27939 16.5812 5.2832 16.4473 5.2832C15.3684 5.2832 14.5304 4.92584 13.7314 4.12598C12.8714 3.26598 12.352 2.74707 11.999 2.74707ZM14.4258 9.01562C14.6918 8.6987 15.1664 8.65785 15.4834 8.92383C15.8003 9.19084 15.8412 9.66448 15.5752 9.98145L11.375 14.9814C11.2451 15.1362 11.0572 15.232 10.8545 15.2471C10.8365 15.2481 10.8178 15.249 10.7998 15.249C10.6159 15.249 10.4377 15.1816 10.3008 15.0576L8.50098 13.4512C8.19198 13.1752 8.16541 12.7006 8.44141 12.3916C8.71744 12.083 9.19112 12.0562 9.5 12.332L10.7227 13.4238L14.4258 9.01562Z'],
    'identity-card': ['0 0 24 24', 'M20 2.75C21.5188 2.75 22.75 3.98122 22.75 5.5V18.5C22.75 20.0188 21.5188 21.25 20 21.25H4C2.48122 21.25 1.25 20.0188 1.25 18.5V5.5C1.25 3.98122 2.48122 2.75 4 2.75H20ZM4 4.25C3.30964 4.25 2.75 4.80964 2.75 5.5V18.5C2.75 19.1904 3.30964 19.75 4 19.75H20C20.6904 19.75 21.25 19.1904 21.25 18.5V5.5C21.25 4.80964 20.6904 4.25 20 4.25H4ZM4.30371 15.7207C5.57396 12.5551 10.3235 12.2994 11.6963 15.7207C11.8505 16.1051 11.6637 16.542 11.2793 16.6963C10.8949 16.8504 10.4579 16.6636 10.3037 16.2793C9.46878 14.1989 6.49742 14.2828 5.69629 16.2793C5.54204 16.6637 5.10512 16.8505 4.7207 16.6963C4.33639 16.542 4.14958 16.1051 4.30371 15.7207ZM16.5 14.75C16.9142 14.75 17.25 15.0858 17.25 15.5C17.25 15.9142 16.9142 16.25 16.5 16.25H14C13.5858 16.25 13.25 15.9142 13.25 15.5C13.25 15.0858 13.5858 14.75 14 14.75H16.5ZM19 11.25C19.4142 11.25 19.75 11.5858 19.75 12C19.75 12.4142 19.4142 12.75 19 12.75H14C13.5858 12.75 13.25 12.4142 13.25 12C13.25 11.5858 13.5858 11.25 14 11.25H19ZM8 7.25C9.38071 7.25 10.5 8.36929 10.5 9.75C10.5 11.1307 9.38071 12.25 8 12.25C6.61938 12.2499 5.5 11.1306 5.5 9.75C5.5 8.36935 6.61938 7.25011 8 7.25ZM8 8.75C7.44781 8.75011 7 9.19778 7 9.75C7 10.3022 7.44781 10.7499 8 10.75C8.55228 10.75 9 10.3023 9 9.75C9 9.19772 8.55228 8.75 8 8.75ZM19 7.75C19.4142 7.75 19.75 8.08579 19.75 8.5C19.75 8.91421 19.4142 9.25 19 9.25H14C13.5858 9.25 13.25 8.91421 13.25 8.5C13.25 8.08579 13.5858 7.75 14 7.75H19Z']
  });

  /* Figma set and variant per status: [variant node, Figma variant name]. */
  var FLOW_SETS = {
    ChatGeneral: { set: '80773:8432', name: '_Chat General', v: { 'default': ['80773:8433', 'Default'], updated: ['80773:8440', 'Updated'], directional: ['80773:8447', 'Directional'], support: ['80773:8453', 'Support'], 'no-account': ['80773:8460', 'create account'] } },
    ChatEmail: { set: '80773:8020', name: '_Chat Email', v: { 'default': ['80773:8021', 'Default'], error: ['80773:8027', 'Error'], filled: ['80773:8033', 'Filled'], forgot: ['80773:8039', 'User - forget email'], submitted: ['80773:8044', 'Submitted'], closure: ['80773:8051', 'Conv. closure'], duplicate: ['80773:8053', 'duplicate email'] } },
    ChatPassword: { set: '80773:8059', name: '_Chat Password', v: { 'default': ['80773:8060', 'Default'], filled: ['80773:8065', 'Filled'], error: ['80773:8070', 'Error'], submitted: ['80773:8075', 'Submitted'], closure: ['80773:8080', 'Conv. closure'] } },
    ChatMobile: { set: '80773:8082', name: '_Chat Mobile Number', v: { 'default': ['80773:8083', 'Default'], error: ['80773:8088', 'Error'], answered: ['80773:8093', 'User'] } },
    ChatDob: { set: '80773:8098', name: '_Chat DOB', v: { 'default': ['80773:8099', 'Default'], error: ['80773:8104', 'Error'], filled: ['80773:8109', 'Filled'], answered: ['80773:8114', 'User'], closure: ['80773:8119', 'Conv. closure'] } },
    ChatGender: { set: '80773:8248', name: '_Chat Gender', v: { 'default': ['80773:8249', 'Default'], filled: ['80773:8255', 'Filled'], answered: ['80773:8261', 'Submitted'], closure: ['80773:8268', 'Conv. closure'] } },
    ChatName: { set: '80773:8270', name: '_Chat Name', v: { 'default': ['80773:8271', 'Default'], error: ['80773:8276', 'Error'], filled: ['80773:8281', 'Filled'], answered: ['80773:8286', 'Submitted'], closure: ['80773:8293', 'Conv. closure'] } },
    ChatGccId: { set: '80773:8295', name: '_Chat GCC ID', v: { 'default': ['80773:8296', 'Default'], error: ['80773:8301', 'Filled'], filled: ['80773:8306', 'Error'], answered: ['80773:8311', 'Submitted'], closure: ['80773:8318', 'Conv. closure'] } },
    ChatPassportNumber: { set: '80773:8320', name: '_Chat Passport Number', v: { 'default': ['80773:8321', 'Default'], error: ['80773:8326', 'Error'], filled: ['80773:8331', 'Filled'], answered: ['80773:8336', 'Submitted'], closure: ['80773:8343', 'Conv. closure'] } },
    ChatVisaBorder: { set: '80773:8345', name: '_Chat Visa-Border', v: { 'default': ['80773:8346', 'Default'], error: ['80773:8353', 'Error'], filled: ['80773:8360', 'Filled'], answered: ['80773:8367', 'Submitted'], closure: ['80773:8374', 'Conv. closure'] } },
    ChatTravelDocument: { set: '80773:7896', name: '_Chat Visa-Border (two steps)', v: { document: ['80773:7897', '1-Passport Empty'], 'document-chosen': ['80773:7905', '1-Passport Error'], 'document-filled': ['80773:7913', '1-Passport Filled'], number: ['80773:7921', '2-Border Number Empty'], 'number-error': ['80773:7928', '2-Border Number Error'], 'number-filled': ['80773:7935', '2-Border Number Filled'], failed: ['80773:7942', 'Faild'], answered: ['80773:7949', 'Submitted'], verified: ['80773:7956', 'Merged acocunt'], 'no-account': ['80773:7961', 'No account'] } },
    ChatBankDetails: { set: '80773:8376', name: '_Chat Bank Details', v: { 'default': ['80773:8377', 'Default'], error: ['80773:8383', 'Error'], filled: ['80773:8389', 'Filled'], answered: ['80773:8396', 'Submitted'], closure: ['80773:8403', 'Conv. closure'] } },
    ChatEmailOtp: { set: '80773:8179', name: '_Chat Email OTP', v: { 'default': ['80773:8180', 'Default'], error: ['80773:8187', 'Error'], failed: ['80773:8194', 'Filled'], submitted: ['80773:8201', 'Submitted'], closure: ['80773:8208', 'Conv. closure'] } },
    ChatPhoneOtp: { set: '80773:8210', name: '_Chat Phone OTP', v: { 'default': ['80773:8211', 'Default'], error: ['80773:8218', 'Error'], filled: ['80773:8225', 'Filled'], failed: ['80773:8232', 'Failed'], submitted: ['80773:8239', 'Submitted'], closure: ['80773:8246', 'Conv. closure'] } },
    ChatNationality: { set: '80773:8121', name: '_Chat Nationality', v: { 'default': ['80773:8122', 'Default'], filled: ['80773:8130', 'Single'], answered: ['80773:8166', 'Submitted'] } },
    ChatIdentity: { set: '80773:8405', name: '_Chat Identity', v: { 'default': ['80773:8406', 'Default'], submitted: ['80773:8414', 'Submitted'], error: ['80773:8419', 'Error'], 'no-account': ['80773:8424', 'Conv. closure'], support: ['80773:8430', 'Faild'] } },
    ChatDocumentOcr: { set: '80773:8466', name: '_Chat Document OCR', v: { 'default': ['80773:8467', 'Default'], error: ['80773:8473', 'Error'], filled: ['80773:8480', 'Filled'], answered: ['80773:8488', 'Submitted'], failed: ['80773:8492', 'Failed'], closure: ['80773:8498', 'Conv. closure'] } },
    ChatPersonalPhoto: { set: '80773:8509', name: '_Chat Personal Photo', v: { 'default': ['80773:8510', 'Default'], submitted: ['80773:8518', 'Submitted'], error: ['80773:8523', 'Error'], 'no-account': ['80773:8528', 'Conv. closure'], support: ['80773:8534', 'Faild'] } },
    ChatNafath: { set: '80773:17498', name: '_Chat Nafath', v: { 'default': ['80773:17499', 'Default'], citizen: ['80773:20638', 'Citizen'], visitor: ['80773:17509', 'Visitor'], id: ['80773:17511', 'Nafath1'], 'id-error': ['80773:17516', 'Filled'], code: ['80773:17521', 'Nafath2'], 'code-failed': ['80773:17530', 'Nafath faild'], verified: ['80773:17539', 'Submitted Nafath'], 'verified-edit': ['80773:17544', 'Submitted email'], closure: ['80773:17549', 'Conv. closure'] } }
  };
  /* Spelling fixed in code (Figma text → code). Fix in Figma; then drop the entry. */
  var FLOW_COPY_FIXES = [
    ['تعديل البريد الإلكترونى', 'تعديل البريد الإلكتروني', '_Chat General › Directional (every Conv. closure)'],
    ['لايوجد', 'لا يوجد', '_Chat General › create account'],
    ['اثناء / الإتصال', 'أثناء / الاتصال', '_Chat General › Support'],
    ['ادخل اسمك الكامل · ادخل رقم الهوية الوطنية', 'أدخل اسمك الكامل · أدخل رقم الهوية الوطنية', '_Chat Name, _Chat GCC ID'],
    ['يرجى الإلتزام', 'يرجى الالتزام', '_Chat Password › Error'],
    ['ماهى جنسيتك الحالية؟ · إختيار الجنسية', 'ما هي جنسيتك الحالية؟ · اختيار الجنسية', '_Chat Nationality'],
    ['هل انت مواطن سعودي، / سعودى,', 'هل أنت مواطن سعودي،', '_Chat Nafath'],
    ['لتوثيق بياناتك من عبر نفاذ', 'لتوثيق بياناتك عبر نفاذ', '_Chat Nafath › Nafath1, Filled'],
    ['ابدء المسح الحيّ · بإستخدام', 'ابدأ المسح الحيّ · باستخدام', '_Chat Identity (as Liveness since 2.8)'],
    ['ارفق صورة شخصية · ارفاق صورة شخصية · بجودة عالية, واضحة', 'أرفق صورة شخصية · إرفاق صورة شخصية · بجودة عالية، واضحة', '_Chat Personal Photo'],
    ['إلتقاط صورة', 'التقاط صورة', '_Chat Document OCR (as PassportAttach)']
  ];
  var FLOW_ERR = 'هنا الرسالة باللغة العربية';   // Figma's stand-in for the backend message: pass `error`
  var CONFIRM = 'التأكيد والمتابعة';
  function fmt(s) { var a = [].slice.call(arguments, 1), i = 0; return String(s).replace(/%s/g, function () { var v = a[i++]; return v == null || v === '' ? '%s' : String(v); }); }
  function vnode(k, st) { var f = FLOW_SETS[k], v = f && f.v[st]; return v ? v[0] : f ? f.set : undefined; }
  function TIcon(name) { return FIG_ICONS[name] ? FigIcon(name, 16) : Ic(name, 'sm'); }

  /* _Chat Container (Status=Chat, Type=Nusuk/BG) as the _Chat sets draw it: Body 20 / 18 / 20 / 18, gap 20;
     Question block (type row, title, description) 8 apart; the description can carry the 42 back button (Figma "Description" row, gap 10). */
  function FQ(p) {
    var err = p.tone === 'error';
    return h(Message, { bot: p.bot, from: 'nusuk', figma: p.figma, time: p.time, padEnd: 'md' },
      h('div', { className: 'nkc-qb' },
        h('div', { className: 'nkc-type' }, p.flag ? h(Flag, { code: p.flag }) : TIcon(p.icon), h('span', null, p.type)),
        p.title ? h('div', { className: 'nkc-title' + (err ? ' nkc-title-err' : ''), role: err ? 'alert' : undefined }, p.title) : null,
        p.desc == null || p.desc === false ? null : p.onDescBack ?
          h('div', { className: 'nkc-descrow' }, h('div', { className: 'nkc-desc', dir: p.descDir }, p.desc), h(N.Button, { kind: 'secondary', size: 'xs', icon: 'only', iconName: 'arrow-left-02', ariaLabel: p.backLabel || tl('رجوع', 'Back'), onClick: p.onDescBack })) :
          h('div', { className: 'nkc-desc' + (p.pre ? ' pre' : ''), dir: p.descDir }, p.desc),
        p.extra || null),
      p.children ? h('div', { className: 'nkc-slot' + (p.slot ? ' ' + p.slot : '') }, p.children) : null,
      p.cta || null);
  }
  /* CTA Kind=Primary, Size=SM with the icon after the label (tick-02 for confirm). Forward arrows (arrow-right-02) mirror in Arabic, as in Chips. */
  function Go(p) { return h('div', { className: 'nkc-cta' }, h(N.Button, { kind: p.kind || 'primary', size: p.size || 'sm', icon: p.icon === false ? 'none' : 'right', iconName: p.icon || 'tick-02', flipIcon: (p.icon === 'arrow-right-02' && LANG.v !== 'en') || (p.icon === 'arrow-left-02' && LANG.v === 'en'), mark: p.mark, state: p.state, onClick: p.onClick }, p.label || tl(CONFIRM, 'Confirm and continue'))); }
  /* CTA Kind=Ghost, Size=XS with edit-02 after the label (the DL icon set has no edit-02: the chat's edit glyph, as in “تعديل الإجابة”). */
  function EditLink(p) { return h(N.Button, { kind: 'ghost', size: 'xs', className: 'nkc-btn-fig', onClick: p.onClick }, h(F, null, h('span', null, p.label), Svg('edit', 'nkc-svg nkc-ghost-ic'))); }
  /* The user's answer: _Chat Container Status=Chat, Type=User/BG with the question as the header row and “تعديل الإجابة”. */
  function Answered(p) { return h(Message, { from: 'user', question: p.question, figma: p.figma, time: p.time, padEnd: 'md' }, p.text ? h('p', { className: 'nkc-answer', style: { margin: 0 } }, p.text) : null, p.children || null, h(EditAnswer, { onEdit: p.onEdit })); }
  function closureOf(p, k) { return h(ChatGeneral, Object.assign({}, p, { status: 'directional', figma: k ? vnode(k, 'closure') : undefined })); }
  /* One answer with its error: status 'error' opens with `error` (the backend message); a tap with a missing or invalid answer shows the check's message. */
  function useFlowAnswer(p, initial) {
    var a = React.useState(p.value != null ? String(p.value) : (initial || '')), v = a[0], setV = a[1];
    var bad = p.status === 'error' || !!p.invalid, start = bad ? (p.error || FLOW_ERR) : null;
    var e = React.useState(start), err = e[0], setErr = e[1];
    React.useEffect(function () { setErr(bad ? (p.error || FLOW_ERR) : null); }, [p.status, p.error, p.invalid]);
    return { v: v, set: function (x) { setV(x); setErr(null); }, err: err, fail: function (m) { setErr(m || p.error || FLOW_ERR); } };
  }

  /* _Chat General (80773:8432): the conversation's opening and closing lines. status: default · updated · directional · support · no-account */
  function ChatGeneral(p) {
    var st = p.status || 'default', fig = p.figma || vnode('ChatGeneral', st), type = p.type || 'تحديث البيانات';
    if (st === 'updated' || st === 'directional') return h(FQ, { figma: fig, bot: p.bot, time: p.time, type: type, icon: 'checkmark-badge-02-stroke', title: fmt('شكراً %s تم تحديث بياناتك بنجاح.', p.name), desc: p.detail === false ? null : fmt('%s', p.detail),
      cta: st === 'updated' ? h(Go, { label: fmt('المتابعة إلى %s', p.service), onClick: p.onContinue }) :
        h('div', { className: 'nkc-answers' }, h(EditLink, { label: p.editLabel || 'تعديل البريد الإلكتروني', onClick: p.onEdit }), h(N.Button, { kind: 'primary', size: 'sm', icon: 'right', iconName: 'tick-02', onClick: p.onContinue }, p.continueLabel || 'المتابعة دون تعديل')) });
    if (st === 'support') return h(FQ, { figma: fig, bot: p.bot, time: p.time, type: type, icon: 'alert-02', title: fmt('نعتذر %s لم نتمكن من تحديث البيانات.', p.name), pre: true,
      desc: 'لم نتمكن من خدمتك لوجود مشكلة أثناء محاولة تحديث: \n' + (p.fields && p.fields.length ? p.fields.join('، ') : '%s, %s, %s') + ' \nيمكنك مراجعة مركز الدعم والمساعدة أو التواصل مع مركز الاتصال لحل المشكلة.',
      cta: h(Go, { label: 'مركز الدعم والمساعدة', icon: 'arrow-right-02', onClick: p.onSupport }) });
    if (st === 'no-account') return h(FQ, { figma: fig, bot: p.bot, time: p.time, type: type, icon: 'alert-02', title: 'نعتذر، لا يوجد لديك حساب في نُسك', desc: 'ابدأ رحلتك مع نُسك',
      cta: h('div', { className: 'nkc-answers' }, h(EditLink, { label: 'تعديل رقم الهوية', onClick: p.onEditId }), h(N.Button, { kind: 'primary', size: 'sm', icon: 'right', iconName: 'arrow-left-02', onClick: p.onCreate }, 'إنشاء حساب جديد')) });
    return h(FQ, { figma: fig, bot: p.bot, time: p.time, type: type, icon: 'pencil-edit-02', title: fmt('مرحبا %s لإتمام %s تحتاج لتحديث بعض البيانات.', p.name, p.service) });
  }

  /* One-field question (Name, GCC ID, Passport number, Nafath ID): Input (Type=Input or Action), then Primary SM. */
  function OneField(p) {
    var a = useFlowAnswer(p);
    function go() { var m = !a.v.trim() ? (p.emptyError || p.error || FLOW_ERR) : p.check ? p.check(a.v) : null; if (m) a.fail(m); else if (p.onConfirm) p.onConfirm(a.v); }
    return h(FQ, { figma: p.figma, bot: p.bot, time: p.time, type: p.type || BASIC.type, icon: p.icon || BASIC.typeIcon, flag: p.flag, title: p.title, desc: p.desc, tone: p.tone, onDescBack: p.onDescBack, cta: h(Go, { onClick: go }) },
      h(Fld, { figma: p.fieldFigma, label: p.label, type: p.inputType, inputMode: p.inputMode, autoComplete: p.autoComplete, dir: p.ltr && a.v ? 'ltr' : undefined, value: a.v, onChange: function (x) { a.set(p.clean ? p.clean(x) : x); }, state: a.err ? 'error' : undefined, hint: a.err, trail: p.trail }),
      p.below || null);
  }
  function camera(p) { return h(N.Button, { kind: 'secondary', size: 'sm', icon: 'only', iconName: 'camera-02', ariaLabel: tl('امسح بالكاميرا', 'Scan with the camera'), onClick: function (e) { e.preventDefault(); if (p.onScan) p.onScan(); } }); }

  /* _Chat Name (80773:8270) · status: default · error · filled · answered · closure */
  function ChatName(p) {
    var st = p.status || 'default', title = 'أدخل اسمك الكامل';
    if (st === 'answered') return h(Answered, { figma: vnode('ChatName', st), question: title, text: p.value, onEdit: p.onEdit });
    if (st === 'closure') return closureOf(p, 'ChatName');
    return h(OneField, Object.assign({}, p, { figma: vnode('ChatName', st), title: title, label: 'الاسم الكامل', autoComplete: 'name' }));
  }
  /* _Chat GCC ID (80773:8295) · Figma names Filled and Error the other way round · status: default · error · filled · answered · closure */
  function ChatGccId(p) {
    var st = p.status || 'default', title = 'أدخل رقم الهوية الوطنية';
    if (st === 'answered') return h(Answered, { figma: vnode('ChatGccId', st), question: title, text: p.value ? '⁦' + p.value + '⁩' : null, onEdit: p.onEdit });
    if (st === 'closure') return closureOf(p, 'ChatGccId');
    return h(OneField, Object.assign({}, p, { figma: vnode('ChatGccId', st), title: title, label: 'رقم الهوية الوطنية', inputMode: 'numeric', ltr: true, clean: function (x) { return toLatin(x).replace(/\D/g, '').slice(0, 15); } }));
  }
  /* _Chat Passport Number (80773:8320): Input Type=Action with the camera (CTA Secondary SM icon-only) · status: default · error · filled · answered · closure */
  function ChatPassportNumber(p) {
    var st = p.status || 'default', title = 'زودنا برقم جواز السفر';
    if (st === 'answered') return h(Answered, { figma: vnode('ChatPassportNumber', st), question: title, text: p.value ? '⁦' + p.value + '⁩' : null, onEdit: p.onEdit });
    if (st === 'closure') return closureOf(p, 'ChatPassportNumber');
    return h(OneField, Object.assign({}, p, { figma: vnode('ChatPassportNumber', st), title: title, label: 'رقم جواز السفر', ltr: true, trail: camera(p),
      clean: function (x) { return toLatin(x).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 9); }, check: function (v) { return /^[A-Z0-9]{6,9}$/.test(v) ? null : (p.error || 'رقم الجواز من 6 إلى 9 أحرف وأرقام إنجليزية.'); } }));
  }

  /* _Chat Email (80773:8020) · status: default · error · filled · forgot · submitted · closure · duplicate */
  function ChatEmail(p) {
    var st = p.status || 'default', title = 'يرجى تزويدنا بالبريد الإلكتروني', forgot = 'لا أتذكر البريد الإلكتروني المسجل لدى نسك';
    if (st === 'closure') return closureOf(p, 'ChatEmail');
    if (st === 'duplicate') return h(ChatGeneral, Object.assign({}, p, { status: 'no-account', figma: vnode('ChatEmail', st) }));
    if (st === 'forgot') return h(Answered, { figma: vnode('ChatEmail', st), question: title, text: forgot, onEdit: p.onEdit });
    if (st === 'submitted') return h(FQ, { figma: vnode('ChatEmail', st), bot: p.bot, time: p.time, type: 'البريد الإلكتروني', icon: 'mail-01', title: fmt('تم تأكيد البريد الإلكتروني %s بنجاح.', p.value ? '⁦' + p.value + '⁩' : null), cta: h(EditAnswer, { onEdit: p.onEdit }) });
    return h(OneField, Object.assign({}, p, { figma: vnode('ChatEmail', st), type: 'البريد الإلكتروني', icon: 'mail-01', title: title, desc: 'سيتم إرسال رمز تحقق إلى بريدك', label: 'البريد الإلكتروني', inputType: 'email', inputMode: 'email', autoComplete: 'email', ltr: true,
      check: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? null : (p.error || FLOW_ERR); },
      below: h('div', { className: 'nkc-link' }, h(N.Button, { kind: 'ghost', size: 'xs', onClick: p.onForgot }, forgot)) }));
  }

  /* _Chat Password (80773:8059) · status: default · filled · error · submitted · closure. Error adds «يرجى الالتزام بالمعايير التالية:» above the criteria. */
  function PwFlow(p) {
    var a = useAnswer(p), e = React.useState(p.status === 'error'), err = e[0], setErr = e[1];
    React.useEffect(function () { setErr(p.status === 'error'); }, [p.status]);
    var ok = PW_RULES.map(function (r) { return r[1](a.v); }), all = ok.every(Boolean);
    var ans = { v: a.v, set: function (x) { a.set(x); setErr(false); }, err: err };
    return h(FQ, { figma: p.figma, bot: p.bot, time: p.time, type: 'تغيير كلمة المرور', icon: 'security-password', title: 'يمكنك إدخال كلمة المرور الجديدة هنا لتستعملها لاحقًا',
      cta: h(Go, { onClick: function () { if (all) { if (p.onConfirm) p.onConfirm(a.v); } else setErr(true); } }) },
      h(PwBox, { a: ans, ok: ok, errHead: 'يرجى الالتزام بالمعايير التالية:' }));
  }
  function ChatPassword(p) {
    var st = p.status || 'default';
    if (st === 'closure') return closureOf(p, 'ChatPassword');
    if (st === 'submitted') return h(FQ, { figma: vnode('ChatPassword', st), bot: p.bot, time: p.time, type: 'تغيير كلمة المرور', icon: 'security-password', title: 'تم تأكيد كلمة المرور بنجاح.' });
    return h(PwFlow, Object.assign({}, p, { figma: vnode('ChatPassword', st) }));
  }

  /* _Chat Mobile Number (80773:8082): Input Type=Mobile (country code 115 + number) · status: default · error · answered */
  function MobileFlow(p) {
    var a = useFlowAnswer(p), c = React.useState(0), ci = c[0], setCi = c[1];
    var digits = toLatin(a.v).replace(/\D/g, ''), valid = ci === 0 ? /^05\d{8}$/.test(digits) : digits.length >= 7;
    return h(FQ, { figma: p.figma, bot: p.bot, time: p.time, type: 'رقم الجوال', icon: 'smart-phone-01', title: 'يرجى تزويدنا برقم الجوال', desc: 'سيتم إرسال رمز تحقق عبر رسالة نصية',
      cta: h(Go, { onClick: function () { if (valid) { if (p.onConfirm) p.onConfirm('⁦' + DIAL[ci][1] + ' ' + digits + '⁩'); } else a.fail(p.error || 'أدخل رقم جوال سعودي يبدأ بـ 05 ويتكوّن من 10 أرقام.'); } }) },
      h('div', { className: 'nkc-mobile', 'data-figma': '80607:17346' }, h(DialPicker, { ci: ci, onPick: setCi }),
        h(Fld, { label: 'رقم الجوال', placeholder: 'مثل ⁦05xxxxxxx⁩', type: 'tel', inputMode: 'numeric', autoComplete: 'tel-national', dir: a.v ? 'ltr' : undefined, value: a.v, onChange: function (x) { a.set(toLatin(x).replace(/[^\d ]/g, '').slice(0, 12)); }, state: a.err ? 'error' : undefined, hint: a.err })));
  }
  function ChatMobile(p) {
    var st = p.status || 'default';
    if (st === 'answered') return h(Answered, { figma: vnode('ChatMobile', st), question: 'يرجى تزويدنا برقم الجوال', text: p.value ? '⁦' + p.value + '⁩' : null, onEdit: p.onEdit });
    return h(MobileFlow, Object.assign({}, p, { figma: vnode('ChatMobile', st) }));
  }

  /* _Chat DOB (80773:8098): Input Type=Select with calendar-04; the date comes from the platform picker · status: default · error · filled · answered · closure */
  function dobText(iso, l) { try { return new Intl.DateTimeFormat((l || 'ar') + '-u-nu-latn-ca-gregory', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso + 'T12:00:00')); } catch (e) { return iso; } }
  function DobFlow(p) {
    var a = useFlowAnswer(p), ref = React.useRef(null);
    function open() { var el = ref.current; if (!el) return; try { el.showPicker(); } catch (e) { el.focus(); el.click(); } }
    return h(FQ, { figma: p.figma, bot: p.bot, time: p.time, type: BASIC.type, icon: BASIC.typeIcon, title: 'زودنا بتاريخ ميلادك',
      cta: h(Go, { onClick: function () { if (a.v) { if (p.onConfirm) p.onConfirm(a.v, dobText(a.v, LANG.v)); } else a.fail(p.error || FLOW_ERR); } }) },
      h('div', { className: 'nkc-dob', onClick: open, onKeyDown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } } },
        h(Fld, { label: 'حدد تاريخ ميلادك', floating: true, readOnly: true, value: a.v ? dobText(a.v, LANG.v) : '', state: a.err ? 'error' : undefined, hint: a.err,
          trail: h('span', { className: 'nkc-dob-ic', 'aria-hidden': true }, Ic('calendar-04', 'md')) }),
        h('input', { ref: ref, type: 'date', className: 'nkc-dob-native', tabIndex: -1, 'aria-hidden': true, max: new Date().toISOString().slice(0, 10), value: a.v, onChange: function (e) { a.set(e.target.value); } })));
  }
  function ChatDob(p) {
    var st = p.status || 'default';
    if (st === 'answered') return h(Answered, { figma: vnode('ChatDob', st), question: 'زودنا بتاريخ ميلادك', text: p.value ? dobText(p.value, LANG.v) : null, onEdit: p.onEdit });
    if (st === 'closure') return closureOf(p, 'ChatDob');
    return h(DobFlow, Object.assign({}, p, { figma: vnode('ChatDob', st) }));
  }

  /* _Chat Gender (80773:8248): two Select Cards (haji, hijab) · status: default · filled · answered · closure */
  function GenderFlow(p) {
    var s = React.useState(p.value || null), v = s[0], set = s[1], e = React.useState(false), err = e[0], setErr = e[1];
    return h(FQ, { figma: p.figma, bot: p.bot, time: p.time, type: BASIC.type, icon: BASIC.typeIcon, title: 'يُرجى تحديد الجنس',
      cta: h(Go, { onClick: function () { if (v) { if (p.onConfirm) p.onConfirm(v); } else setErr(true); } }) },
      h('div', { className: 'nkc-cards2', role: 'radiogroup', 'aria-label': 'الجنس' },
        h(SelCard, { icon: 'haji', title: 'ذكر', selected: v === 'ذكر', onClick: function () { set('ذكر'); setErr(false); } }),
        h(SelCard, { icon: 'hijab', title: 'أنثى', selected: v === 'أنثى', onClick: function () { set('أنثى'); setErr(false); } })),
      err ? h(N.Hint, { type: 'error' }, p.error || FLOW_ERR) : null);
  }
  function ChatGender(p) {
    var st = p.status || 'default';
    if (st === 'answered') return h(Answered, { figma: vnode('ChatGender', st), question: 'يُرجى تحديد الجنس', text: p.value, onEdit: p.onEdit });
    if (st === 'closure') return closureOf(p, 'ChatGender');
    return h(GenderFlow, Object.assign({}, p, { figma: vnode('ChatGender', st) }));
  }

  /* _Chat Visa-Border (80773:8345): Select Cards رقم التأشيرة (audit-01) / رقم الحدود (airplane-landing-02), then «رقم %s» · status: default · error · filled · answered · closure */
  var NUM_KIND = { visa: ['رقم التأشيرة', 'audit-01'], border: ['رقم الحدود', 'airplane-landing-02'] };
  function numberCards(kind, setKind, lock) {
    return h('div', { className: 'nkc-cards2', role: 'radiogroup', 'aria-label': 'نوع الرقم' }, ['border', 'visa'].map(function (k) {
      return h(SelCard, { key: k, icon: NUM_KIND[k][1], title: NUM_KIND[k][0], selected: kind === k, disabled: !!lock && kind && kind !== k, onClick: function () { setKind(k); } });
    }));
  }
  function VisaFlow(p) {
    var k = React.useState(p.kind || null), kind = k[0], setKind = k[1], a = useFlowAnswer(p);
    return h(FQ, { figma: p.figma, bot: p.bot, time: p.time, type: BASIC.type, icon: BASIC.typeIcon, title: 'زودنا برقم الحدود أو رقم التأشيرة',
      cta: h(Go, { onClick: function () { var d = a.v.replace(/\D/g, ''); if (kind && d) { if (p.onConfirm) p.onConfirm({ kind: kind, number: d, text: NUM_KIND[kind][0] + ': ⁦' + d + '⁩' }); } else a.fail(p.error || FLOW_ERR); } }) },
      numberCards(kind, function (x) { setKind(x); a.set(a.v); }, p.lock),
      h(Fld, { label: fmt('رقم %s', kind ? NUM_KIND[kind][0].replace('رقم ', '') : null), inputMode: 'numeric', dir: a.v ? 'ltr' : undefined, value: a.v, onChange: function (x) { a.set(toLatin(x).replace(/\D/g, '').slice(0, 10)); }, state: a.err ? 'error' : undefined, hint: a.err }));
  }
  function ChatVisaBorder(p) {
    var st = p.status || 'default';
    if (st === 'answered') return h(Answered, { figma: vnode('ChatVisaBorder', st), question: 'زودنا برقم الحدود أو رقم التأشيرة', text: p.kind && p.value ? NUM_KIND[p.kind][0] + ': ⁦' + p.value + '⁩' : null, onEdit: p.onEdit });
    if (st === 'closure') return closureOf(p, 'ChatVisaBorder');
    return h(VisaFlow, Object.assign({}, p, { figma: vnode('ChatVisaBorder', st) }));
  }

  /* _Chat Visa-Border, two steps (80773:7896; the second set with this name). Step 1 «زودنا برقم وثيقة السفر»: جواز سفر (passport-01) /
     هوية خليجية (identity-card), then its number with the camera. Step 2 «زودنا برقم الحدود أو رقم التأشيرة»: the document on the description
     row with the back button, the visa / border cards (Figma repeats the step-1 labels on them: the icons and question are visa / border), the number.
     status: document · number · failed · answered · verified · no-account (doc, kind, lock, value, docNumber) */
  var DOC_KIND = { passport: ['جواز سفر', 'passport-01', 'رقم جواز السفر'], gcc: ['هوية خليجية', 'identity-card', 'رقم الهوية الخليجية'] };
  function TravelDocFlow(p) {
    var step1 = p.status === 'document', failed = p.status === 'failed';
    var d = React.useState(p.doc || null), doc = d[0], setDoc = d[1], k = React.useState(p.kind || null), kind = k[0], setKind = k[1], a = useFlowAnswer(p);
    var clean1 = function (x) { return toLatin(x).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 15); }, clean2 = function (x) { return toLatin(x).replace(/\D/g, '').slice(0, 10); };
    function go() {
      if (step1) { if (doc && a.v) { if (p.onConfirm) p.onConfirm({ doc: doc, number: a.v }); } else a.fail(p.error || FLOW_ERR); return; }
      if (kind && a.v) { if (p.onConfirm) p.onConfirm({ kind: kind, number: a.v }); } else a.fail(p.error || FLOW_ERR);
    }
    var docLine = p.docNumber ? '⁦' + p.docNumber + '⁩' : null;
    var field = function (label, clean) { return h(Fld, { label: label, dir: a.v ? 'ltr' : undefined, value: a.v, onChange: function (x) { a.set(clean(x)); }, state: a.err ? 'error' : undefined, hint: a.err, trail: camera(p) }); };
    if (step1) return h(FQ, { figma: p.figma, bot: p.bot, time: p.time, type: BASIC.type, icon: BASIC.typeIcon, title: 'زودنا برقم وثيقة السفر', cta: h(Go, { onClick: go }) },
      h('div', { className: 'nkc-cards2', role: 'radiogroup', 'aria-label': 'وثيقة السفر' }, ['passport', 'gcc'].map(function (x) { return h(SelCard, { key: x, icon: DOC_KIND[x][1], title: DOC_KIND[x][0], selected: doc === x, onClick: function () { setDoc(x); a.set(''); } }); })),
      doc ? field(DOC_KIND[doc][2], clean1) : null);
    return h(FQ, { figma: p.figma, bot: p.bot, time: p.time, type: BASIC.type, icon: BASIC.typeIcon, title: failed ? 'تعذر العثور على بياناتك.' : 'زودنا برقم الحدود أو رقم التأشيرة',
      desc: failed ? fmt('تأكد من رقم الحدود أو رقم التأشيرة لوثيقة سفر %s لإعادة التحقق.', docLine) : fmt('%s وثيقة سفر', docLine), onDescBack: p.onBack || function () {}, backLabel: tl('تعديل وثيقة السفر', 'Change the travel document'), cta: h(Go, { onClick: go }) },
      numberCards(kind, function (x) { setKind(x); a.set(a.v); }, p.lock || failed),
      field(fmt('رقم %s', kind ? NUM_KIND[kind][0].replace('رقم ', '') : null), clean2));
  }
  function ChatTravelDocument(p) {
    var st = p.status || 'document', fig = vnode('ChatTravelDocument', p.variant || st);
    if (st === 'no-account') return h(ChatGeneral, Object.assign({}, p, { status: 'no-account', figma: fig }));
    if (st === 'verified') return h(FQ, { figma: fig, bot: p.bot, time: p.time, type: 'الجنسية والبيانات الأساسية', flag: 'sa', title: 'تم تأكيد هويتك بنجاح!' });
    if (st === 'answered') return h(Answered, { figma: fig, question: 'زودنا بجواز السفر ورقم الحدود أو رقم التأشيرة', onEdit: p.onEdit },
      h('div', { className: 'nkc-answer-lines' }, p.doc && p.docNumber ? h('p', { className: 'nkc-answer' }, DOC_KIND[p.doc][0] + ': ⁦' + p.docNumber + '⁩') : null, p.kind && p.value ? h('p', { className: 'nkc-answer' }, NUM_KIND[p.kind][0] + ': ⁦' + p.value + '⁩') : null));
    return h(TravelDocFlow, Object.assign({}, p, { figma: fig, status: st === 'failed' ? 'failed' : st === 'document' ? 'document' : 'number' }));
  }

  /* _Chat Bank Details (80773:8376): holder name (Input), IBAN (Input Type=Action + «تحقّق»), then the bank (Type=with logo, disabled).
     Filled draws «يجب أن يكون مطابقًا لاسم صاحب الحساب البنكي» / «تأكد من المعلومات المُدخلة» as title and description. status: default · error · filled · answered · closure */
  function BankFlow(p) {
    var st = p.status || 'default', filled = st === 'filled';
    var n = React.useState(p.name || ''), name = n[0], setName = n[1], a = useFlowAnswer({ status: p.status, value: p.iban, error: p.ibanError || p.error });
    var ne = React.useState(st === 'error' ? (p.error || FLOW_ERR) : null), nameErr = ne[0], setNameErr = ne[1];
    var s = React.useState(filled || p.verified ? 'ok' : 'idle'), vs = s[0], setVs = s[1];
    var clean = a.v.replace(/\s/g, ''), valid = /^SA\d{22}$/.test(clean);
    function verify() { if (!valid) { a.fail(p.ibanError || 'يبدأ الآيبان السعودي بـ SA ويتبعه 22 رقمًا.'); return; } setVs('busy'); setTimeout(function () { setVs('ok'); }, 700); }
    function go() { if (!name.trim()) { setNameErr(p.error || FLOW_ERR); return; } if (vs !== 'ok') { verify(); return; } if (p.onConfirm) p.onConfirm({ name: name, iban: clean, text: name + ' · ⁦' + clean.slice(0, 4) + '…' + clean.slice(-4) + '⁩' }); }
    return h(FQ, { figma: p.figma, bot: p.bot, time: p.time, type: 'المعلومات البنكية', icon: 'bank', slot: 'sm', title: filled ? 'يجب أن يكون مطابقًا لاسم صاحب الحساب البنكي' : 'أكمل معلوماتك البنكية', desc: filled ? 'تأكد من المعلومات المُدخلة' : 'سيتم استرداد قيمة الحجز في حال الإلغاء.', cta: h(Go, { onClick: go }) },
      h(Fld, { label: 'اسم صاحب الحساب', autoComplete: 'name', value: name, onChange: function (x) { setName(x); setNameErr(null); }, state: nameErr ? 'error' : undefined, hint: nameErr }),
      h(Fld, { label: 'رقم الآيبان', dir: 'ltr', autoComplete: 'off', value: a.v, state: a.err ? 'error' : undefined, hint: a.err,
        onChange: function (x) { a.set(toLatin(x).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 24)); setVs('idle'); },
        trail: h(N.Button, { kind: 'secondary', size: 'sm', fate: !!a.err, state: vs === 'busy' ? 'loading' : 'default', onClick: function (e) { e.preventDefault(); verify(); } }, 'تحقّق') }),
      vs === 'ok' ? h(Fld, { label: 'البنك', floating: true, value: p.bank || 'مصرف الراجحي', state: 'disabled', trail: FigIcon(p.bankIcon || 'rajhi', 24) }) : null);
  }
  function ChatBankDetails(p) {
    var st = p.status || 'default';
    if (st === 'answered') return h(Answered, { figma: vnode('ChatBankDetails', st), question: 'أكمل معلوماتك البنكية', text: p.name && p.iban ? p.name + ' · ⁦' + p.iban.slice(0, 4) + '…' + p.iban.slice(-4) + '⁩' : null, onEdit: p.onEdit });
    if (st === 'closure') return closureOf(p, 'ChatBankDetails');
    return h(BankFlow, Object.assign({}, p, { figma: vnode('ChatBankDetails', st) }));
  }

  /* _Chat Email OTP (80773:8179) and _Chat Phone OTP (80773:8210): «إضافة رمز التأكيد», the address with «تعديل» (Secondary XS, arrow-left-02),
     Input Type=OTP (4 × 62) and the DL ResendTimer (Off: time-04 + the countdown; On: «لم يصلك الرمز؟» + «أعد الإرسال»).
     status: default · error · filled · failed · submitted · closure (channel: 'email' | 'phone'; to; code; seconds; error) */
  var OTP_CH = { email: { k: 'ChatEmailOtp', icon: 'mail-at-sign-02', sent: 'تم إرسال رمز التحقق عبر البريد الإلكتروني إلى', done: 'تم تأكيد البريد الإلكتروني %s بنجاح.', wrong: 'رمز التحقق المستخدم غير صحيح.' },
    phone: { k: 'ChatPhoneOtp', icon: 'sms-code', sent: 'تم إرسال رمز التحقق عبر الرسائل النصية إلى', done: 'تم تأكيد رقم الجوال %s بنجاح.', wrong: 'رمز التحقق غير صحيح.' } };
  function OtpFlow(p) {
    var c = OTP_CH[p.channel] || OTP_CH.email, len = p.length || 4, init = String(p.code || '').slice(0, len);
    var v = React.useState(Array.from({ length: len }, function (_, i) { return init[i] || ''; })), val = v[0], setVal = v[1];
    var s = React.useState(p.seconds != null ? p.seconds : 59), secs = s[0], setSecs = s[1];
    var e = React.useState(p.status === 'error' ? (p.error || c.wrong) : null), err = e[0], setErr = e[1];
    var refs = React.useRef([]), gid = React.useRef('nkco' + Math.random().toString(36).slice(2, 7)).current;
    React.useEffect(function () { if (secs <= 0) return; var t = setTimeout(function () { setSecs(secs - 1); }, 1000); return function () { clearTimeout(t); }; }, [secs]);
    React.useEffect(function () { setErr(p.status === 'error' ? (p.error || c.wrong) : null); }, [p.status, p.error]);
    function set(i, x) { var d = toLatin(x.replace(/[^0-9٠-٩]/g, '')).slice(-1); var n = val.slice(); n[i] = d; setVal(n); setErr(null); if (d && refs.current[i + 1]) refs.current[i + 1].focus(); }
    var full = val.every(Boolean);
    return h(FQ, { figma: p.figma, bot: p.bot, time: p.time, type: 'إضافة رمز التأكيد', icon: c.icon, title: c.sent,
      desc: h('bdi', { dir: 'ltr' }, p.to || '%s'), extra: h('div', { className: 'nkc-edit' }, h(N.Button, { kind: 'secondary', size: 'xs', icon: 'right', iconName: 'arrow-left-02', flipIcon: LANG.v === 'en', onClick: p.onEditTo }, 'تعديل')),
      cta: h(Go, { onClick: function () { if (full) { if (p.onConfirm) p.onConfirm(val.join('')); } else setErr(p.error || c.wrong); } }) },
      h('div', { className: 'nkc-otp' + (err ? ' error' : '') }, h('label', { className: 'nkc-otp-lbl', id: gid }, 'أدخل رمز التحقق'),
        h('div', { className: 'nkc-otp-fields', dir: 'ltr', role: 'group', 'aria-labelledby': gid, 'aria-describedby': err ? gid + 'e' : undefined }, val.map(function (x, i) {
          return h('input', { key: i, ref: function (el) { refs.current[i] = el; }, className: 'nkc-otp-box' + (err ? ' nkc-otp-err' : ''), inputMode: 'numeric', autoComplete: i === 0 ? 'one-time-code' : 'off', maxLength: 1, value: x, 'aria-invalid': err ? true : undefined, 'aria-label': 'الرقم ' + (i + 1),
            onChange: function (ev) { set(i, ev.target.value); }, onKeyDown: function (ev) { if (ev.key === 'Backspace' && !val[i] && refs.current[i - 1]) refs.current[i - 1].focus(); },
            onPaste: function (ev) { var t = toLatin((ev.clipboardData && ev.clipboardData.getData('text')) || '').replace(/\D/g, '').slice(0, len); if (t) { ev.preventDefault(); setVal(Array.from({ length: len }, function (_, j) { return t[j] || ''; })); setErr(null); } } });
        })),
        err ? h(N.Hint, { type: 'error', id: gid + 'e' }, err) : null,
        h(N.ResendTimer, secs > 0 ? { time: '00:' + String(secs).padStart(2, '0') } : { resend: true, onResend: function () { setSecs(p.resendSeconds || 59); setVal(Array(len).fill('')); setErr(null); if (p.onResend) p.onResend(); } })));
  }
  function otpFlow(channel) {
    return function (p) {
      var c = OTP_CH[channel], st = p.status || 'default';
      if (st === 'closure') return closureOf(p, c.k);
      if (st === 'failed') return h(FQ, { figma: vnode(c.k, st), bot: p.bot, time: p.time, type: 'إضافة رمز التأكيد', icon: c.icon, title: p.error || 'هنا رسالة الخطأ.' });
      if (st === 'submitted') return h(FQ, { figma: vnode(c.k, st), bot: p.bot, time: p.time, type: 'إضافة رمز التأكيد', icon: c.icon, title: fmt(c.done, p.to ? '⁦' + p.to + '⁩' : null) });
      return h(OtpFlow, Object.assign({}, p, { channel: channel, figma: vnode(c.k, st === 'filled' && channel === 'email' ? 'default' : st) }));
    };
  }
  var ChatEmailOtp = otpFlow('email'), ChatPhoneOtp = otpFlow('phone');

  /* _Chat Nationality (80773:8121): a 44 pill (Buttons/Surface/Reject, radius full, 0 20, gap 8) that opens the search; once chosen, the pill
     carries the flag, the name and cancel-01. Figma's Add More and Two Added are hidden variants, so they are not coded. status: default · filled · answered */
  function NatFlow(p) {
    var s = React.useState(p.value || null), v = s[0], set = s[1], o = React.useState(false), open = o[0], setOpen = o[1], q = React.useState(''), query = q[0], setQuery = q[1];
    var e = React.useState(false), err = e[0], setErr = e[1];
    var opts = Object.keys(FLAGS).filter(function (k) { return FLAGS[k].ar.indexOf(query) > -1; });
    return h(FQ, { figma: p.figma, bot: p.bot, time: p.time, type: 'الجنسية ودولة الإقامة', icon: 'earth', title: 'ما هي جنسيتك الحالية؟',
      cta: h(Go, { onClick: function () { if (v) { if (p.onConfirm) p.onConfirm(v, FLAGS[v].ar); } else setErr(true); } }) },
      v ? h('div', { className: 'nkc-ans md', 'data-figma': '80773:8130' }, h(Flag, { code: v }), h('span', { className: 'grow' }, FLAGS[v].ar), h('button', { type: 'button', className: 'nkc-ib', 'aria-label': tl('إزالة ', 'Remove ') + FLAGS[v].ar, onClick: function () { set(null); } }, Ic('cancel-01', 'nr'))) :
        open ? h('div', { className: 'nkc-natsearch' }, h('label', { className: 'nkc-ans md search open' }, FigIcon('earth', 24), h('input', { autoFocus: true, value: query, placeholder: 'ابحث عن الجنسية', onChange: function (ev) { setQuery(ev.target.value); }, 'aria-label': 'ابحث عن الجنسية' }), Ic('search-01', 'nr')),
          h('div', { className: 'nkc-natlist', role: 'listbox', 'aria-label': 'الجنسيات' }, opts.length ? opts.map(function (k) { return h('button', { key: k, type: 'button', role: 'option', className: 'nkc-natopt', onClick: function () { set(k); setOpen(false); setQuery(''); setErr(false); } }, h(Flag, { code: k }), h('span', null, FLAGS[k].ar)); }) : h('div', { className: 'nkc-natempty' }, 'لا توجد نتائج'))) :
        h('button', { type: 'button', className: 'nkc-ans md', 'data-figma': '80773:8122', onClick: function () { setOpen(true); } }, FigIcon('earth', 24), h('span', { className: 'grow' }, 'اختيار الجنسية'), Ic('search-01', 'nr')),
      err ? h(N.Hint, { type: 'error' }, p.error || FLOW_ERR) : null);
  }
  function ChatNationality(p) {
    var st = p.status || 'default';
    if (st === 'answered') return h(Answered, { figma: vnode('ChatNationality', st), question: 'ما هي جنسيتك الحالية؟', onEdit: p.onEdit },
      p.value && FLAGS[p.value] ? h('div', { className: 'nkc-ans md static' }, h(Flag, { code: p.value }), h('span', { className: 'grow' }, FLAGS[p.value].ar)) : null);
    return h(NatFlow, Object.assign({}, p, { figma: vnode('ChatNationality', st) }));
  }

  /* _Chat Identity (80773:8405) and _Chat Personal Photo (80773:8509): Scan Photo, the copy and the DL Hint warning, one Primary SM with
     arrow-right-02. Identity runs the live scan; Personal Photo opens the picker. status: default · error · submitted · no-account · support */
  function FaceFlow(p) {
    var photo = p.kind === 'photo', s = React.useState('idle'), st = s[0], setSt = s[1], ref = React.useRef(null), err = p.status === 'error';
    function start() { if (photo) { if (ref.current) ref.current.click(); return; } if (st !== 'idle') return; setSt('scanning'); setTimeout(function () { setSt('done'); if (p.onDone) setTimeout(p.onDone, 600); }, 2600); }
    var label = photo ? 'إرفاق صورة شخصية' : err ? 'إعادة المسح الحيّ' : 'ابدأ المسح الحيّ';
    return h(FQ, { figma: p.figma, bot: p.bot, time: p.time, type: 'تأكيد الهوية', icon: 'user-id-verification', slot: 'nr',
      title: err ? (photo ? 'تعذر إكمال التحقق' : 'تعذر إكمال المسح') : (photo ? 'أرفق صورة شخصية' : 'نلتقط مسحاً قصيراً لوجهك.'),
      desc: err ? (p.error || (photo ? 'احرص على إرفاق صورة بجودة عالية، واضحة وحاول مرة أخرى.' : 'احرص على وجود إضاءة جيدة، وأن يكون وجهك داخل إطار الكاميرا، ثم ابدأ المسح مرة أخرى.')) : null,
      cta: st === 'done' ? h('div', { className: 'nkc-cta', 'aria-live': 'polite' }, h('span', { className: 'nkc-verified body-2-regular' }, Ic('tick-02', 'nr'), 'اكتمل المسح الحيّ')) :
        h('div', { className: 'nkc-cta' }, h(N.Button, { kind: 'primary', size: 'sm', icon: 'right', iconName: 'arrow-right-02', flipIcon: LANG.v !== 'en', state: st === 'scanning' ? 'loading' : 'default', onClick: start }, label)) },
      h('div', { className: 'nkc-photo' }, h('div', { className: 'nkc-scan ' + st, 'data-figma': '80607:20843', role: 'img', 'aria-label': st === 'done' ? 'اكتمل المسح' : 'إطار مسح الوجه', dangerouslySetInnerHTML: { __html: SCAN_SVG } })),
      err ? null : h('div', { className: 'nkc-live-txt' },
        h('p', { className: 'nkc-live-copy body-1-regular' }, photo ? 'تتطلب الخطوة إرفاق صورة شخصية واضحة.' : 'تتطلب الخطوة تصوير واضح للوجه في إضاءة واضحة باستخدام كاميرا الجوال.'),
        h(N.Hint, { type: 'warning' }, 'الهدف: حماية حسابك وتصريحك - لا نستخدم هذا للإعلانات إطلاقاً.')),
      photo ? h('input', { ref: ref, type: 'file', accept: 'image/*', capture: 'user', hidden: true, onChange: function (ev) { var f = ev.target.files && ev.target.files[0]; if (f && p.onPick) p.onPick(URL.createObjectURL(f)); } }) : null);
  }
  function faceFlow(k, kind) {
    return function (p) {
      var st = p.status || 'default', fig = vnode(k, st);
      if (st === 'submitted') return h(FQ, { figma: fig, bot: p.bot, time: p.time, type: 'تأكيد الهوية', icon: 'user-id-verification', title: 'تم تأكيد هويتك بنجاح!' });
      if (st === 'no-account' || st === 'support') return h(ChatGeneral, Object.assign({}, p, { status: st, figma: fig }));
      return h(FaceFlow, Object.assign({}, p, { kind: kind, figma: fig }));
    };
  }
  var ChatIdentity = faceFlow('ChatIdentity', 'scan'), ChatPersonalPhoto = faceFlow('ChatPersonalPhoto', 'photo');

  /* _Chat Document OCR (80773:8466): Select Cards التقاط صورة (camera-02) / إرفاق الصورة (image-02), then the preview with
     Secondary SM «تعديل» and Primary SM. status: default · error · filled · answered · failed · closure (src) */
  function OcrFlow(p) {
    var ref = React.useRef(null), s = React.useState(p.src || (p.status === 'filled' ? A('passport-sample.jpg') : null)), src = s[0], setSrc = s[1];
    var e = React.useState(p.status === 'error'), err = e[0], setErr = e[1], failed = p.status === 'failed';
    function pick(mode) { if (ref.current) { ref.current.setAttribute('capture', mode === 'camera' ? 'environment' : ''); if (mode !== 'camera') ref.current.removeAttribute('capture'); ref.current.click(); } }
    var head = { figma: p.figma, bot: p.bot, time: p.time, type: BASIC.type, icon: BASIC.typeIcon, title: failed ? 'تعذر العثور على بياناتك.' : 'زودنا بصورة من جواز السفر', desc: failed ? 'إذا كنت قد سجلت سابقًا باستخدام جواز سفر قديم، فيرجى تزويدنا به لإعادة التحقق.' : null };
    var input = h('input', { ref: ref, type: 'file', accept: 'image/*', hidden: true, onChange: function (ev) { var f = ev.target.files && ev.target.files[0]; if (f) { setSrc(URL.createObjectURL(f)); setErr(false); if (p.onPick) p.onPick(f); } } });
    if (src) return h(FQ, Object.assign({}, head, { cta: h('div', { className: 'nkc-cta2' }, h(N.Button, { kind: 'secondary', size: 'sm', onClick: function () { setSrc(null); if (p.onEdit) p.onEdit(); } }, 'تعديل'), h(N.Button, { kind: 'primary', size: 'sm', icon: 'right', iconName: 'tick-02', onClick: function () { if (p.onConfirm) p.onConfirm(src); } }, CONFIRM)) }),
      h('figure', { className: 'nkc-passport', 'data-figma': '80773:8480' }, h('img', { src: src, alt: 'معاينة صورة جواز السفر', width: 480, height: 335 })), input);
    return h(FQ, Object.assign({}, head, { cta: h(Go, { onClick: function () { setErr(true); } }) }),
      h('div', { className: 'nkc-cards2' },
        h(SelCard, { icon: 'camera-02', title: 'التقاط صورة', onClick: function () { pick('camera'); } }),
        h(SelCard, { icon: 'image-02', title: 'إرفاق الصورة', onClick: function () { pick('file'); } })),
      err ? h(N.Hint, { type: 'error' }, p.error || FLOW_ERR) : null, input);
  }
  function ChatDocumentOcr(p) {
    var st = p.status || 'default';
    if (st === 'answered') return h(Answered, { figma: vnode('ChatDocumentOcr', st), question: 'زودنا بصورة من جواز السفر', text: p.value, onEdit: p.onEdit });
    if (st === 'closure') return closureOf(p, 'ChatDocumentOcr');
    return h(OcrFlow, Object.assign({}, p, { figma: vnode('ChatDocumentOcr', st) }));
  }

  /* _Chat Nafath (80773:17498): «الجنسية والبيانات الأساسية» with the Saudi flag. The Nafath answer pill and Ghost XS skip; the ID; the request
     (Nafath Number: 100 high, Radius/MD, 18 / 12, Hero 48 in white on the Nafath teal, Surface/05 Smoke once it fails; Primary MD «فتح تطبيق نفاذ»
     with the Nafath mark, or Primary SM «إعادة إرسال الطلب»). status: default · citizen · visitor · id · id-error · code · code-failed · verified · verified-edit · closure */
  var NAFATH_Q = 'هل أنت مواطن سعودي، أو مقيم إقامة نظامية داخل المملكة؟', NAFATH_YES = 'نعم، توثيق البيانات عبر نفاذ', NAFATH_NO = 'لا، لست مواطنًا أو مقيمًا. المتابعة بدون نفاذ';
  function NafathCode(p) {
    var off = p.status === 'code-failed';
    return h(FQ, { figma: p.figma, bot: p.bot, time: p.time, type: 'الجنسية والبيانات الأساسية', flag: 'sa', tone: off && p.errorTone === 'error' ? 'error' : undefined,
      title: off ? (p.error || 'هنا رسالة الخطأ') : 'إتمام الطلب عبر نفاذ للهوية رقم',
      desc: off ? fmt('إتمام الطلب عبر نفاذ للهوية رقم %s', p.id ? '⁦' + p.id + '⁩' : null) : fmt('%s', p.id ? '⁦' + p.id + '⁩' : null), onDescBack: p.onEditId || function () {}, backLabel: tl('تعديل رقم الهوية', 'Change the ID number') },
      h('div', { className: 'nkc-nafath-step' }, h('p', null, 'يرجى قبول الطلب وتأكيد الرمز عبر تطبيق نفاذ'),
        h('div', { className: 'nkc-nafath-code' + (off ? ' off' : ''), role: 'status', 'aria-label': tl('رمز نفاذ ', 'Nafath code ') + (p.code || '') }, h('span', { className: 'hero-regular', dir: 'ltr' }, p.code || '%s')),
        off ? h(N.Button, { kind: 'primary', size: 'sm', icon: 'right', iconName: 'arrow-left-02', onClick: p.onResend }, 'إعادة إرسال الطلب') :
          h(N.Button, { kind: 'primary', size: 'md', mark: 'nafath', onClick: p.onOpenApp }, 'فتح تطبيق نفاذ')));
  }
  function ChatNafath(p) {
    var st = p.status || 'default', fig = vnode('ChatNafath', st), head = { figma: fig, bot: p.bot, time: p.time, type: 'الجنسية والبيانات الأساسية', flag: 'sa' };
    if (st === 'closure') return closureOf(p, 'ChatNafath');
    if (st === 'citizen' || st === 'visitor') return h(Answered, { figma: fig, question: NAFATH_Q, text: st === 'citizen' ? NAFATH_YES : NAFATH_NO, onEdit: p.onEdit });
    if (st === 'verified' || st === 'verified-edit') return h(FQ, Object.assign({}, head, { title: 'تم تأكيد هويتك بنجاح!', cta: st === 'verified-edit' ? h(EditAnswer, { onEdit: p.onEdit }) : null }));
    if (st === 'code' || st === 'code-failed') return h(NafathCode, Object.assign({}, p, { figma: fig }));
    if (st === 'id' || st === 'id-error') return h(OneField, Object.assign({}, p, head, { status: 'default', tone: st === 'id-error' ? 'error' : undefined,
      title: st === 'id-error' ? (p.error || 'هنا رسالة الخطأ') : 'لتوثيق بياناتك عبر نفاذ، يرجى إدخال رقم الهوية الوطنية أو الإقامة', desc: st === 'id-error' ? 'لتوثيق بياناتك عبر نفاذ، يرجى إدخال رقم الهوية الوطنية أو الإقامة' : null,
      onDescBack: st === 'id-error' ? (p.onBack || function () {}) : null, emptyError: p.error || 'هنا رسالة الخطأ',
      label: 'رقم الهوية الوطنية أو الإقامة', inputMode: 'numeric', ltr: true, clean: function (x) { return toLatin(x).replace(/\D/g, '').slice(0, 10); } }));
    return h(FQ, Object.assign({}, head, { title: NAFATH_Q }),
      h('div', { className: 'nkc-nafath-ans' }, h(NafathAnswer, { onClick: p.onNafath }), h(SkipNafath, { size: 'xs', onClick: p.onSkip })));
  }

  var registry = [
    { code: 'NusukChat.Message', figma: '_Chat Container Master', nodes: { 'Status=Chat, Type=Nusuk/BG': '80451:18764', 'Status=Chat, Type=Nusuk/Transprent': '80578:5431', 'Status=Chat, Type=Nusuk/Mixed': '80835:28996', 'Status=Chat, Type=User/BG': '80451:18765', 'Status=Chat, Type=User/Transprent': '80578:5289', 'Status=Chat, Type=User/Mixed': '80835:29699', 'AI Chat Messages › Style=Solid Background': '80835:33283 / 80835:33476', 'AI Chat Messages › Style=Transprent': '80835:32812 / 80835:32356' }, props: 'from: "nusuk"|"user" · bg: boolean · below?: node (Mixed: content outside the bubble; Nusuk puts time + actions between bubble and below, user puts the time last) · question?: string (user: the answered question as the header row with the 12×14 mark; Nusuk: the question as the bubble\'s first line) · actions?: boolean · time?: string · footer?: false · bot?: false (hide the bot when the next message is also Nusuk; 24 column kept). Nusuk: bot at the top, tail top-start, time at the start and actions at the end; user: avatar at the bottom, tail bottom-end, time at the end', dl: 'tokens: surface-01-white, radius-md, radius-xs (tail), glass-full, space-md/nr/lr/sm · DL Avatar (XS, Ink)' },
    { code: 'NusukChat.Question', figma: '_Chat Container', nodes: { '_Chat Container': '80453:2664' }, props: 'type · typeIcon · title · desc? · onBack? · children (Content slot) · cta · ctaState · onConfirm', dl: 'DL Button (Primary, MD, icon right tick-02) · _Button Trail (back) · DL TextField in slot' },
    { code: 'NusukChat.Text', figma: 'AI Chat Messages › Style=Text', nodes: { 'User=User': '80835:30455', 'User=Nusuk': '80601:9158' }, props: 'from · text · question? · editable? · onEdit?', dl: 'Light/Body/One · _Button Trail + edit-02 · Footer actions copy-01 / thumbs-up / thumbs-down' },
    { code: 'NusukChat.Voice', figma: 'AI Chat Messages › Style=Voice', nodes: { 'User=User': '80392:4534', 'User=Nusuk': '80601:9269' }, props: 'from · duration · progress · question?', dl: 'surface-illumination waveform · surface-10-ink play' },
    { code: 'NusukChat.Chips', figma: 'AI Chat Messages › Style=Default', nodes: { 'User=Nusuk': '80392:4581' }, props: 'items: string[] · onPick(text, i) · question? · kind? (primary | secondary; default primary) · size? (sm; ErrorMsg uses xs) · iconName? (default arrow-right-02) · chip? (true = legacy White LR chip, not in Figma since 23 Nov 2026)', dl: 'Content No BG (transparent, help-circle on, footer timestamp only) · DL CTA Kind=Primary, Size=SM, Icon=Right, arrow-right-02 mirrored in RTL · Tags row: wrap, 8 × 8, from the start edge, 12 below' },
    { code: 'NusukChat.GeneralError', figma: 'AI Chat Messages › Style=General Error', nodes: { 'User=Nusuk': '80759:6908' }, props: 'text (\\n for a line break) · type? · typeIcon? · cta? (label) · ctaEl? · onConfirm · onBack?', dl: 'Question card (Nusuk/BG) · error mark: Alerts/Surface/Error circle 72 with alert-01 38 in Alerts/Icons/Error · Body 1 · DL Button Primary MD (Icon Left)' },
    { code: 'NusukChat.ErrorMsg', figma: 'AI Chat Messages › Style=Error', nodes: { 'User=Nusuk': '80392:4595' }, props: 'text · items (recovery actions; default أعد المحاولة) · onPick · kind? · size? (default xs) · chip? (legacy)', dl: 'Content No BG · DL Alerts Type=Error (alert-02), full width · 18 · DL CTA Kind=Primary, Size=XS, Icon=Right, arrow-right-02 mirrored in RTL · Tags row: wrap, 8 × 8, 12 below' },
    { code: 'NusukChat.Days', figma: 'AI Chat Messages › Style=Days', nodes: { 'User=Nusuk': '80587:9465' }, props: 'monthLabel · year · today · selected · moons[] · onConfirm(day)', dl: 'DL Day Picker (state × availability) · Months_Interaction · DL Button' },
    { code: 'NusukChat.DaysAnswer', figma: 'AI Chat Messages › Style=Days', nodes: { 'User=User': '80601:3360' }, props: 'date · question? · onEdit', dl: 'Light/Display/Two' },
    { code: 'NusukChat.Slots', figma: 'AI Chat Messages › Style=Slots', nodes: { 'User=Nusuk': '80593:6839' }, props: 'prayer · slot · onConfirm(time)', dl: 'DL Pray Card · DL Time slot card · muslim icon' },
    { code: 'NusukChat.SlotsAnswer', figma: 'AI Chat Messages › Style=Slots', nodes: { 'User=User': '80601:5538' }, props: 'date · time · question? · onEdit', dl: 'Light/Display/One for time' },
    { code: 'NusukChat.Loading', figma: '_Chat Container Master › Status=Loading', nodes: { 'Type=Nusuk': '80451:18763', 'Type=User': '80501:2248', 'AI Chat Messages › User=Nusuk, Style=Loading': '80835:33952', 'AI Chat Messages › User=User, Style=Loading': '80392:4524' }, props: 'from', dl: 'DL Loading Text (Status 00–03): three icons-black dots 3.66, one grows to 5.85 from the start edge, 150 ms a step, ease-out' },
    { code: 'NusukChat.Badge', figma: '💬 Chat UI › Badge', nodes: BADGE_NODES, props: 'status: success | failure | alert · color: light | dark · label? (spoken name). On Question: badge: "success" | { status, color }', dl: 'Alerts/Surface/Success · Error · Warning (light) and Solid Success · Error · Warning (dark); icons tick-02 24 · unavailable 20 · alert-02 38, Alerts/Icons/* or White. Sits first in the _Chat Container Body (start edge, above the question).' },
    { code: 'NusukChat.Closure', figma: 'AI Chat Messages › Style=Clouser', nodes: { 'User=Nusuk, Style=Clouser': '80835:63106', '_Chat Container › Clouser': '80453:2664' }, props: 'type · typeIcon? · title · desc? · feedbackLabel? · onFeedback(helpful: boolean) · thanks? · lead? (false hides it) · items: string[] · onPick(text, i) · kind?', dl: '_Chat Container Master Type=Nusuk/Mixed with the Clouser block: Surface/02 Ivory, Radius/MD, Space/NR top/bottom and gap; Regular/Body/Two in Text/Content, centred; DL CTA Primary SM Icon=Left thumbs-down / thumbs-up, gap Space/XS; outside the bubble Regular/Body/One lead and Primary SM follow-ups, wrap 8 × 8; Content No BG padding-top and gap Space/NR' },
    { code: 'NusukChat.Mixed', figma: 'AI Chat Messages › Style=Mixed', nodes: { 'User=Nusuk': '80835:33795', 'User=User': '80835:31779' }, props: 'from · type · typeIcon? · title · desc? · items: string[] (Nusuk follow-ups) · onPick(text, i) · kind? · size? · below? (user) · question? (user)', dl: '_Chat Container Master Type=Nusuk/Mixed · User/Mixed · DL CTA Kind=Primary, Size=SM, Icon=No Icon · Actions row: wrap, 8 × 8, from the start edge' },
    { code: 'NusukChat.TabBar', figma: 'AI Tab Bar', nodes: Object.assign({ '_AI Tab Bar Master › Darkmode=Off': '80392:4168', '_AI Tab Bar Master › Darkmode=On': '80821:21830' }, TAB_NODES), props: 'status (default · limit · recording · recorded · text · responding · actions · typing) · value · placeholder · limitText · message + actions: string[] + onAction(text, i) (status actions) · onSend({type,text|duration}) · onStop · respondOnSend', dl: 'glass-full · radius-full · DL Icon mic / send / pause / delete-03' },
    { code: 'NusukChat.NafathAnswer', figma: 'Answers / Property 1=Nafath', nodes: { 'Instance on canvas': '80473:2474', 'Component': '80473:2443' }, props: 'label · onClick', dl: 'buttons/surface/reject (ivory) pill 48 · Regular/Body/Two · Nafath logo (exact SVG)' },
    { code: 'NusukChat.SkipNafath', figma: 'CTA Kind=Ghost Size=SM', nodes: { 'Instance': '80476:1823' }, props: 'label · onClick', dl: 'DL Button ghost SM (full width)' },
    { code: 'NusukChat.NationalitySearch', figma: 'Answers / Property 1=Nationality Search', nodes: { 'Instance': '80473:2515', 'Component': '80473:2457' }, props: 'placeholder · exclude[] · onPick(code)', dl: 'ivory pill 48 · DL Icon global / search-01 · flag list' },
    { code: 'NusukChat.AddedNationalities', figma: 'Name + Nationalities', nodes: { 'Label': '80470:16139', 'Chips': '80470:16140' }, props: 'items: code[] · onRemove(code)', dl: 'CTA Secondary XS Icon=Left (cancel-circle) · _Button Trail Leading · Flags Small' },
    { code: 'NusukChat.NationalityRow', figma: 'CTA Kind=Secondary Size=MD Icon=Left', nodes: { 'Instance A': '80473:1614', 'Instance B': '80474:1433' }, props: 'code · label · onClick', dl: 'Secondary MD 44 full width + flag' },
    { code: 'NusukChat.Otp', figma: 'AI Chat Messages › User=Nusuk, Style=Confirmation (OTP · email)', nodes: { 'Variant': '80607:11146' }, props: 'email · length (4) · seconds (59) · onConfirm(code) · onEditEmail', dl: 'Question card · _Button Trail “تعديل” · OTP fields 62h radius-s · time-04 timer · DL Button Primary' },
    { code: 'NusukChat.PackageCard', figma: 'Media Cards / Type=Flight (chat)', nodes: { 'Saudi': '80477:4939', 'Morocco': '80477:4940', 'France': '80477:4941' }, props: 'image (CMS) · flag · best · from · title · desc · price · onAdd', dl: 'DL MediaCard (kind hajj, surface fade, selected = خيارك الأفضل, price + AddToCart). Swapped in on Moha’s request (comment, 11 Nov) to follow the new DL Media Cards' },
    { code: 'NusukChat.Packages', figma: 'Hajj Packgaes + Pagination', nodes: { 'Carousel': '80477:11127', 'Pagination': '80478:12232' }, props: 'items · onAdd', dl: '300-wide cards, 8 gap, scroll-snap · DL Pagination' },
    { code: 'NusukChat.BotNote', figma: 'Bilal Messages (was Nusuk Bot Messages; DL: 🧑‍🚀 Nusuk Companion 72526:538)', nodes: { 'DL · Makkah insight': '72526:539', 'DL · Madina insight': '72526:543', 'DL · Makkah pill': '72526:547', 'DL · Madina pill': '72526:551', 'Default (Makkah insight)': '80559:28807', 'Variant3 (Madinah insight)': '80559:28810', 'Variant2 (Makkah pill)': '80559:28813', 'Variant4 (Madinah pill)': '80559:28816' }, props: 'location (makkah | madinah | muslim) · variant: "insight"|"pill" · text · motion · expression? · bot?: false (drops the bot when a Nusuk message follows)', dl: 'Ivory bubble (Surface/02 Ivory), Light/Body/Two or Regular/Notes/Two in Text/Heading · was: Light/Body/Two gradient text (black → text-link | alerts-text-success → #666) · Regular/Notes/One · pill tint shade-5 gold / #E4FBEA green' },
    { code: 'NusukChat.Bot', lib: '🧑‍🚀 Nusuk Companion', file: 'YGxfKOOJZt2WjLGE0AaAnZ', figma: 'Bilal (was Nusuk Bot) · _Eyes · _Eye (DL source); 💬 Chat UI keeps local copies named Nusuk Bot (Location=Makkah 80559:28820, Madina 80559:28823, _Eyes 80559:28826)', nodes: { 'Type=Makkah (DL)': '72465:50', 'Type=Madina (DL)': '72465:53', 'Type=Muslim (DL)': '72465:97', '_Eyes (DL, 16 expressions)': '72465:56', '_Eye (DL, 15 shapes)': '72492:65' }, props: 'location: \"makkah\"|\"madinah\"|\"muslim\" · expression?: one of NusukChat.EXPR (neutral-left/front/right, smile-…, calm-front/right, unsure-…, thinking-right, look-up, look-up-right, look-down, expression10; static) · size (24) · motion: \"live\" (default: follows pointer, idle glances + blinks) | \"prototype\" | \"sequence\" | \"static\" · frame (static) · mirror · label · eyes: false (the 12×14 mark in a user question row, 17 Nov)', dl: 'Gold body = surface-longing → surface-shade-4 (gold) · green body #288A42 → #E0FAD1 (not DL tokens) · glow + 4px layer blur · ⚠ section "Beta – Do Not Use"' },
    { code: 'NusukChat.PasswordField', figma: 'AI Chat Messages › Style=Password', nodes: { 'Variant': '80607:16432', 'Input/Type=Password': '80607:16851' }, props: 'onConfirm(password) · onBack', dl: 'nk-field-box (62h) · view (Figma icon) · 5 criteria as DL Checkbox SM below the field · DL Button Primary MD' },
    { code: 'NusukChat.MobileField', figma: 'AI Chat Messages › Style=Mobile', nodes: { 'Variant': '80607:17062', 'Input/Type=Mobile': '80607:17346' }, props: 'onConfirm("+966 05…") · onBack', dl: 'country code select 115 + input 357 · DL Flag · arrow-down-01' },
    { code: 'NusukChat.GenderField', figma: 'AI Chat Messages › Style=Gender', nodes: { 'Variant': '80607:17682', 'أنثى': '80607:18050', 'ذكر': '80607:18051' }, props: 'value · onConfirm(value)', dl: 'DL Select Card (Active / Selected) · hijab, haji' },
    { code: 'NusukChat.PassportNumber', figma: 'AI Chat Messages › Style=Passport (renamed from Pasport on 14 November 2026)', nodes: { 'Variant': '80607:18228', 'Input': '80607:18418' }, props: 'onConfirm(number) · onScan', dl: 'nk-field-box · camera-02 trailing' },
    { code: 'NusukChat.BorderNumber', figma: 'AI Chat Messages › Style=Border Number', nodes: { 'Variant': '80607:18463', 'رقم التأشيرة': '80607:18655', 'رقم الحدود': '80607:18656', 'Input': '80607:18657' }, props: 'kind: "border"|"visa" · onConfirm', dl: 'DL Select Card (no radio) · audit-01 · airplane-landing-02 · input label “رقم %s”' },
    { code: 'NusukChat.IbanField', figma: 'AI Chat Messages › Style=IBAN', nodes: { 'Variant': '80607:18703', 'Name': '80607:19076', 'IBAN (Action)': '80607:19077', 'Bank (Disabled)': '80607:19078' }, props: 'name · iban · verified · onConfirm', dl: 'Input Filled · Input Action + Secondary SM “تحقّق” · Input Filled Disabled + rajhi' },
    { code: 'NusukChat.PassportAttach', figma: 'AI Chat Messages › Style=Passport Attach', nodes: { 'Variant': '80607:19234', 'إرفاق الصورة': '80607:19465', 'التقاط صورة': '80607:19466' }, props: 'onPick(mode, url) · realPicker', dl: 'DL Select Card × 2 · image-02 · camera-02 · no CTA' },
    { code: 'NusukChat.PassportPreview', figma: 'AI Chat Messages › Style=Passport Preview', nodes: { 'Variant': '80607:19494', 'Image': '80607:19720' }, props: 'src · onEdit · onConfirm', dl: 'image radius-xs · DL Button Secondary SM + Primary SM (tick-02)' },
    { code: 'NusukChat.Liveness', figma: 'AI Chat Messages › Style=FaceScan', nodes: { 'Variant': '80607:20622', 'Scan Photo/Status=00': '80607:20843', 'Hint Warning': '80607:20846' }, props: 'status: "idle"|"scanning"|"done" · onDone', dl: 'Scan Photo · Body 1 · DL Hint Warning · DL Button Primary MD + identification' },
    { code: 'NusukChat.LocationGuide', figma: 'AI Chat Messages › Style=Location Guide', nodes: { 'Variant': '80622:21047' }, props: 'title · image · steps · query · onNusukMaps · onGoogleMaps', dl: 'Nusuk/BG container · image radius-md · Notes 1 steps · DL Select Card × 2 (maps, google maps)' },
    { code: 'NusukChat.HotelChoose', figma: 'AI Chat Messages › Style=Hotel Choose', nodes: { 'Variant': '80625:21403' }, props: 'title · filters[] · hotels[] · urgency (bool) · onEditFilter · onConfirm(hotel)', dl: 'Nusuk/Transparent · Input Select × 3 (Filled) · Hotel Offer cards on scroll-snap rail · DL Chips gold/white/error · footer actions' },
    { code: 'NusukChat.HotelCard', figma: 'Hotel Offer', nodes: { 'In variant': '80625:21403' }, props: 'hotel · selected · urgency · onSelect', dl: 'Media Cards/Image=01 · Like Icon · star · Hajj Service · door-02 · bed-double · man-woman · fire-03 · riyal' },
    { code: 'NusukChat.FlightsSelection', figma: 'AI Chat Messages › Style=Flights Selection', nodes: { 'Variant': '80652:10299' }, props: 'title · filters[] · flights[] · urgency · onConfirm(flight)', dl: 'Flight Ticket (Version=Full) × 3 · Ribbon · CTA Ghost MD (arrow-expand-02) · Primary MD' },
    { code: 'NusukChat.FlightTicketFull', lib: '🏖️ Travel', file: 'ozi4A2gUbVXbzbUJ3MF4uU', figma: 'Flight Ticket › Version=Full (Selected Off, On, Skeleton)', nodes: { 'Flight Ticket': '70393:18670', 'Selected=Off, Version=Full': '70393:18671', 'Selected=On, Version=Full': '70393:18673', 'Selected=Skeleton, Version=Full': '70393:18675', '_Master_Flight Ticket': '70393:18605' }, props: 'flight · selected · urgency · onSelect', dl: 'DL FlightTicket is the compact version; this is the Full version, as the chat file uses it' },
    { code: 'NusukChat.BookingTicket', figma: 'Booking_Ticket', nodes: { 'Umrah Packages': '80632:38115', 'Flight Ticket': '80632:38117', 'Rawdah Permit': '80632:38119', 'Master': '80632:38068' }, props: 'status: "umrah"|"flight"|"rawdah" · onOpen (Train removed in Figma 6 Dec 2026)', dl: 'Nusuk Bot 36 · DL Chips (pending/success/default) · NusukChat.LogosGroup (code) · CTA Primary SM icon-only arrow-left-02' }
  ];

  /* ---------- DL status of every NusukChat export (v2.5.0) ----------
     dl       = renders DL components only (composition zone: allowed, no review needed)
     variant  = Proposed as a new variant / prop of an existing DL component (target named)
     new      = Proposed as a new DL component
     Source of truth for dl-contribution/manifest.proposed.json and the gallery badges. */
  var DL_STATUS = {
    'Message': ['variant', 'ChatMessage', 'Adds Nusuk/User × BG/Transparent, question echo, footer actions and the Nusuk Bot avatar.'],
    'Question': ['new', null, 'Chat question card: type row, title, description, back, content slot, one Primary CTA.'],
    'Text': ['variant', 'ChatMessage', 'Answer text with question echo and “تعديل الإجابة”.'],
    'Badge': ['new', null, 'Status mark at the top of a chat bubble: success rosette, failure triangle, alert hexagon; light and dark. Figma 25 Nov 2026.'],
    'Closure': ['variant', 'ChatMessage', 'Closing message: the answer, a “was this helpful?” card with لا / نعم, then follow-ups outside the bubble. Figma 26 Nov 2026 (Style=Clouser).'],
    'Mixed': ['variant', 'ChatMessage', 'Question card in the bubble with follow-up DL Buttons outside it (Nusuk), or an answer card with content outside it (user). Figma 25 Nov 2026.'],
    'Voice': ['variant', 'ChatMessage', 'Voice message: the 42 Ink play button and the waveform (bars on Surface/Longing, played at 100%, the rest at 30%); the duration is in the play button\'s label.'],
    'Chips': ['variant', 'Button', 'Follow-up actions: a wrapping row of DL CTA Primary SM with a trailing arrow (Figma 23 Nov 2026; was Chip White LR).'],
    'ErrorMsg': ['variant', 'ChatMessage', 'Error message = DL Alert (error) + a row of recovery actions as DL CTA Primary XS (Figma 23 Nov 2026).'],
    'GeneralError': ['new', null, 'A question that stops the flow: the 72 error mark, the message (Body 1) and one Primary CTA (Figma Style=General Error, 19 Nov 2026).'],
    'Days': ['new', null, 'Question card + DL DayPicker month grid.'],
    'DaysAnswer': ['variant', 'ChatMessage', 'Date answer.'],
    'Slots': ['new', null, 'Question card + DL PrayCard + DL TimeSlot groups.'],
    'SlotsAnswer': ['variant', 'ChatMessage', 'Date + time answer.'],
    'Loading': ['variant', 'ChatMessage', 'Typing / loading state.'],
    'TabBar': ['variant', 'TabBar', 'AI Tab Bar: 8 statuses (default, limit, recording, recorded, text, responding, actions, typing); light and dark master.'],
    'NafathAnswer': ['new', null, 'Nafath sign-in answer pill with the Nafath logo.'],
    'SkipNafath': ['dl', 'Button', 'DL Button Ghost SM, full width.'],
    'NationalitySearch': ['variant', 'TextField', 'Search with flag result list (TextField Search + DropdownItem flag).'],
    'AddedNationalities': ['variant', 'Chip', 'Removable chips with flags (Button Secondary XS icon-left today).'],
    'NationalityRow': ['dl', 'Button', 'DL Button Secondary MD, full width, flag in the label.'],
    'Otp': ['variant', 'TextField', 'TextField OTP + ResendTimer inside the Question card.'],
    'PackageCard': ['dl', 'MediaCard', 'DL MediaCard kind hajj, fade, price + AddToCart.'],
    'Packages': ['dl', 'MediaCard', 'DL MediaCard rail + DL Pagination.'],
    'BotNote': ['new', null, 'Bilal message (Bilal Messages; NusukChat.BilalNote): insight (bot 24, Ivory bubble, Light Body 2) or pill (bot 16, Ivory bubble, Notes 2). Gradient text and pill tint removed in Figma 6 Dec 2026.'],
    'ScreenClosure': ['new', null, 'Companion visit notes (Screen closure): gradient header with the bot, a white notes card with 44 image icons, and the Ask Nusuk card (Proposed in Figma). Figma 6 Dec 2026.'],
    'SearchChoose': ['variant', 'OptionCard', 'Single Choose with a search pill and flag or plain options: Search Country and Search City presets. Figma 6 Dec 2026.'],
    'Bot': ['new', null, 'Bilal, the Nusuk companion (was Nusuk Bot; NusukChat.Bilal): Makkah, Madinah and Muslim (8-point star, new in 🧑‍🚀 Nusuk Companion), live eyes or one of 16 _Eyes expressions. DL source: 🧑‍🚀 Nusuk Companion (YGxfKOOJZt2WjLGE0AaAnZ); 💬 Chat UI keeps local copies.'],
    'PasswordField': ['variant', 'TextField', 'Password field (62), then its Strength Meter: the criteria as DL Checkbox SM, 8 apart, and the view toggle (F24).'],
    'MobileField': ['variant', 'TextField', 'Mobile: country code 115 + number (TextField Mobile).'],
    'GenderField': ['variant', 'SelectCard', 'Select Card with custom icon (hijab / haji).'],
    'PassportNumber': ['variant', 'TextField', 'TextField Input with a trailing camera action.'],
    'BorderNumber': ['variant', 'SelectCard', 'Select Card without radio + dependent input.'],
    'IbanField': ['variant', 'TextField', 'TextField Action (verify) + Filled-Disabled bank row with logo.'],
    'PassportAttach': ['variant', 'SelectCard', 'Select Card without radio as the answer (no CTA).'],
    'PassportPreview': ['new', null, 'Document preview + Secondary SM / Primary SM.'],
    'Liveness': ['new', null, 'Scan Photo + copy + DL Hint warning + CTA.'],
    'LocationGuide': ['new', null, 'Photo + steps + open-maps select cards.'],
    'HotelChoose': ['new', null, 'Filters + Hotel Offer rail + CTA.'],
    'HotelCard': ['new', null, '“Hotel Offer”: no DL equivalent (MediaCard has no specs row or nights).'],
    'FlightsSelection': ['new', null, 'Filters + Flight Ticket (Full) list + show all.'],
    'SingleChoose': ['variant', 'OptionCard', 'Option Cards (Icon with Action) as one radio group: Ivory cards with a Primary XS tick-02; the chosen card takes Alerts/Surface/Success (Figma 6 Dec 2026). Optional search pill.'],
    'FlightTicketFull': ['variant', 'FlightTicket', 'Version=Full: countries, flags, duration arc, tags, ribbon, airline group, seats, per-traveller price.'],
    'BookingTicket': ['new', null, 'Booking_Ticket (3 statuses: Umrah packages, flight, Rawdah). Train removed in Figma 6 Dec 2026.'],
    'LogosGroup': ['new', null, 'Logos Group + Logo Icons + City Logo badge as code.'],
    'Fld': ['variant', 'TextField', 'Trailing slot (icon button / action button / logo) and floating label.'],
    'SelCard': ['variant', 'SelectCard', 'Figma icon via FigIcon; one label renders as the 16 description line.']
  };
  registry.push(
    { code: 'NusukChat.LogosGroup', lib: '🃏 Cards', file: 'mg7egvNbr2ciMP04Ig2XDl', figma: 'Logos Group · Logo Icons (7 entities) · City Logo (Madinah, Mekkah)', nodes: { 'Logos Group': '70306:7320', 'Logo Icons': '70306:7326', 'City Logo': '70306:7355' }, props: 'items: [{ entity, city? }] · size (32 | 28 | 48)', dl: 'Gradient circles from the Figma fills · inline SVG marks · 4x PNG for raster brand marks' },
    { code: 'NusukChat.Fld', lib: '⌨️ Inputs', file: 'DATayAnynnSQqdJQLAi7DR', figma: 'Input (Type Input, Action · Status Default, Error, Disabled · Filled Off, On)', nodes: { 'Input': '68394:7766', 'Type=Input, Status=Default': '68394:7797', 'Type=Action, Status=Default': '68394:7857' }, props: 'label · placeholder · value · onChange · state · hint · lead · trail · floating · type · inputMode · dir', dl: 'DL classes nk-field / nk-field-box + DL Hint' },
    { code: 'NusukChat.SelCard', lib: '📻 Switches, Checkbox, and Radio', file: 'zhcTb4a0XbF3YeYF9XI6zw', figma: 'Select Card (Active, Selected, Disabled)', nodes: { 'Select Card': '70416:652', 'Status=Active': '70416:655', 'Status=Selected': '70416:657' }, props: 'icon · title · desc · selected · disabled · onClick', dl: 'DL class nk-selcard (3.10: .cnt .ttl .dsc)' },
    { code: 'NusukChat.SingleChoose', figma: 'AI Chat Messages › Style=Single Choose', nodes: { 'Variant': '80626:36740' }, props: 'type · typeIcon · title · options: [{icon | flag, title}] · selected · search? (placeholder; adds the filter pill) · onConfirm(option, i)', dl: 'Question card · DL Option Cards (Icon with Action), Surface/02 Ivory · Alerts/Surface/Success when chosen · DL CTA Primary XS icon-only tick-02 · DL Button Primary MD' },
    { code: 'NusukChat.SearchChoose', figma: 'Search Country / Search City (Single Choose with search)', nodes: { 'Search Country': '80867:23484', 'Search City': '80867:23982' }, props: 'kind: "country"|"city" · any SingleChoose prop (options, selected, search, onConfirm)', dl: 'Search pill: Buttons/Surface/Reject, radius full, 44 high, padding 0/20, Regular/Body/Two + search-01 20 · DL Country Flags 24×18 · DL CTA XS tick-02: Primary when chosen, Secondary otherwise · DL Button Primary MD' },
    { code: 'NusukChat.ScreenClosure', figma: 'Screen closure (Companion visit notes)', nodes: { 'Screen closure': '80852:64821', 'Screen closure icons': '80852:64844' }, props: 'content?: {lead, title, items: [{icon: permit|clock|calendar|person, text}]} · ask?: false | {title, sub, questions[], help} · onAsk(text, i) · onHelp · location · motion', dl: 'Header: _NoticeBar Master, gradient Surface/shade 2 → Surface/Screen BK, radius 18/18/0/0, padding 18/18/48/18, bot 38, Regular/Notes/One Alerts/Text/Reject + Regular/Body/Two · Notes: Surface/01 White, radius 18, padding 26/18/32/18, gap 18, items gap 12, Regular/Body/Two Text/Content, 1px Ivory divider · Ask Nusuk (Proposed): Body 1, Notes 1 Text/Note, DL CTA Secondary XS ×3, DL CTA Secondary MD Icon=Left customer-support' });
  /* Conversation flows (2.12.0): one registry row per _Chat set, nodes = the set and each variant (with the code status where the Figma name differs). */
  var FLOW_DOC = {
    ChatGeneral: ['status: "default" | "updated" | "directional" | "support" | "no-account" · name · service · detail · fields: string[] (support) · editLabel? · continueLabel? · type? · onContinue · onEdit · onSupport · onEditId · onCreate', 'Question shell (Body 20/18/20/18) · DL CTA Primary SM (tick-02, arrow-right-02 mirrored in Arabic, arrow-left-02) · DL CTA Ghost XS + edit-02 · pencil-edit-02 and checkmark-badge-02 Stroke (Figma icons), alert-02', 'The conversation\'s opening and closing lines: data update needed, updated (continue to the service), directional (edit or continue), support, no account. Every flow\'s Conv. closure is this set.'],
    ChatEmail: ['status: "default" | "error" | "filled" | "forgot" | "submitted" | "closure" | "duplicate" · value · error (the backend message) · onConfirm(email) · onForgot · onEdit · closure and duplicate take the ChatGeneral props', 'Question shell · Fld (Input) · DL CTA Ghost XS · DL CTA Primary SM · EditAnswer · mail-01 (Figma icon)', 'Email question: the field, “لا أتذكر البريد الإلكتروني المسجل لدى نسك”, the confirmation and the user\'s “I don\'t remember” answer. Figma\'s duplicate email draws the no-account line.'],
    ChatPassword: ['status: "default" | "filled" | "error" | "submitted" | "closure" · value · onConfirm(password)', 'Question shell · PwBox (Input Type=Password + Strength Meter, DL Checkbox SM, DL Hint) · DL CTA Primary SM · security-password', 'New-password question with the three criteria; Error adds the criteria heading; Submitted confirms.'],
    ChatMobile: ['status: "default" | "error" | "answered" · value · error · onConfirm(number) · onEdit', 'Question shell · DialPicker (country code 115) + Fld · DL CTA Primary SM · smart-phone-01 (Figma icon)', 'Mobile question (country code and number) and the user\'s answer.'],
    ChatDob: ['status: "default" | "error" | "filled" | "answered" | "closure" · value (YYYY-MM-DD) · error · onConfirm(iso, text) · onEdit', 'Question shell · Fld (Input Type=Select, floating label, calendar-04) on the platform date picker · DL CTA Primary SM', 'Date of birth question; the platform date picker fills a Select field.'],
    ChatGender: ['status: "default" | "filled" | "answered" | "closure" · value ("ذكر" | "أنثى") · error · onConfirm(value) · onEdit', 'Question shell · SelCard ×2 (haji, hijab) · DL CTA Primary SM', 'Gender question on two Select Cards.'],
    ChatName: ['status: "default" | "error" | "filled" | "answered" | "closure" · value · error · onConfirm(name) · onEdit', 'Question shell · Fld (Input) · DL CTA Primary SM', 'Full-name question.'],
    ChatGccId: ['status: "default" | "error" | "filled" | "answered" | "closure" · value · error · onConfirm(id) · onEdit', 'Question shell · Fld (Input, digits, LTR) · DL CTA Primary SM', 'National ID question (Figma set _Chat GCC ID; its Filled and Error variants are swapped).'],
    ChatPassportNumber: ['status: "default" | "error" | "filled" | "answered" | "closure" · value · error · onConfirm(number) · onScan · onEdit', 'Question shell · Fld (Input Type=Action) + DL CTA Secondary SM icon-only camera-02 · DL CTA Primary SM', 'Passport number with the camera scan.'],
    ChatVisaBorder: ['status: "default" | "error" | "filled" | "answered" | "closure" · kind ("visa" | "border") · value · lock? (the other card disabled) · error · onConfirm({kind, number, text}) · onEdit', 'Question shell · SelCard ×2 (audit-01, airplane-landing-02) · Fld · DL CTA Primary SM', 'Visa or border number: two cards, then «رقم %s».'],
    ChatTravelDocument: ['status: "document" | "number" | "failed" | "answered" | "verified" | "no-account" · invalid? (open with the error) · variant? (the Figma variant for data-figma: "document-chosen", "document-filled", "number-error", "number-filled") · doc ("passport" | "gcc") · docNumber · kind ("visa" | "border") · value · lock? · error · onConfirm · onBack · onScan · onEdit', 'Question shell · SelCard ×2 (passport-01, identity-card Figma icon; then audit-01, airplane-landing-02) · Fld + camera · description row with DL CTA Secondary XS icon-only arrow-left-02 · DL CTA Primary SM', 'Travel document in two steps (Figma: the second set named _Chat Visa-Border): the document and its number, then the visa or border number; failed, merged account and no account.'],
    ChatBankDetails: ['status: "default" | "error" | "filled" | "answered" | "closure" · name · iban · bank? · bankIcon? · verified? · error (holder name) · ibanError · onConfirm({name, iban, text}) · onEdit', 'Question shell · Fld ×2 (Input, Input Type=Action with DL CTA Secondary SM «تحقّق», Fate on error) · Fld Type=with logo (disabled) · DL CTA Primary SM', 'Refund bank details: holder, IBAN with verify, then the bank.'],
    ChatEmailOtp: ['status: "default" | "error" | "failed" | "submitted" | "closure" · to · code · seconds (59) · resendSeconds · length (4) · error · onConfirm(code) · onEditTo · onResend', 'Question shell · DL CTA Secondary XS «تعديل» · OTP boxes (62) · DL Hint · DL ResendTimer (Off / On) · DL CTA Primary SM · mail-at-sign-02 (Figma icon)', 'Email code: the address with edit, four boxes, the resend timer; failed and confirmed lines. Figma\'s Filled variant is the failure line.'],
    ChatPhoneOtp: ['status: "default" | "error" | "filled" | "failed" | "submitted" | "closure" · to · code · seconds (59) · resendSeconds · length (4) · error · onConfirm(code) · onEditTo · onResend', 'Question shell · DL CTA Secondary XS «تعديل» · OTP boxes (62) · DL Hint · DL ResendTimer (Off / On) · DL CTA Primary SM · sms-code (Figma icon)', 'SMS code, as ChatEmailOtp; Figma draws its Failed line with the email icon.'],
    ChatNationality: ['status: "default" | "filled" | "answered" · value (a FLAGS code, e.g. "ma") · error · onConfirm(code, name) · onEdit', 'Question shell · 44 pill (Buttons/Surface/Reject = Surface/02 Ivory, radius full) with earth (Figma icon), DL Country Flags 24 × 18, search-01, cancel-01 · search list · DL CTA Primary SM', 'Nationality: the pill opens the search; the chosen country shows its flag with remove. Figma\'s Add More and Two Added are hidden variants, not coded.'],
    ChatIdentity: ['status: "default" | "error" | "submitted" | "no-account" | "support" · error · onDone · no-account and support take the ChatGeneral props', 'Question shell · Scan Photo (86 in 134) · Body 1 · DL Hint Warning · DL CTA Primary SM arrow-right-02 · user-id-verification (Figma icon)', 'Live face scan: start, retry after a failed scan, confirmed; no account and support lines.'],
    ChatPersonalPhoto: ['status: "default" | "error" | "submitted" | "no-account" | "support" · error · onPick(url)', 'Question shell · Scan Photo · Body 1 · DL Hint Warning · DL CTA Primary SM arrow-right-02 (opens the picker) · user-id-verification (Figma icon)', 'Personal photo upload with the same frame and states as ChatIdentity.'],
    ChatDocumentOcr: ['status: "default" | "error" | "filled" | "answered" | "failed" | "closure" · src · value? (answer text) · error · onPick(file) · onConfirm(src) · onEdit', 'Question shell · SelCard ×2 (camera-02, image-02) · DL Hint error · preview + DL CTA Secondary SM «تعديل» / Primary SM', 'Passport photo for OCR: capture or attach, the preview, and the not-found line.'],
    ChatNafath: ['status: "default" | "citizen" | "visitor" | "id" | "id-error" | "code" | "code-failed" | "verified" | "verified-edit" | "closure" · id · code · error · onNafath · onSkip · onConfirm(id) · onBack · onEditId · onOpenApp · onResend · onEdit', 'Question shell (type row with the Saudi flag) · NafathAnswer · SkipNafath (Ghost XS) · Fld · Nafath Number (Radius/MD, 18 / 12, Hero 48, --nkc-nafath / Surface/05 Smoke) · DL CTA Primary MD with the Nafath mark · DL CTA Primary SM', 'Nafath: citizen or resident, the ID, the request code with “open Nafath”, a failed request with resend, verified.']
  };
  Object.keys(FLOW_SETS).forEach(function (k) {
    var f = FLOW_SETS[k], nodes = {}; nodes[f.name] = f.set;
    Object.keys(f.v).forEach(function (st) { var nm = f.v[st][1]; nodes['Status=' + nm + (nm.toLowerCase() === st ? '' : ' (code: ' + st + ')')] = f.v[st][0]; });
    registry.push({ code: 'NusukChat.' + k, figma: f.name, nodes: nodes, props: FLOW_DOC[k][0], dl: FLOW_DOC[k][1] });
    DL_STATUS[k] = ['new', null, 'Conversation flow · ' + FLOW_DOC[k][2]];
  });
  registry.forEach(function (r) { var k = r.code.replace('NusukChat.', ''), d = DL_STATUS[k] || ['new', null, '']; r.status = d[0]; r.dlTarget = d[1]; r.dlNote = d[2]; });

  window.NusukChat = { version: '2.13.0', ChatGeneral: ChatGeneral, ChatEmail: ChatEmail, ChatPassword: ChatPassword, ChatMobile: ChatMobile, ChatDob: ChatDob, ChatGender: ChatGender, ChatName: ChatName, ChatGccId: ChatGccId, ChatPassportNumber: ChatPassportNumber, ChatVisaBorder: ChatVisaBorder, ChatTravelDocument: ChatTravelDocument, ChatBankDetails: ChatBankDetails, ChatEmailOtp: ChatEmailOtp, ChatPhoneOtp: ChatPhoneOtp, ChatNationality: ChatNationality, ChatIdentity: ChatIdentity, ChatPersonalPhoto: ChatPersonalPhoto, ChatDocumentOcr: ChatDocumentOcr, ChatNafath: ChatNafath, FLOW_SETS: FLOW_SETS, FLOW_COPY_FIXES: FLOW_COPY_FIXES, DialPicker: DialPicker, PwBox: PwBox, setLang: function (l) { LANG.v = l === 'en' ? 'en' : 'ar'; }, lang: function () { return LANG.v; }, DL_STATUS: DL_STATUS, LocationGuide: LocationGuide, HotelChoose: HotelChoose, HotelCard: HotelCard, FlightsSelection: FlightsSelection, SingleChoose: SingleChoose, SearchChoose: SearchChoose, SEARCH_COUNTRY: SEARCH_COUNTRY, SEARCH_CITY: SEARCH_CITY, ScreenClosure: ScreenClosure, VISIT_NOTES: VISIT_NOTES, CLOSURE_ICONS: CLOSURE_ICONS, CHOICES: CHOICES, FlightTicketFull: FlightTicketFull, BookingTicket: BookingTicket, LogoIcon: LogoIcon, LogosGroup: LogosGroup, LOGO: LOGO, Filters: Filters, HOTELS: HOTELS, FLIGHTS: FLIGHTS, BOOKING: BOOKING, setAssetBase: function (b) { ASSET_BASE.v = b || ''; }, PasswordField: PasswordField, MobileField: MobileField, GenderField: GenderField, PassportNumber: PassportNumber, BorderNumber: BorderNumber, IbanField: IbanField, PassportAttach: PassportAttach, PassportPreview: PassportPreview, Liveness: Liveness, Fld: Fld, SelCard: SelCard, FigIcon: FigIcon, FIG_ICONS: FIG_ICONS, setLocation: function (l) { C_LOC.value = l; }, BotNote: BotNote, Flag: Flag, NafathAnswer: NafathAnswer, SkipNafath: SkipNafath, NationalitySearch: NationalitySearch, AddedNationalities: AddedNationalities, NationalityRow: NationalityRow, Otp: Otp, PackageCard: PackageCard, Packages: Packages, PACKAGES: PACKAGES, FLAGS: FLAGS, EYE_NODES: EYE_NODES, EyeEngine: EyeEngine, file: FILE, Bot: Bot, Bilal: Bot, BilalNote: BotNote, CHARACTER: CHARACTER, Avatar: Avatar, Trail: Trail, Actions: Actions, Message: Message, Text: Text, Voice: Voice, Chips: Chips, Mixed: Mixed, Closure: Closure, EXPR: EXPR, BODY_TYPES: Object.keys(BODY), NOTE_DL: NOTE_DL, Badge: Badge, BADGE: BADGE, Alert: Alert, ErrorMsg: ErrorMsg, GeneralError: GeneralError, Loading: Loading, Question: Question, Days: Days, DaysAnswer: DaysAnswer, Slots: Slots, SlotsAnswer: SlotsAnswer, TabBar: TabBar, Svg: Svg, registry: registry, TAB_NODES: TAB_NODES };
})();
