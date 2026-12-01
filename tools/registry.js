// 工具注册表：新增工具 = 在此加一条 + 新建对应工具目录/页面。
// i18n：nameI18nKey/descI18nKey/tagsI18nKey 是英文键（assets/i18n.js SHARED_DICT），中文 = 各字段本身。
export const TOOLS = [
  {
    id: 'ffmpeg',
    name: 'FFmpeg 视频工具',
    description: '浏览器里视频转 GIF、压缩视频、提取音频，基于 ffmpeg.wasm。',
    href: './tools/ffmpeg/index.html',
    icon: '🎬',
    tags: ['ffmpeg.wasm', '视频', 'GIF', '音频'],
    nameI18nKey: 'tool.ffmpeg.name',
    descI18nKey: 'tool.ffmpeg.desc',
    tagsI18nKey: 'tool.ffmpeg.tags'
  },
  {
    id: 'image',
    name: '图片压缩与格式转换',
    description: '本地压缩 PNG/JPG/WebP，互转格式，不上传图片。',
    href: './tools/image/index.html',
    icon: '🖼️',
    tags: ['Canvas', 'PNG', 'JPG', 'WebP'],
    nameI18nKey: 'tool.image.name',
    descI18nKey: 'tool.image.desc',
    tagsI18nKey: 'tool.image.tags'
  },
  {
    id: 'sqlite',
    name: 'SQLite Playground',
    description: '在线写 SQL、建表、导入 CSV 查询，导出 CSV/JSON；支持 OPFS 持久化。',
    href: './tools/sqlite/index.html',
    icon: '🗄️',
    tags: ['sqlite-wasm', 'SQL', 'CSV', 'JSON', 'OPFS'],
    nameI18nKey: 'tool.sqlite.name',
    descI18nKey: 'tool.sqlite.desc',
    tagsI18nKey: 'tool.sqlite.tags'
  },
  {
    id: 'jq',
    name: 'jq 演练场',
    description: '浏览器里跑 jq 表达式：JSON 实时求值、语法高亮、错误定位。',
    href: './tools/jq/index.html',
    icon: '🧩',
    tags: ['jq.wasm', 'JSON', '实时求值'],
    nameI18nKey: 'tool.jq.name',
    descI18nKey: 'tool.jq.desc',
    tagsI18nKey: 'tool.jq.tags'
  },
  {
    id: 'graphviz',
    name: 'Graphviz 画图',
    description: 'DOT 实时渲染 SVG，中文标签可用，语法错误提示，SVG 可下载。',
    href: './tools/graphviz/index.html',
    icon: '🕸️',
    tags: ['viz.js', 'DOT', 'SVG'],
    nameI18nKey: 'tool.graphviz.name',
    descI18nKey: 'tool.graphviz.desc',
    tagsI18nKey: 'tool.graphviz.tags'
  },
  {
    id: 'image-pro',
    name: '高级图片工具',
    description: 'ImageMagick wasm 引擎：裁剪、旋转、边框、格式互转、批量与色彩处理。',
    href: './tools/image-pro/index.html',
    icon: '🎨',
    tags: ['ImageMagick', 'wasm', '裁剪', '批量'],
    nameI18nKey: 'tool.imagepro.name',
    descI18nKey: 'tool.imagepro.desc',
    tagsI18nKey: 'tool.imagepro.tags'
  },
  {
    id: 'pandoc',
    name: '文档转换',
    description: 'Markdown ↔ HTML / Docx 互转，标题/表格/代码块/列表全保留。',
    href: './tools/pandoc/index.html',
    icon: '📄',
    tags: ['Markdown', 'HTML', 'Docx', '转换'],
    nameI18nKey: 'tool.pandoc.name',
    descI18nKey: 'tool.pandoc.desc',
    tagsI18nKey: 'tool.pandoc.tags'
  },
  {
    id: 'qrcode',
    name: '二维码 / 条码',
    description: '生成二维码与 Code128 条码（PNG 下载），拖入图片即可识别内容与码制。',
    href: './tools/qrcode/index.html',
    icon: '🔳',
    tags: ['QR', 'Code128', 'zxing', '识别'],
    nameI18nKey: 'tool.qrcode.name',
    descI18nKey: 'tool.qrcode.desc',
    tagsI18nKey: 'tool.qrcode.tags'
  },
  {
    id: 'regex',
    name: '正则可视化',
    description: '匹配高亮 + 捕获组标注 + 分组树 + 铁路图，写正则不再靠猜。',
    href: './tools/regex/index.html',
    icon: '🔍',
    tags: ['RegExp', '高亮', '铁路图', '分组树'],
    nameI18nKey: 'tool.regex.name',
    descI18nKey: 'tool.regex.desc',
    tagsI18nKey: 'tool.regex.tags'
  },
  {
    id: 'local-start',
    name: '本地一键启动说明',
    description: '为什么双击打不开？Windows 一条命令启动本地服务器，离线可用。',
    href: './tools/local-start/index.html',
    icon: '📖',
    tags: ['启动', 'file://', '静态服务器'],
    nameI18nKey: 'tool.localstart.name',
    descI18nKey: 'tool.localstart.desc',
    tagsI18nKey: 'tool.localstart.tags'
  }
];
