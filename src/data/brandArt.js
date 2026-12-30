// 品牌與商品的示意圖：用程式畫的簡單圖形，不使用任何真實品牌的 logo 或商品照片。
const PALETTE = [
  ['#67D5D9', '#D5F3F4'],
  ['#E88F6D', '#FBE0D2'],
  ['#7C8FD6', '#DEE3F7'],
  ['#D9A93B', '#FFF0C9'],
  ['#6FAE86', '#DCF0E2'],
  ['#C07FB0', '#F3E0EE'],
]

// 200 × 200 畫布上的商品圖形
const SHAPES = {
  bag: '<path d="M50 80h100l12 85H38z"/><path d="M72 80V62c0-38 56-38 56 0v18" fill="none" stroke-width="9"/>',
  top: '<path d="M70 40L28 62l16 38 18-8v72h76V92l18 8 16-38-42-22c-8 20-52 20-60 0z"/>',
  dress: '<path d="M78 34c4 20 40 20 44 0l10 46-12 18 34 70H46l34-70-12-18z"/>',
  shoe: '<path d="M34 74c20 14 34 10 44-8l38 42c14 12 50 8 54 30v14H34z"/>',
  scarf: '<path d="M60 40h80v28H60zM70 68h30v96H70zM106 68h26v70h-26z"/>',
  toy: '<circle cx="100" cy="76" r="36"/><circle cx="70" cy="44" r="15"/><circle cx="130" cy="44" r="15"/><path d="M66 112h68l10 56H56z"/>',
  bottle: '<path d="M84 34h32v28H84zM70 62h60a8 8 0 0 1 8 8v92H62V70a8 8 0 0 1 8-8z"/>',
  cup: '<path d="M54 58h80v56a40 40 0 0 1-80 0zM60 160h68v10H60z"/><path d="M134 72c34-6 34 44 0 40" fill="none" stroke-width="9"/>',
  chair: '<path d="M62 34h76v66H62zM52 100h96v18H52zM58 118h12v50H58zM130 118h12v50h-12z"/>',
  lamp: '<path d="M72 36h56l24 62H48zM95 98h10v58h-10zM68 156h64v12H68z"/>',
}

const svgUrl = (svg) => `data:image/svg+xml,${encodeURIComponent(svg)}`

const shape = (kind, color) => `<g fill="${color}" stroke="${color}">${SHAPES[kind]}</g>`

export function brandCover(no, kind) {
  const [main, light] = PALETTE[no % PALETTE.length]
  return svgUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1840" height="1080" viewBox="0 0 1840 1080">
      <rect width="1840" height="1080" fill="${light}"/>
      <circle cx="1330" cy="540" r="400" fill="#fff" opacity=".6"/>
      <g transform="translate(1030 240) scale(3)">${shape(kind, main)}</g>
      <text x="170" y="510" font-family="sans-serif" font-size="96" letter-spacing="14" fill="#555">BRAND</text>
      <text x="160" y="730" font-family="sans-serif" font-size="230" font-weight="700" fill="${main}">${String(no).padStart(2, '0')}</text>
    </svg>`,
  )
}

export function productImage(no, index, kind) {
  const [main, light] = PALETTE[(no + index) % PALETTE.length]
  return svgUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 200 200">
      <rect width="200" height="200" fill="${light}"/>${shape(kind, main)}
    </svg>`,
  )
}
