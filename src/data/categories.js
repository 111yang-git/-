// 分类数据：首期 8 个风格（不超过 10 个）
// palette 用于封面渐变与分类横幅：from/to 为渐变两端色，text 为渐变上的文字色
export const categories = [
  { id: 'minimal', name: '简约风', en: 'Minimal', desc: '留白多、克制的配色与排版', palette: { from: '#f5f4f0', to: '#d5d1c7', text: '#3f3d38' } },
  { id: 'fashion', name: '时尚风', en: 'Fashion', desc: '杂志感、大图、高级感', palette: { from: '#e8d5c4', to: '#b98e6e', text: '#3c2a1c' } },
  { id: 'tech', name: '科技风', en: 'Tech', desc: '深色、渐变、动效、数据感', palette: { from: '#0f1726', to: '#2b4a75', text: '#cfe0ff' } },
  { id: 'retro', name: '复古风', en: 'Retro', desc: '复古配色、胶片与怀旧质感', palette: { from: '#e9d3a3', to: '#b0723a', text: '#43290f' } },
  { id: 'cute', name: '可爱风', en: 'Cute', desc: '圆角、插画、明亮色彩', palette: { from: '#ffd9e3', to: '#ff9db8', text: '#702f47' } },
  { id: 'business', name: '商务风', en: 'Business', desc: '稳重、专业、企业官网感', palette: { from: '#e3e9f1', to: '#94acc9', text: '#26344a' } },
  { id: 'dark', name: '暗黑风', en: 'Dark', desc: '暗色主题、氛围感强', palette: { from: '#17171c', to: '#3d2f4d', text: '#d8cfe4' } },
  { id: 'illustration', name: '插画风', en: 'Illustration', desc: '大量插画与图形元素', palette: { from: '#ffedb8', to: '#f8a94f', text: '#5c3a12' } }
]

// 按 id 查找分类
export function getCategory(id) {
  return categories.find((c) => c.id === id)
}
