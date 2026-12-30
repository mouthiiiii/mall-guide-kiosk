// 畫面上 QR code 指向的網址：展示版用 hash 路由，其餘用一般路由。
export function siteUrl(path = '/') {
  const base = location.href.split('#')[0]
  return import.meta.env.VITE_DEMO === 'true' ? `${base}#${path}` : `${location.origin}${path}`
}
