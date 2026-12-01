// 高级图片工具：裁剪/旋转/边框/PNG-JPG-WebP 互转，多文件逐张处理。
// 纯浏览器本地实现：createImageBitmap 解码，canvas.drawImage 编辑，canvas.toBlob 编码。
// 无 wasm、无 CDN、无外链、无 fetch/XHR；样例通过 <img> 本地相对路径读取。

const $ = (id) => document.getElementById(id);

const els = {
  dropzone: $('dropzone'),
  fileInput: $('fileInput'),
  fileMeta: $('fileMeta'),
  sampleBtn: $('sampleBtn'),
  clearBtn: $('clearBtn'),
  sourceTableWrap: $('sourceTableWrap'),
  sourceTableBody: $('sourceTableBody'),
  cropEnabled: $('cropEnabled'),
  cropX: $('cropX'),
  cropY: $('cropY'),
  cropW: $('cropW'),
  cropH: $('cropH'),
  rotate: $('rotate'),
  borderColor: $('borderColor'),
  borderWidth: $('borderWidth'),
  format: $('format'),
  quality: $('quality'),
  qualityValue: $('qualityValue'),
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
const state = { files: [], results: [] };
let running = false; // 模块级门禁：按钮与 window.__imagePro.processAll 共用，串行化整批处理

function setStatus(status) {
  document.body.dataset.imageProStatus = status;
}

function fmtBytes(n) {
  if (!Number.isFinite(n)) return '-';
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(2)} MB`;
}

function baseName(name) {
  return name.replace(/\.[^.]+$/, '').replace(/[\\/:*?"<>|]/g, '_') || 'image';
}

function outputName(file, index) {
  return `${baseName(file.name)}_${index + 1}_out.${EXT[els.format.value]}`;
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
  els.progressText.textContent = text ? `${text}（${pct}%）` : '等待开始。';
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
  return added;
}

function renderSourceTable() {
  els.fileMeta.textContent = state.files.length
    ? `已选择 ${state.files.length} 个文件，合计 ${fmtBytes(state.files.reduce((s, f) => s + f.size, 0))}。`
    : '尚未选择文件。';
  els.sourceTableWrap.hidden = state.files.length === 0;
  els.sourceTableBody.replaceChildren();
  for (const file of state.files) {
    const tr = document.createElement('tr');
    for (const text of [file.name, file.type || '(未知)', fmtBytes(file.size)]) {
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
  setStatus('idle');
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

function intInput(el, fallback) {
  const n = Number.parseInt(el.value, 10);
  return Number.isFinite(n) ? n : fallback;
}

function getParams() {
  const crop = {
    enabled: els.cropEnabled.checked,
    x: intInput(els.cropX, 0),
    y: intInput(els.cropY, 0),
    w: intInput(els.cropW, 0),
    h: intInput(els.cropH, 0)
  };
  const angle = Number(els.rotate.value);
  if (!Number.isFinite(angle)) throw new Error('旋转角度必须是数字');
  const border = intInput(els.borderWidth, 0);
  if (crop.x < 0 || crop.y < 0 || crop.w < 0 || crop.h < 0) throw new Error('裁剪参数不能为负数');
  if (border < 0) throw new Error('边框宽度不能为负数');
  const format = els.format.value;
  if (!EXT[format]) throw new Error('不支持的目标格式');
  return {
    crop,
    angle: ((angle % 360) + 360) % 360,
    border,
    borderColor: els.borderColor.value || '#ffffff',
    format,
    quality: Number(els.quality.value)
  };
}

function calcCrop(crop, srcW, srcH) {
  if (!crop.enabled) return { sx: 0, sy: 0, cw: srcW, ch: srcH };
  const x = Math.min(Math.max(0, crop.x), srcW - 1);
  const y = Math.min(Math.max(0, crop.y), srcH - 1);
  const w = crop.w > 0 ? Math.min(crop.w, srcW - x) : srcW - x;
  const h = crop.h > 0 ? Math.min(crop.h, srcH - y) : srcH - y;
  if (w < 1 || h < 1) throw new Error('裁剪区域为空');
  return { sx: x, sy: y, cw: w, ch: h };
}

function rotatedSize(cw, ch, angle) {
  const quarter = Math.round(angle / 90) % 4;
  if (Math.abs(angle - quarter * 90) < 1e-6) {
    return (quarter === 1 || quarter === 3) ? { w: ch, h: cw } : { w: cw, h: ch };
  }
  // 非直角：用四角投影的真实 min/max 跨度，而不是 ceil(cw*cos+ch*sin)，
  // 后者与「画布中心 = 旋转中心」的 translate 组合会在某些角度少 1px，吃掉外缘。
  const rad = angle * Math.PI / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const xs = [-cw / 2, cw / 2].flatMap((x) => [-ch / 2, ch / 2].map((y) => x * cos - y * sin));
  const ys = [-cw / 2, cw / 2].flatMap((x) => [-ch / 2, ch / 2].map((y) => x * sin + y * cos));
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  return {
    w: Math.max(1, Math.ceil(maxX - minX)),
    h: Math.max(1, Math.ceil(maxY - minY)),
    centerX: -(minX + maxX) / 2,
    centerY: -(minY + maxY) / 2
  };
}

function encode(canvas, type, quality) {
  return new Promise((resolve, reject) => {
    const done = (blob) => blob ? resolve(blob) : reject(new Error('canvas.toBlob 返回空结果'));
    if (type === 'image/png') canvas.toBlob(done, 'image/png');
    else canvas.toBlob(done, type, quality);
  });
}

function renderProcessed(decoded, params) {
  const srcW = decoded.width || decoded.naturalWidth;
  const srcH = decoded.height || decoded.naturalHeight;
  if (!srcW || !srcH) throw new Error('无法确定图片尺寸');
  const { sx, sy, cw, ch } = calcCrop(params.crop, srcW, srcH);
  const rot = rotatedSize(cw, ch, params.angle);

  const stage = document.createElement('canvas');
  stage.width = rot.w;
  stage.height = rot.h;
  const sctx = stage.getContext('2d');
  if (!sctx) throw new Error('无法获取 2D Canvas 上下文');
  sctx.imageSmoothingEnabled = true;
  sctx.imageSmoothingQuality = 'high';
  // 直角走整像素中心；非直角用投影 min/max 算出的偏移中心，保证画布覆盖全部旋转后像素。
  sctx.translate(
    Number.isFinite(rot.centerX) ? rot.centerX : rot.w / 2,
    Number.isFinite(rot.centerY) ? rot.centerY : rot.h / 2
  );
  sctx.rotate(params.angle * Math.PI / 180);
  sctx.drawImage(decoded, sx, sy, cw, ch, -cw / 2, -ch / 2, cw, ch);

  const b = params.border;
  const out = document.createElement('canvas');
  out.width = rot.w + 2 * b;
  out.height = rot.h + 2 * b;
  const octx = out.getContext('2d');
  if (!octx) throw new Error('无法获取 2D Canvas 上下文');
  octx.fillStyle = params.borderColor;
  octx.fillRect(0, 0, out.width, out.height);
  octx.drawImage(stage, b, b);

  return {
    srcW, srcH, sx, sy, cw, ch,
    rotW: rot.w, rotH: rot.h,
    width: out.width, height: out.height,
    canvas: out
  };
}

async function processAll() {
  // 模块级门禁：按钮和 window.__imagePro.processAll 共用，杜绝并发两次导致结果表重复/错序。
  if (running) {
    appendLog('已有批处理正在运行，本次触发已忽略。', true);
    return 'already-running';
  }
  if (!state.files.length) return 'no-files';
  running = true;
  els.runBtn.disabled = true;
  els.downloadAllBtn.disabled = true;
  clearResults();
  setStatus('processing');
  let ok = 0;
  let fail = 0;
  let finalStatus = 'unknown';

  try {
    let params;
    try {
      params = getParams();
    } catch (err) {
      setStatus('error');
      updateProgress(0, 1, `参数错误：${err.message}`);
      appendLog(`✗ 参数错误：${err.message}`, true);
      finalStatus = 'error';
      return finalStatus;
    }

    const total = state.files.length;
    for (let i = 0; i < total; i++) {
      const file = state.files[i];
      updateProgress(i, total, `正在处理 ${i + 1}/${total}：${file.name}`);
      try {
        const decoded = await decodeFile(file);
        const info = renderProcessed(decoded, params);
        const blob = await encode(info.canvas, params.format, params.quality);
        const url = URL.createObjectURL(blob);
        state.results.push({
          source: file,
          name: outputName(file, i),
          blob, url, type: params.format,
          ...info,
          origSize: file.size,
          newSize: blob.size
        });
        ok++;
        appendLog(`✓ ${file.name}：${info.srcW}×${info.srcH} → ${info.width}×${info.height}，${fmtBytes(file.size)} → ${fmtBytes(blob.size)}`);
        if (typeof decoded.close === 'function') decoded.close();
        info.canvas.width = 0;
        info.canvas.height = 0;
      } catch (err) {
        fail++;
        appendLog(`✗ ${file.name}：${err && err.message ? err.message : String(err)}`, true);
      }
      updateProgress(i + 1, total, `已处理 ${i + 1}/${total}`);
      await new Promise((r) => setTimeout(r, 0));
    }

    renderResults();
    finalStatus = `done:${ok}/${fail}`;
    setStatus(finalStatus);
    els.progressText.textContent = `完成：成功 ${ok} 张，失败 ${fail} 张。`;
    return finalStatus;
  } finally {
    // 任何分支（参数错 / 逐张异常 / 正常完成）都统一复位门禁与按钮状态。
    running = false;
    els.runBtn.disabled = state.files.length === 0;
  }
}

function showPreview(result) {
  els.resultBox.replaceChildren();
  const img = document.createElement('img');
  img.src = result.url;
  img.alt = result.name;
  els.resultBox.appendChild(img);

  els.resultInfo.replaceChildren();
  const lines = [
    `当前预览：${result.name}`,
    `原图：${result.srcW}×${result.srcH}`,
    `裁剪：${result.cw}×${result.ch} @ (${result.sx},${result.sy})`,
    `旋转后：${result.rotW}×${result.rotH}`,
    `输出：${result.width}×${result.height}`,
    `原大小：${fmtBytes(result.origSize)}`,
    `输出大小：${fmtBytes(result.newSize)}`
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
    const sizeTd = document.createElement('td');
    sizeTd.textContent = `${r.width}×${r.height}`;
    sizeTd.title = `原图 ${r.srcW}×${r.srcH}，裁剪 ${r.cw}×${r.ch}`;
    const bytesTd = document.createElement('td');
    bytesTd.textContent = fmtBytes(r.newSize);
    const dlTd = document.createElement('td');
    const a = document.createElement('a');
    a.href = r.url;
    a.download = r.name;
    a.textContent = '下载';
    a.className = 'result-download';
    a.style.color = 'var(--accent)';
    a.style.textDecoration = 'underline';
    dlTd.appendChild(a);

    tr.append(nameTd, sizeTd, bytesTd, dlTd);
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

function updateParamHint() {
  els.qualityValue.textContent = Number(els.quality.value).toFixed(2);
  const cropText = els.cropEnabled.checked ? '启用裁剪；' : '未启用裁剪；';
  const rotText = `${Number(els.rotate.value) || 0}° 旋转；`;
  const borderText = `${intInput(els.borderWidth, 0)}px ${els.borderColor.value} 边框；`;
  const fmtText = els.format.value === 'image/png'
    ? 'PNG 无损，质量参数忽略。'
    : `${els.format.value === 'image/webp' ? 'WebP' : 'JPG'} 质量 ${Number(els.quality.value).toFixed(2)}。`;
  els.paramHint.textContent = cropText + rotText + borderText + fmtText;
}

// 样例：只读引用 ../samples/sample.png，经 <img> 本地加载后转成 File 对象加入列表。
function loadSampleFile(rel, name, type) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('无法获取 2D Canvas 上下文'));
        return;
      }
      ctx.drawImage(img, 0, 0);
      canvas.toBlob((blob) => {
        if (!blob) {
          reject(new Error('样例转换失败'));
          return;
        }
        const file = new File([blob], name, { type });
        addFiles([file]);
        resolve(file);
      }, type, 1);
    };
    img.onerror = () => reject(new Error(`样例加载失败：${rel}`));
    img.src = rel;
  });
}

async function loadSamplePng() {
  clearFiles();
  els.sampleBtn.disabled = true;
  try {
    await loadSampleFile('../../samples/sample.png', 'sample.png', 'image/png');
    setStatus('sample-loaded');
    appendLog('已填入只读样例 ../../samples/sample.png。');
  } catch (err) {
    appendLog(`✗ ${err.message}`, true);
    setStatus('error');
  } finally {
    els.sampleBtn.disabled = false;
  }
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
els.sampleBtn.addEventListener('click', loadSamplePng);
els.runBtn.addEventListener('click', processAll);
els.downloadAllBtn.addEventListener('click', downloadAll);
for (const el of [els.cropEnabled, els.cropX, els.cropY, els.cropW, els.cropH, els.rotate, els.borderColor, els.borderWidth, els.format, els.quality]) {
  el.addEventListener('input', updateParamHint);
  el.addEventListener('change', updateParamHint);
}
window.addEventListener('beforeunload', () => {
  for (const r of state.results) URL.revokeObjectURL(r.url);
});

// 供验收脚本读取状态与结果，不改变 UI 操作路径。
window.__imagePro = { state, processAll, loadSampleFile, loadSamplePng, setStatus };
setStatus('idle');
updateParamHint();
