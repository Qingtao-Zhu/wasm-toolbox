// 图片压缩 + 格式转换：纯浏览器本地处理，无 wasm、无外部依赖、无网络请求。
// 解码：createImageBitmap（失败时回退 <img> + ObjectURL）
// 编码：canvas.toBlob(type, quality)

const $ = (id) => document.getElementById(id);

const els = {
  dropzone: $('dropzone'),
  fileInput: $('fileInput'),
  fileMeta: $('fileMeta'),
  clearBtn: $('clearBtn'),
  sourceTableWrap: $('sourceTableWrap'),
  sourceTableBody: $('sourceTableBody'),
  format: $('format'),
  quality: $('quality'),
  qualityValue: $('qualityValue'),
  maxWidth: $('maxWidth'),
  maxHeight: $('maxHeight'),
  noUpscale: $('noUpscale'),
  paramHint: $('paramHint'),
  runBtn: $('runBtn'),
  progressBar: $('progressBar'),
  progressText: $('progressText'),
  resultBox: $('resultBox'),
  resultInfo: $('resultInfo'),
  resultTableWrap: $('resultTableWrap'),
  resultTableBody: $('resultTableBody'),
  downloadAllBtn: $('downloadAllBtn'),
  log: $('log')
};

const EXT = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png' };
const MAX_CANVAS_DIM = 16384; // 浏览器 canvas 的常见安全上限
const state = { files: [], results: [] };

function fmtBytes(n) {
  if (!Number.isFinite(n)) return '-';
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(2)} MB`;
}

function fmtRatio(orig, now) {
  if (!orig) return '-';
  const r = (1 - now / orig) * 100;
  return `${r >= 0 ? '' : '-'}${Math.abs(r).toFixed(1)}%`;
}

function baseName(name) {
  return name.replace(/\.[^.]+$/, '').replace(/[\\/:*?"<>|]/g, '_') || 'image';
}

function outputName(file, index) {
  const type = els.format.value;
  return `${baseName(file.name)}_${index + 1}_out.${EXT[type]}`;
}

function appendLog(text, isError = false) {
  els.log.hidden = false;
  const line = document.createElement('div');
  if (isError) line.className = 'error';
  line.textContent = text;
  els.log.appendChild(line);
  els.log.scrollTop = els.log.scrollHeight;
}

function updateProgress(done, total, text) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  els.progressBar.style.width = `${pct}%`;
  els.progressText.textContent = text ? `${text}（${pct}%）` : `等待开始。`;
}

function addFiles(fileList) {
  const incoming = Array.from(fileList || []);
  let added = 0;
  for (const file of incoming) {
    if (!file.type.startsWith('image/')) {
      appendLog(`跳过 ${file.name}：不是浏览器可识别的图片类型。`, true);
      continue;
    }
    state.files.push(file);
    added++;
  }
  if (added) {
    appendLog(`新增 ${added} 个文件，当前共 ${state.files.length} 个。`);
    renderSourceTable();
  }
  els.runBtn.disabled = state.files.length === 0;
}

function renderSourceTable() {
  els.fileMeta.textContent = state.files.length
    ? `已选择 ${state.files.length} 个文件，合计 ${fmtBytes(state.files.reduce((s, f) => s + f.size, 0))}。`
    : '尚未选择文件。';
  els.sourceTableWrap.hidden = state.files.length === 0;
  els.sourceTableBody.replaceChildren();
  for (const file of state.files) {
    const tr = document.createElement('tr');
    const cells = [file.name, file.type || '(未知)', '解码后显示', fmtBytes(file.size)];
    for (const text of cells) {
      const td = document.createElement('td');
      td.textContent = text;
      tr.appendChild(td);
    }
    els.sourceTableBody.appendChild(tr);
  }
}

function clearFiles() {
  clearResults();
  state.files = [];
  els.fileInput.value = '';
  renderSourceTable();
  els.runBtn.disabled = true;
  updateProgress(0, 0, '等待开始。');
  els.log.hidden = true;
  els.log.replaceChildren();
}

function clearResults() {
  for (const r of state.results) URL.revokeObjectURL(r.url);
  state.results = [];
  els.resultBox.replaceChildren();
  const ph = document.createElement('div');
  ph.className = 'result-placeholder';
  ph.textContent = '处理后在这里预览。';
  els.resultBox.appendChild(ph);
  els.resultInfo.textContent = '尚无结果。';
  els.resultTableWrap.hidden = true;
  els.resultTableBody.replaceChildren();
  els.downloadAllBtn.disabled = true;
}

function decodeFile(file) {
  // 用 Promise.resolve().then 包住，避免老浏览器里 createImageBitmap 不存在时同步抛
  // ReferenceError 跳过 .catch 回退；最后退回 <img> + ObjectURL。
  const byImg = () => new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('浏览器无法解码该图片')); };
    img.src = url;
  });
  return Promise.resolve()
    .then(() => {
      if (typeof createImageBitmap !== 'function') throw new Error('createImageBitmap unavailable');
      return createImageBitmap(file, { imageOrientation: 'from-image' });
    })
    .catch(() => {
      if (typeof createImageBitmap !== 'function') throw new Error('createImageBitmap unavailable');
      return createImageBitmap(file);
    })
    .catch(byImg);
}

function calcSize(srcW, srcH) {
  const maxW = Number.parseInt(els.maxWidth.value, 10);
  const maxH = Number.parseInt(els.maxHeight.value, 10);
  // scale 初值用 Infinity：允许取消「仅缩小不放大」时按 maxW/maxH 放大；
  // 没有任何尺寸约束时回落到 1（原尺寸）。
  let scale = Infinity;
  if (Number.isFinite(maxW) && maxW > 0) scale = Math.min(scale, maxW / srcW);
  if (Number.isFinite(maxH) && maxH > 0) scale = Math.min(scale, maxH / srcH);
  if (!Number.isFinite(scale)) scale = 1;
  if (els.noUpscale.checked) scale = Math.min(scale, 1);
  scale = Math.min(scale, MAX_CANVAS_DIM / srcW, MAX_CANVAS_DIM / srcH);
  return {
    width: Math.max(1, Math.round(srcW * scale)),
    height: Math.max(1, Math.round(srcH * scale))
  };
}

function encode(canvas, type, quality) {
  return new Promise((resolve, reject) => {
    const done = (blob) => blob ? resolve(blob) : reject(new Error('canvas.toBlob 返回空结果'));
    if (type === 'image/png') canvas.toBlob(done, 'image/png');
    else canvas.toBlob(done, type, quality);
  });
}

async function processAll() {
  if (!state.files.length) return;
  els.runBtn.disabled = true;
  els.downloadAllBtn.disabled = true;
  clearResults();
  const type = els.format.value;
  const quality = Number(els.quality.value);
  const total = state.files.length;
  let ok = 0;
  let fail = 0;

  for (let i = 0; i < total; i++) {
    const file = state.files[i];
    updateProgress(i, total, `正在处理 ${i + 1}/${total}：${file.name}`);
    try {
      const decoded = await decodeFile(file);
      const srcW = decoded.width || decoded.naturalWidth;
      const srcH = decoded.height || decoded.naturalHeight;
      if (!srcW || !srcH) throw new Error('无法确定图片尺寸');
      const { width, height } = calcSize(srcW, srcH);

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('无法获取 2D Canvas 上下文');
      if (type === 'image/jpeg') {
        // JPG 无透明通道：先铺白底，透明区域不会被压成黑色。
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
      }
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(decoded, 0, 0, width, height);

      const blob = await encode(canvas, type, quality);
      const url = URL.createObjectURL(blob);
      state.results.push({
        source: file,
        name: outputName(file, i),
        blob,
        url,
        srcW, srcH, width, height,
        origSize: file.size,
        newSize: blob.size,
        type
      });
      ok++;
      appendLog(`✓ ${file.name}：${srcW}×${srcH} → ${width}×${height}，${fmtBytes(file.size)} → ${fmtBytes(blob.size)}，压缩率 ${fmtRatio(file.size, blob.size)}`);
      if (typeof decoded.close === 'function') decoded.close();
      canvas.width = 0;
      canvas.height = 0;
    } catch (err) {
      fail++;
      appendLog(`✗ ${file.name}：${err && err.message ? err.message : String(err)}`, true);
    }
    updateProgress(i + 1, total, `已处理 ${i + 1}/${total}`);
    // 让出主线程，保证多文件时进度条可见、页面不假死。
    await new Promise((r) => setTimeout(r, 0));
  }

  renderResults();
  els.runBtn.disabled = false;
  els.progressText.textContent = `完成：成功 ${ok} 张，失败 ${fail} 张。`;
}

function showPreview(result) {
  els.resultBox.replaceChildren();
  const img = document.createElement('img');
  img.src = result.url;
  img.alt = result.name;
  els.resultBox.appendChild(img);
  els.resultInfo.innerHTML = '';
  const lines = [
    `当前预览：${result.name}`,
    `尺寸：${result.srcW}×${result.srcH} → ${result.width}×${result.height}`,
    `原图大小：${fmtBytes(result.origSize)}`,
    `处理后大小：${fmtBytes(result.newSize)}`,
    `压缩率：${fmtRatio(result.origSize, result.newSize)}（负数表示变大）`
  ];
  for (const line of lines) {
    const div = document.createElement('div');
    div.textContent = line;
    els.resultInfo.appendChild(div);
  }
}

function renderResults() {
  els.resultTableWrap.hidden = state.results.length === 0;
  els.resultTableBody.replaceChildren();
  state.results.forEach((r, idx) => {
    const tr = document.createElement('tr');
    const nameTd = document.createElement('td');
    nameTd.textContent = `${r.source.name} → ${r.name}`;
    nameTd.title = '点击整行预览';
    const sizeTd = document.createElement('td');
    sizeTd.textContent = `${r.width}×${r.height}`;
    sizeTd.title = `原图 ${r.srcW}×${r.srcH}`;
    const origTd = document.createElement('td');
    origTd.textContent = fmtBytes(r.origSize);
    const newTd = document.createElement('td');
    newTd.textContent = fmtBytes(r.newSize);
    const ratioTd = document.createElement('td');
    const ratio = (1 - r.newSize / r.origSize) * 100;
    ratioTd.textContent = fmtRatio(r.origSize, r.newSize);
    if (ratio < 0) ratioTd.className = 'error';
    const dlTd = document.createElement('td');
    const a = document.createElement('a');
    a.href = r.url;
    a.download = r.name;
    a.textContent = '下载';
    a.style.color = 'var(--accent)';
    a.style.textDecoration = 'underline';
    dlTd.appendChild(a);

    tr.append(nameTd, sizeTd, origTd, newTd, ratioTd, dlTd);
    tr.style.cursor = 'pointer';
    tr.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') return;
      showPreview(r);
    });
    els.resultTableBody.appendChild(tr);
    if (idx === 0) showPreview(r);
  });
  els.downloadAllBtn.disabled = state.results.length === 0;
}

function updateParamHint() {
  const type = els.format.value;
  const q = Number(els.quality.value).toFixed(2);
  els.qualityValue.textContent = q;
  const bits = [];
  if (type === 'image/png') bits.push('PNG 为无损格式，质量参数被忽略。');
  else bits.push(`${type === 'image/webp' ? 'WebP' : 'JPG'} 使用质量 ${q} 编码。`);
  if (type === 'image/jpeg') bits.push('JPG 不支持透明，透明区域将以白色填充。');
  els.paramHint.textContent = bits.join(' ');
}

function downloadAll() {
  state.results.forEach((r, i) => {
    const a = document.createElement('a');
    a.href = r.url;
    a.download = r.name;
    document.body.appendChild(a);
    setTimeout(() => { a.click(); a.remove(); }, i * 180);
  });
  appendLog(`已触发 ${state.results.length} 张图片的下载；若浏览器拦截批量下载，请逐张点击表格中的「下载」。`);
}

// 事件绑定
els.dropzone.addEventListener('click', () => els.fileInput.click());
els.dropzone.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); els.fileInput.click(); }
});
els.fileInput.addEventListener('change', () => addFiles(els.fileInput.files));
['dragenter', 'dragover'].forEach((evt) => els.dropzone.addEventListener(evt, (e) => {
  e.preventDefault();
  els.dropzone.classList.add('drag-over');
}));
['dragleave', 'drop'].forEach((evt) => els.dropzone.addEventListener(evt, (e) => {
  e.preventDefault();
  els.dropzone.classList.remove('drag-over');
}));
els.dropzone.addEventListener('drop', (e) => addFiles(e.dataTransfer && e.dataTransfer.files));
els.clearBtn.addEventListener('click', clearFiles);
els.runBtn.addEventListener('click', processAll);
els.quality.addEventListener('input', updateParamHint);
els.format.addEventListener('change', updateParamHint);
els.downloadAllBtn.addEventListener('click', downloadAll);
window.addEventListener('beforeunload', () => {
  for (const r of state.results) URL.revokeObjectURL(r.url);
});

updateParamHint();
