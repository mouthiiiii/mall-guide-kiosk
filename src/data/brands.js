// 展示用的虛構品牌資料，與任何真實品牌無關。
import { brandCover, productImage } from './brandArt.js'

// [編號, 風格, 分類顯示文字, 分類 key, 封面圖形, 介紹, 商品 [名稱, 圖形]]
const SOURCE = [
  [1, '通勤服飾', '女士/男士', ['women', 'men'], 'top', '以日常通勤為出發點，選用好整理的布料與俐落剪裁，讓每天出門前的搭配更簡單。色系以中性色為主，單品之間可以自由混搭。', [['素面短袖上衣', 'top'], ['寬版襯衫', 'top'], ['直筒洋裝', 'dress'], ['托特包', 'bag'], ['休閒鞋', 'shoe'], ['針織圍巾', 'scarf']]],
  [2, '皮革包款', '女士', ['women'], 'bag', '專注在小巧實用的包款，從隨身小包到可以放進筆電的大包都有。內袋分隔清楚，適合需要整理隨身物品的人。', [['手提肩背兩用包', 'bag'], ['迷你方包', 'bag'], ['大容量托特包', 'bag'], ['水桶包', 'bag'], ['長夾', 'bag'], ['披肩', 'scarf']]],
  [3, '運動休閒', '女士/男士', ['women', 'men'], 'shoe', '為散步、慢跑與週末出遊設計，重視透氣與活動舒適度，也能直接穿去上班。', [['輕量慢跑鞋', 'shoe'], ['日常休閒鞋', 'shoe'], ['排汗上衣', 'top'], ['連帽外套', 'top'], ['運動背包', 'bag'], ['水壺', 'bottle']]],
  [4, '洋裝與配件', '女士', ['women'], 'dress', '每季推出少量款式，著重版型與細節。介紹卡會附上搭配建議，方便顧客在現場快速挑選。', [['無袖洋裝', 'dress'], ['長袖洋裝', 'dress'], ['百褶洋裝', 'dress'], ['絲質領巾', 'scarf'], ['晚宴小包', 'bag'], ['低跟鞋', 'shoe']]],
  [5, '經典外套', '男士', ['men'], 'top', '以四季都能穿的外套為主力，提供多種長度與厚度，適合注重耐穿與實用的顧客。', [['短版外套', 'top'], ['長版大衣', 'top'], ['工裝襯衫', 'top'], ['格紋圍巾', 'scarf'], ['公事包', 'bag'], ['德比鞋', 'shoe']]],
  [6, '童裝', '兒童', ['kids'], 'top', '舒適、好洗、好活動是設計重點，尺寸涵蓋學齡前到國小階段。', [['印花上衣', 'top'], ['小洋裝', 'dress'], ['魔鬼氈童鞋', 'shoe'], ['小背包', 'bag'], ['保暖圍巾', 'scarf'], ['安撫玩偶', 'toy']]],
  [7, '玩具與禮物', '兒童', ['kids'], 'toy', '從布偶到桌上擺飾，適合當作生日或節慶的小禮物，現場可以試玩部分展示品。', [['小熊布偶', 'toy'], ['兔子布偶', 'toy'], ['造型水杯', 'cup'], ['收納袋', 'bag'], ['夜燈', 'lamp'], ['兒童椅', 'chair']]],
  [8, '生鮮選品', '超市', ['market'], 'bottle', '挑選日常料理會用到的食材與飲品，並提供簡單的搭配建議。', [['果汁', 'bottle'], ['調味醬', 'bottle'], ['冷萃咖啡', 'bottle'], ['馬克杯', 'cup'], ['購物袋', 'bag'], ['隨行杯', 'cup']]],
  [9, '保養與香氛', '美妝保養/香水香氛', ['beauty', 'fragrance'], 'bottle', '以溫和、清爽的使用感為主，香氣分為木質、柑橘與花香三個系列，現場提供試聞。', [['保濕化妝水', 'bottle'], ['精華液', 'bottle'], ['柑橘淡香水', 'bottle'], ['木質淡香水', 'bottle'], ['香氛蠟燭', 'cup'], ['旅行收納包', 'bag']]],
  [10, '生活家電', '3C家電', ['electronics'], 'lamp', '外型簡單、容易操作的小家電，適合小坪數空間使用。', [['桌燈', 'lamp'], ['立燈', 'lamp'], ['咖啡壺', 'cup'], ['快煮壺', 'bottle'], ['夜燈', 'lamp'], ['加濕器', 'bottle']]],
  [11, '居家選物', 'LIFESTYLE', ['lifestyle'], 'chair', '集合椅子、燈具與餐桌器皿，讓居家空間用少少幾件就能換個樣子。', [['單椅', 'chair'], ['餐椅', 'chair'], ['檯燈', 'lamp'], ['陶杯', 'cup'], ['玻璃瓶', 'bottle'], ['桌上擺飾', 'toy']]],
  [12, '餐桌器皿', 'LIFESTYLE', ['lifestyle'], 'cup', '耐用又好收納的杯具與器皿，適合每天使用，也適合送禮。', [['馬克杯', 'cup'], ['高腳杯', 'cup'], ['水瓶', 'bottle'], ['油醋瓶', 'bottle'], ['餐袋', 'bag'], ['吧檯椅', 'chair']]],
]

export const CATEGORY_KEYS = ['women', 'men', 'kids', 'market', 'beauty', 'fragrance', 'electronics', 'lifestyle']

export const brands = SOURCE.map(([no, style, type, categories, kind, intro, products]) => ({
  name: `示範品牌 ${String(no).padStart(2, '0')}｜${style}`,
  type,
  categories,
  intro,
  image: brandCover(no, kind),
  product: products.map(([name, k], i) => ({ name, image: productImage(no, i, k) })),
}))

// 品牌名稱 → 品牌資料
export const brandByName = Object.fromEntries(brands.map((b) => [b.name, b]))

// 分類 key → 品牌名稱清單
export const brandsByCategory = Object.fromEntries(
  CATEGORY_KEYS.map((key) => [key, brands.filter((b) => b.categories.includes(key)).map((b) => b.name)]),
)
