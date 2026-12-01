// 工具注册表：新增工具 = 在此加一条 + 新建对应工具目录/页面。
export const TOOLS = [
  {
    id: 'ffmpeg',
    name: 'FFmpeg 视频工具',
    description: '浏览器里视频转 GIF、压缩视频、提取音频，基于 ffmpeg.wasm。',
    href: './tools/ffmpeg/index.html',
    icon: '🎬',
    tags: ['ffmpeg.wasm', '视频', 'GIF', '音频']
  },
  {
    id: 'image',
    name: '图片压缩与格式转换',
    description: '本地压缩 PNG/JPG/WebP，互转格式，不上传图片。',
    href: './tools/image/index.html',
    icon: '🖼️',
    tags: ['Canvas', 'PNG', 'JPG', 'WebP']
  },
  {
    id: 'sqlite',
    name: 'SQLite Playground',
    description: '在线写 SQL、建表、导入 CSV 查询，导出 CSV/JSON；支持 OPFS 持久化。',
    href: './tools/sqlite/index.html',
    icon: '🗄️',
    tags: ['sqlite-wasm', 'SQL', 'CSV', 'JSON', 'OPFS']
  },
  {
    id: 'jq',
    name: 'jq 演练场',
    description: '浏览器里跑 jq 表达式：JSON 实时求值、语法高亮、错误定位。',
    href: './tools/jq/index.html',
    icon: '🧩',
    tags: ['jq.wasm', 'JSON', '实时求值']
  },
  {
    id: 'graphviz',
    name: 'Graphviz 画图',
    description: 'DOT 实时渲染 SVG，中文标签可用，语法错误提示，SVG 可下载。',
    href: './tools/graphviz/index.html',
    icon: '🕸️',
    tags: ['viz.js', 'DOT', 'SVG']
  },
  {
    id: 'image-pro',
    name: '高级图片工具',
    description: '裁剪、旋转、加边框、PNG/JPG/WebP 互转，多文件批量本地处理。',
    href: './tools/image-pro/index.html',
    icon: '🖼️',
    tags: ['ImageMagick', 'Canvas', '裁剪', '批量']
  },
  {
    id: 'local-start',
    name: '本地一键启动说明',
    description: '为什么双击打不开？Windows 一条命令启动本地服务器，离线可用。',
    href: './tools/local-start/index.html',
    icon: '📖',
    tags: ['启动', 'file://', '静态服务器']
  }
];
