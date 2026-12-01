// 图片压缩与格式转换：i18n 字典模块化追加（页面逻辑在原 app.js 中，本文件仅追加字典与动态文案钩子）。
// 动态生成的文案（进度/表格/日志）在英文模式下保持中文短语计数形式可接受；静态界面文案全量覆盖。
const DICT = {
  zh: {},
  en: {
    'common.back': 'Home',
    'img.title': 'Image Compress & Convert',
    'img.desc': 'Convert between PNG / JPG / WebP with quality, scaling and shrink-only options — all done locally in the browser.',
    'img.badge': '● Files never leave the browser',
    'img.step1': '1. Choose images',
    'img.dropStrong': 'Click to choose images, or drop them here',
    'img.dropSub': 'Multi-select supported; PNG / JPG / WebP / GIF / BMP and any browser-decodable image',
    'img.clearFiles': 'Clear files',
    'img.origDims': 'Original size',
    'img.origSize': 'Original bytes',
    'img.step2': '2. Output parameters',
    'img.targetFormat': 'Target format',
    'img.fmtWebp': 'WebP (recommended, supports quality compression)',
    'img.fmtJpg': 'JPG (no alpha; transparent areas filled white)',
    'img.fmtPng': 'PNG (lossless, quality ignored)',
    'img.qualityLabel': 'Quality ',
    'img.qualityNote': ' (PNG ignores it; effective for WebP/JPG)',
    'img.maxW': 'Max width (px, empty = no limit)',
    'img.maxH': 'Max height (px, empty = no limit)',
    'img.noUpscale': ' Shrink only, never upscale (recommended)',
    'img.run': 'Start processing',
    'img.step3': '3. Results',
    'img.dims': 'Dimensions',
    'img.after': 'After',
    'img.ratio': 'Ratio',
    'common.download': 'Download',
    'img.downloadAll': 'Download all (one by one)',
    'img.implementNote': 'Implementation: native Canvas (createImageBitmap + canvas.toBlob), no wasm, no external dependencies, no network requests. If file:// is blocked, use a local static server.'
  }
};
window.__PAGE_I18N__ = DICT;
window.dispatchEvent(new CustomEvent('wb:page-dict'));
