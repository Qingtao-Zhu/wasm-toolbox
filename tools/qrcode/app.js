// 二维码 / 条码工具：本地生成（qrcode + bwip-js）与识别（@zxing/library），全部本地打包，无 CDN。
import { QRCode, bwipjs, MultiFormatReader, HybridBinarizer, BinaryBitmap, RGBLuminanceSource, BarcodeFormat, DecodeHintType } from './vendor/qr-bundle.mjs';

const $ = (id) => document.getElementById(id);
const els = {
  badge: $('engine-badge'),
  tabQrcode: $('tab-qrcode'),
  tabCode128: $('tab-code128'),
  genInput: $('gen-input'),
  genBtn: $('gen-btn'),
  genDownloadBtn: $('gen-download-btn'),
  genCanvas: $('gen-canvas'),
  genPlaceholder: $('gen-placeholder'),
  genMeta: $('gen-meta'),
  genError: $('gen-error'),
  dropZone: $('drop-zone'),
  dropThumb: $('drop-thumb'),
  fileInput: $('file-input'),
  recogClearBtn: $('recog-clear-btn'),
  recogResult: $('recog-result'),
  recogPlaceholder: $('recog-placeholder'),
  recogMeta: $('recog-meta'),
  recogError: $('recog-error'),
  log: $('log')
};

const DICT = {
  zh: {
    title: '二维码 / 条码工具',
    subtitle: '本地生成二维码与 Code128 条码（可下载 PNG），图片拖入即识别二维码与常见条码并显示码制。输入、图片与识别结果全程留在本机浏览器。',
    engineLoading: '引擎加载中…',
    engineReady: '引擎就绪 · 本地',
    engineFailed: '引擎加载失败',
    genTitle: '生成',
    tabQrcode: '二维码',
    tabCode128: 'Code128 条码',
    contentLabel: '文本 / URL（生成内容仅在本机处理）',
    contentPlaceholder: '输入文本或 URL',
    genBtn: '生成',
    genDownload: '下载 PNG',
    genPlaceholder: '输入内容后点「生成」，预览会出现在这里。',
    genHint: '二维码用 qrcode 库生成；Code128 条码用 bwip-js（BWIPP 编码器）渲染，两者均为本地打包脚本，无外部请求。',
    recogTitle: '识别',
    dropText: '点击选择图片，或把图片拖到这里（二维码 / Code128 等常见条码）',
    recogClear: '清除图片',
    recogPlaceholder: '识别结果会显示在这里（内容 + 码制）。',
    recogHint: '识别引擎为 @zxing/library（纯 JS，本地打包）：支持 QR Code、Code128、EAN/UPC、Code39、DataMatrix、Aztec、PDF417 等常见码制。',
    logTitle: '运行日志',
    logInit: '日志：等待本地引擎初始化…',
    errNoInput: '请先输入要生成的内容。',
    errGen: '生成失败',
    errRecog: '识别失败',
    errNoImage: '请先选择一张图片。',
    errNotImage: '所选文件不是图片。',
    logGen: '生成成功',
    logDownload: '已触发 PNG 下载',
    logRecog: '识别成功',
    logRecogFail: '本图未识别出条码/二维码'
  },
  en: {
    title: 'QR Code / Barcode Tools',
    subtitle: 'Generate QR codes and Code128 barcodes locally (PNG download), drop an image to recognize QR codes and common barcodes with format info. Everything stays in your browser.',
    engineLoading: 'Loading engine…',
    engineReady: 'Engine ready · local',
    engineFailed: 'Engine load failed',
    genTitle: 'Generate',
    tabQrcode: 'QR Code',
    tabCode128: 'Code128 Barcode',
    contentLabel: 'Text / URL (processed locally only)',
    contentPlaceholder: 'Enter text or URL',
    genBtn: 'Generate',
    genDownload: 'Download PNG',
    genPlaceholder: 'Enter content and click Generate; preview appears here.',
    genHint: 'QR codes are generated with the qrcode library; Code128 barcodes are rendered with bwip-js (BWIPP encoder). Both are locally bundled scripts with no external requests.',
    recogTitle: 'Recognize',
    dropText: 'Click to choose an image, or drop one here (QR / Code128 and other common barcodes)',
    recogClear: 'Clear image',
    recogPlaceholder: 'Recognition result appears here (content + format).',
    recogHint: 'Recognition engine is @zxing/library (pure JS, locally bundled): supports QR Code, Code128, EAN/UPC, Code39, DataMatrix, Aztec, PDF417 and more.',
    logTitle: 'Log',
    logInit: 'Log: waiting for local engine init…',
    errNoInput: 'Enter the content to generate first.',
    errGen: 'Generation failed',
    errRecog: 'Recognition failed',
    errNoImage: 'Choose an image first.',
    errNotImage: 'The selected file is not an image.',
    logGen: 'Generated',
    logDownload: 'PNG download triggered',
    logRecog: 'Recognized',
    logRecogFail: 'No barcode/QR found in this image'
  }
};

const state = {
  mode: 'qrcode',           // 'qrcode' | 'code128'
  ready: false,
  lastGenBlob: null,        // 最近一次生成输出的 PNG Blob
  lastGenBytes: 0,
  lastGenText: '',
  lastRecognize: null,      // { text, format, formatName, bytes, fileName }
  lastImageBytes: 0,
  lastImageName: '',
  engine: { qrcode: null, bwipjs: null, zxing: null }
};

const logs = [];
function log(msg) {
  logs.push(`[${new Date().toLocaleTimeString()}] ${msg}`);
  els.log.textContent = '日志：\n' + logs.join('\n');
  els.log.scrollTop = els.log.scrollHeight;
}

function setGenError(msg) {
  if (!msg) { els.genError.hidden = true; els.genError.textContent = ''; return; }
  els.genError.hidden = false;
  els.genError.textContent = msg;
}
function setRecogError(msg) {
  if (!msg) { els.recogError.hidden = true; els.recogError.textContent = ''; return; }
  els.recogError.hidden = false;
  els.recogError.textContent = msg;
}

// ---------- 生成 ----------

function setMode(mode) {
  state.mode = mode;
  els.tabQrcode.classList.toggle('active', mode === 'qrcode');
  els.tabCode128.classList.toggle('active', mode === 'code128');
}

/** 生成二维码并渲染到 canvas，返回 Promise<{blob, bytes, modules}> */
async function generateQr(text) {
  const canvas = els.genCanvas;
  await QRCode.toCanvas(canvas, text, {
    errorCorrectionLevel: 'M',
    margin: 4,
    scale: 8,
    color: { dark: '#000000', light: '#FFFFFF' }
  });
  canvas.hidden = false;
  els.genPlaceholder.style.display = 'none';
  return await canvasToBlob(canvas);
}

/** 生成 Code128 条码并渲染到 canvas（bwip-js render 回调），返回 Promise<{blob, bytes}> */
function generateCode128(text) {
  return new Promise((resolve, reject) => {
    const canvas = els.genCanvas;
    try {
      bwipjs.toCanvas(canvas, {
        bcid: 'code128',
        text,
        height: 15,          // mm，模块高的 15 倍上下
        includetext: true,
        textxalign: 'center',
        textsize: 10,
        barcolor: '000000',
        backgroundcolor: 'FFFFFF'
      });
    } catch (e) {
      reject(e);
      return;
    }
    canvas.hidden = false;
    els.genPlaceholder.style.display = 'none';
    canvasToBlob(canvas).then(resolve).catch(reject);
  });
}

function canvasToBlob(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) { reject(new Error('canvas.toBlob 返回 null')); return; }
      resolve({ blob, bytes: blob.size });
    }, 'image/png');
  });
}

async function runGenerate() {
  const text = els.genInput.value;
  setGenError('');
  if (!text.trim()) {
    setGenError(DICT.zh.errNoInput);
    log(DICT.zh.errNoInput);
    return;
  }
  if (!state.ready) {
    setGenError(DICT.zh.engineLoading);
    return;
  }
  try {
    let result;
    if (state.mode === 'qrcode') {
      result = await generateQr(text);
      const modules = QRCode.create(text, { errorCorrectionLevel: 'M' }).modules.size;
      els.genMeta.textContent = `${DICT.zh.logGen}：QR 版本自适应，模块数 ${modules}×${modules}，PNG ${result.bytes} 字节。`;
    } else {
      result = await generateCode128(text);
      els.genMeta.textContent = `${DICT.zh.logGen}：Code128，PNG ${result.bytes} 字节。`;
    }
    state.lastGenBlob = result.blob;
    state.lastGenBytes = result.bytes;
    state.lastGenText = text;
    els.genDownloadBtn.disabled = false;
    log(`${DICT.zh.logGen}（${state.mode === 'qrcode' ? 'QR' : 'Code128'}）：${text.slice(0, 40)} · ${result.bytes} 字节`);
  } catch (err) {
    state.lastGenBlob = null;
    state.lastGenBytes = 0;
    els.genDownloadBtn.disabled = true;
    setGenError(`${DICT.zh.errGen}：${err && err.message ? err.message : err}`);
    log(`GEN ERROR: ${err && err.stack ? err.stack : err}`);
  }
}

function downloadGen() {
  if (!state.lastGenBlob) return;
  const url = URL.createObjectURL(state.lastGenBlob);
  const a = document.createElement('a');
  a.href = url;
  a.download = state.mode === 'qrcode' ? 'qrcode.png' : 'code128.png';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  log(`${DICT.zh.logDownload}：${a.download}（${state.lastGenBytes} 字节）`);
}

// ---------- 识别 ----------

/** 把任意来源（File/Blob/URL）的图取到 canvas 像素 */
async function loadPixelsFromBlob(blob) {
  const bmp = await createImageBitmap(blob);
  const canvas = document.createElement('canvas');
  canvas.width = bmp.width;
  canvas.height = bmp.height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(bmp, 0, 0);
  bmp.close && bmp.close();
  return canvas;
}

/** 真实识别管线：像素 → RGBLuminanceSource → HybridBinarizer → MultiFormatReader */
function decodePixels(canvas) {
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const rgba = imageData.data;
  // zxing 的 RGBLuminanceSource 接受 Int32Array 时按 0xAARRGGBB 解析
  const n = canvas.width * canvas.height;
  const pixels = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    pixels[i] = (0xFF000000 | (rgba[i * 4] << 16) | (rgba[i * 4 + 1] << 8) | rgba[i * 4 + 2]) >>> 0;
  }
  const source = new RGBLuminanceSource(pixels, canvas.width, canvas.height);
  const bitmap = new BinaryBitmap(new HybridBinarizer(source));
  const hints = new Map();
  hints.set(DecodeHintType.POSSIBLE_FORMATS, [
    BarcodeFormat.QR_CODE,
    BarcodeFormat.CODE_128,
    BarcodeFormat.EAN_13,
    BarcodeFormat.EAN_8,
    BarcodeFormat.UPC_A,
    BarcodeFormat.UPC_E,
    BarcodeFormat.CODE_39,
    BarcodeFormat.CODE_93,
    BarcodeFormat.ITF,
    BarcodeFormat.CODABAR,
    BarcodeFormat.DATA_MATRIX,
    BarcodeFormat.AZTEC,
    BarcodeFormat.PDF_417
  ]);
  hints.set(DecodeHintType.TRY_HARDER, true);
  const reader = new MultiFormatReader();
  reader.setHints(hints);
  try {
    const result = reader.decode(bitmap);
    return {
      text: result.getText(),
      format: BarcodeFormat[result.getBarcodeFormat()],
      formatName: formatDisplayName(BarcodeFormat[result.getBarcodeFormat()])
    };
  } finally {
    reader.reset();
  }
}

function formatDisplayName(format) {
  const names = {
    QR_CODE: 'QR Code',
    CODE_128: 'Code128',
    EAN_13: 'EAN-13',
    EAN_8: 'EAN-8',
    UPC_A: 'UPC-A',
    UPC_E: 'UPC-E',
    CODE_39: 'Code39',
    CODE_93: 'Code93',
    ITF: 'ITF',
    CODABAR: 'Codabar',
    DATA_MATRIX: 'DataMatrix',
    AZTEC: 'Aztec',
    PDF_417: 'PDF417'
  };
  return names[format] || format;
}

async function recognizeBlob(blob, fileName) {
  setRecogError('');
  els.recogPlaceholder.style.display = '';
  els.recogPlaceholder.textContent = DICT.zh.recogPlaceholder;
  els.recogResult.querySelector('code.result-placeholder') === null;
  if (!blob) {
    setRecogError(DICT.zh.errNoImage);
    log(DICT.zh.errNoImage);
    return null;
  }
  const bytes = blob.size;
  try {
    const canvas = await loadPixelsFromBlob(blob);
    const decoded = decodePixels(canvas);
    state.lastRecognize = {
      text: decoded.text,
      format: decoded.format,
      formatName: decoded.formatName,
      bytes,
      fileName
    };
    showRecogText(`${decoded.formatName}\n${decoded.text}`, false);
    els.recogMeta.textContent = `${fileName || 'image'} · ${canvas.width}×${canvas.height}px · ${bytes} 字节 · 码制 ${decoded.formatName}`;
    log(`${DICT.zh.logRecog}：[${decoded.formatName}] ${decoded.text.slice(0, 60)}`);
    return state.lastRecognize;
  } catch (err) {
    state.lastRecognize = null;
    showRecogText('', true);
    els.recogMeta.textContent = `${fileName || 'image'} · ${bytes} 字节`;
    setRecogError(`${DICT.zh.errRecog}：${err && err.message ? err.message : err}`);
    log(`RECOG FAIL: ${fileName || 'image'} → ${err && err.message ? err.message : err}`);
    return null;
  }
}

function showRecogText(text, isFail) {
  const code = els.recogResult.querySelector('code') || document.createElement('code');
  code.className = isFail ? 'result-placeholder' : '';
  code.textContent = text || DICT.zh.recogPlaceholder;
  els.recogResult.replaceChildren(code);
}

function showThumb(blob) {
  els.dropThumb.replaceChildren();
  if (!blob) return;
  const img = document.createElement('img');
  img.src = URL.createObjectURL(blob);
  img.onload = () => { /* 保留缩略图 */ };
  els.dropThumb.appendChild(img);
}

function handleFile(file) {
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    state.lastImageBytes = 0;
    state.lastImageName = '';
    setRecogError(DICT.zh.errNotImage);
    log(`RECOG SKIP: ${file.name}（非图片）`);
    return;
  }
  state.lastImageBytes = file.size;
  state.lastImageName = file.name;
  showThumb(file);
  recognizeBlob(file, file.name);
}

// ---------- 事件 ----------

els.tabQrcode.addEventListener('click', () => setMode('qrcode'));
els.tabCode128.addEventListener('click', () => setMode('code128'));
els.genBtn.addEventListener('click', runGenerate);
els.genInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') runGenerate(); });
els.genDownloadBtn.addEventListener('click', downloadGen);

els.dropZone.addEventListener('click', () => els.fileInput.click());
els.dropZone.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') els.fileInput.click(); });
els.dropZone.addEventListener('dragover', (e) => { e.preventDefault(); els.dropZone.classList.add('dragover'); });
els.dropZone.addEventListener('dragleave', () => els.dropZone.classList.remove('dragover'));
els.dropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  els.dropZone.classList.remove('dragover');
  const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
  handleFile(file);
});
els.fileInput.addEventListener('change', () => {
  const file = els.fileInput.files && els.fileInput.files[0];
  handleFile(file);
});
els.recogClearBtn.addEventListener('click', () => {
  els.fileInput.value = '';
  els.dropThumb.replaceChildren();
  state.lastRecognize = null;
  state.lastImageBytes = 0;
  state.lastImageName = '';
  showRecogText('', true);
  els.recogMeta.textContent = '';
  setRecogError('');
  log('已清除识别图片与结果。');
});

// ---------- 暴露验收接口 ----------

/**
 * 供验收脚本直接走真实识别管线：
 *   window.__qrTools.recognize(blobOrFileOrBytes) → Promise<{text, format, formatName} | null>
 * 支持传 Blob/File/Uint8Array/ArrayBuffer。
 */
async function recognize(input) {
  let blob;
  if (input instanceof Blob) {
    blob = input;
  } else if (input instanceof ArrayBuffer) {
    blob = new Blob([input], { type: 'image/png' });
  } else if (input && (input instanceof Uint8Array || Array.isArray(input))) {
    blob = new Blob([input instanceof Uint8Array ? input : new Uint8Array(input)], { type: 'image/png' });
  } else if (typeof input === 'string') {
    const bin = atob(input);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    blob = new Blob([bytes], { type: 'image/png' });
  } else {
    throw new Error('recognize(): 输入须为 Blob/File/ArrayBuffer/Uint8Array/base64 字符串');
  }
  return await recognizeBlob(blob, 'verify-input');
}

window.__qrTools = {
  state,
  DICT,
  generate: runGenerate,
  recognize,
  /** 仅生成并返回 PNG Blob（不依赖 UI 按钮），验收辅助 */
  async generateToBlob(text, mode) {
    const prevMode = state.mode;
    if (mode) setMode(mode);
    try {
      const result = state.mode === 'qrcode' ? await generateQr(text) : await generateCode128(text);
      state.lastGenBlob = result.blob;
      state.lastGenBytes = result.bytes;
      state.lastGenText = text;
      els.genDownloadBtn.disabled = false;
      return result.blob;
    } finally {
      if (mode) setMode(prevMode);
    }
  }
};

// ---------- 初始化 ----------

(async function init() {
  try {
    log('加载 ./vendor/qr-bundle.mjs（qrcode + bwip-js + @zxing/library，本地打包，无 CDN）');
    state.engine = {
      qrcode: 'qrcode@1.5.4',
      bwipjs: `bwip-js@${bwipjs.BWIPJS_VERSION}`,
      zxing: '@zxing/library@0.23.0'
    };
    state.ready = true;
    els.badge.textContent = `${DICT.zh.engineReady}（qrcode · bwip-js · zxing）`;
    log(`引擎就绪：${state.engine.qrcode} / ${state.engine.bwipjs} / ${state.engine.zxing}`);
  } catch (err) {
    els.badge.textContent = DICT.zh.engineFailed;
    els.badge.classList.add('error');
    log(`ENGINE LOAD ERROR: ${err && err.stack ? err.stack : err}`);
    console.error(err);
  }
})();
