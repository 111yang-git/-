// 站点收录数据：外部网页（跳外链）+ AI 示例（站内预览）
import { minimal } from './aiPages/minimal.js'
import { fashion } from './aiPages/fashion.js'
import { tech } from './aiPages/tech.js'
import { retro } from './aiPages/retro.js'
import { cute } from './aiPages/cute.js'
import { business } from './aiPages/business.js'
import { dark } from './aiPages/dark.js'
import { illustration } from './aiPages/illustration.js'

// 外部网页：真实品牌站点。按需求决定：不做站内预览，点击直接跳外链
// coverUrl 为本地采集的首屏缩略预览图（public/thumbs），采集失败时留空由前端降级展示
export const externalSites = [
  { id: 'ext-muji', categoryId: 'minimal', name: 'MUJI 无印良品', desc: '克制的留白与极简陈列，日式简约的代表', url: 'https://www.muji.com.cn', tags: ['日式', '留白'], coverUrl: '/thumbs/ext-muji.jpg' },
  { id: 'ext-ikea', categoryId: 'minimal', name: '宜家 IKEA', desc: '大图加简洁排版，北欧实用主义', url: 'https://www.ikea.cn', tags: ['北欧', '家居'], coverUrl: '/thumbs/ext-ikea.jpg' },
  { id: 'ext-vogue', categoryId: 'fashion', name: 'VOGUE 中国', desc: '杂志式大图排版，时装编辑美学', url: 'https://www.vogue.com.cn', tags: ['杂志', '时装'], coverUrl: '/thumbs/ext-vogue.jpg' },
  { id: 'ext-gucci', categoryId: 'fashion', name: 'GUCCI', desc: '高饱和视觉与奢华质感，品牌叙事感强', url: 'https://www.gucci.com', tags: ['奢侈品', '大图'], coverUrl: '/thumbs/ext-gucci.jpg' },
  { id: 'ext-mi', categoryId: 'tech', name: '小米', desc: '产品大图加参数展示，电商科技感', url: 'https://www.mi.com', tags: ['产品', '电商'], coverUrl: '/thumbs/ext-mi.jpg' },
  { id: 'ext-nvidia', categoryId: 'tech', name: 'NVIDIA', desc: '深色主题与动效数据，硬核科技感', url: 'https://www.nvidia.cn', tags: ['深色', '数据'], coverUrl: '/thumbs/ext-nvidia.jpg' },
  { id: 'ext-analogue', categoryId: 'retro', name: 'Analogue', desc: '复古游戏机品牌，怀旧像素与胶片气质', url: 'https://www.analogue.co', tags: ['像素', '游戏'], coverUrl: '/thumbs/ext-analogue.jpg' },
  { id: 'ext-muzen', categoryId: 'retro', name: '猫王收音机', desc: '复古收音机品牌，暖调怀旧质感', url: 'https://www.muzenaudio.com', tags: ['国货', '怀旧'], coverUrl: '/thumbs/ext-muzen.jpg' },
  { id: 'ext-sanrio', categoryId: 'cute', name: '三丽鸥', desc: '粉嫩配色与圆润图形，治愈系可爱', url: 'https://www.sanrio.com.cn', tags: ['粉嫩', 'IP'], coverUrl: '/thumbs/ext-sanrio.jpg' },
  { id: 'ext-popmart', categoryId: 'cute', name: '泡泡玛特', desc: '潮玩盲盒品牌，明快活泼的视觉', url: 'https://www.popmart.com', tags: ['潮玩', '明快'], coverUrl: '/thumbs/ext-popmart.jpg' },
  { id: 'ext-alibaba', categoryId: 'business', name: '阿里巴巴集团', desc: '集团官网，稳重专业的企业形象', url: 'https://www.alibaba.com', tags: ['集团', '稳重'], coverUrl: '/thumbs/ext-alibaba.jpg' },
  { id: 'ext-huawei', categoryId: 'business', name: '华为', desc: '大气的企业官网，科技与商务平衡', url: 'https://www.huawei.com/cn/', tags: ['企业', '大气'], coverUrl: '/thumbs/ext-huawei.jpg' },
  { id: 'ext-spotify', categoryId: 'dark', name: 'Spotify', desc: '暗色底加荧光绿点缀，氛围感标杆', url: 'https://www.spotify.com', tags: ['音乐', '荧光'], coverUrl: '/thumbs/ext-spotify.jpg' },
  { id: 'ext-tesla', categoryId: 'dark', name: '特斯拉', desc: '大面积暗色背景，产品为唯一主角', url: 'https://www.tesla.cn', tags: ['汽车', '暗色'], coverUrl: '/thumbs/ext-tesla.jpg' },
  { id: 'ext-dropbox', categoryId: 'illustration', name: 'Dropbox', desc: '手绘插画与几何图形，品牌插画风', url: 'https://www.dropbox.com', tags: ['手绘', '几何'], coverUrl: '/thumbs/ext-dropbox.jpg' },
  { id: 'ext-mailchimp', categoryId: 'illustration', name: 'Mailchimp', desc: '插画吉祥物贯穿全站，活泼的品牌感', url: 'https://mailchimp.com', tags: ['吉祥物', '活泼'], coverUrl: '/thumbs/ext-mailchimp.jpg' }
]

// AI 示例网页：系统按各风格预生成的单文件页面（M2 起可在后台批量生成）
export const aiSamples = [
  { id: 'ai-minimal', categoryId: 'minimal', ...minimal },
  { id: 'ai-fashion', categoryId: 'fashion', ...fashion },
  { id: 'ai-tech', categoryId: 'tech', ...tech },
  { id: 'ai-retro', categoryId: 'retro', ...retro },
  { id: 'ai-cute', categoryId: 'cute', ...cute },
  { id: 'ai-business', categoryId: 'business', ...business },
  { id: 'ai-dark', categoryId: 'dark', ...dark },
  { id: 'ai-illustration', categoryId: 'illustration', ...illustration }
]

// 按分类取两类内容
export function getSitesByCategory(categoryId) {
  return {
    externals: externalSites.filter((s) => s.categoryId === categoryId),
    aiSamples: aiSamples.filter((s) => s.categoryId === categoryId)
  }
}

// 按 id 取单个 AI 示例
export function getSample(id) {
  return aiSamples.find((s) => s.id === id)
}
