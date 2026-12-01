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
    description: '在线写 SQL、建表、导入 CSV 查询，导出 CSV/JSON。',
    href: './tools/sqlite/index.html',
    icon: '🗄️',
    tags: ['sqlite-wasm', 'SQL', 'CSV', 'JSON']
  }
];
