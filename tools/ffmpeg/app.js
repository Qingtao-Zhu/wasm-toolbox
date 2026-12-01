/* FFmpeg.wasm tool page — all processing happens in browser memory. */
(function () {
  'use strict';

  var FFmpeg = (window.FFmpegWASM && window.FFmpegWASM.FFmpeg) || null;
  var ffmpeg = null;
  var engineReady = false;
  var loadingPromise = null;
  var currentFile = null;
  var currentUrl = null;
  var busy = false;

  var $ = function (id) { return document.getElementById(id); };
  var dropzone = $('dropzone');
  var fileInput = $('fileInput');
  var fileMeta = $('fileMeta');
  var btnGif = $('btnGif');
  var btnCompress = $('btnCompress');
  var btnAudio = $('btnAudio');
  var progressBar = $('progressBar');
  var progressText = $('progressText');
  var logBox = $('logBox');
  var resultBox = $('resultBox');
  var downloadRow = $('downloadRow');
  var engineState = $('engineState');

  function log(msg) {
    var line = '[' + new Date().toLocaleTimeString('zh-CN', { hour12: false }) + '] ' + msg;
    logBox.textContent += (logBox.textContent ? '\n' : '') + line;
    logBox.scrollTop = logBox.scrollHeight;
  }

  function setProgress(pct, text) {
    var p = Math.max(0, Math.min(100, Number(pct) || 0));
    progressBar.style.width = p.toFixed(1) + '%';
    progressText.textContent = (text ? text + ' · ' : '') + p.toFixed(1) + '%';
  }

  function setEngineState(text, cls) {
    engineState.textContent = text;
    engineState.className = 'engine-state' + (cls ? ' ' + cls : '');
  }

  function setBusy(value) {
    busy = value;
    [btnGif, btnCompress, btnAudio].forEach(function (b) { b.disabled = value || !currentFile || !FFmpeg; });
    dropzone.style.pointerEvents = value ? 'none' : '';
  }

  function humanSize(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1024 / 1024).toFixed(2) + ' MB';
  }

  function safeName(name) {
    return name.replace(/[^\w.\-\u4e00-\u9fa5]/g, '_') || 'input.bin';
  }

  /* Turn a same-origin local asset into a blob URL (no network/CDN). */
  async function toBlobURL(url, mime) {
    var res = await fetch(url);
    if (!res.ok) throw new Error('本地引擎文件读取失败: ' + url + ' (HTTP ' + res.status + ')');
    var blob = await res.blob();
    return URL.createObjectURL(new Blob([blob], { type: mime || 'application/octet-stream' }));
  }

  async function ensureEngine() {
    if (engineReady && ffmpeg && ffmpeg.loaded) return ffmpeg;
    if (loadingPromise) return loadingPromise;
    if (!FFmpeg) throw new Error('window.FFmpegWASM 未加载，检查 ./vendor/ffmpeg.js 是否存在');
    loadingPromise = (async function () {
      setEngineState('正在加载本地 ffmpeg.wasm 引擎…');
      log('加载本地引擎: vendor/ffmpeg.js + vendor/814.ffmpeg.js + vendor/ffmpeg-core.js + vendor/ffmpeg-core.wasm');
      var coreURL = await toBlobURL('./vendor/ffmpeg-core.js', 'text/javascript');
      var wasmURL = await toBlobURL('./vendor/ffmpeg-core.wasm', 'application/wasm');
      var classWorkerURL = await toBlobURL('./vendor/814.ffmpeg.js', 'text/javascript');
      ffmpeg = new FFmpeg();
      ffmpeg.on('log', function (e) {
        var msg = String(e && e.message || '');
        if (msg && msg.length < 400) log('ffmpeg: ' + msg.trim());
      });
      ffmpeg.on('progress', function (e) {
        if (!e) return;
        var pct = e.progress;
        if (typeof pct !== 'number' || !isFinite(pct)) pct = 0;
        setProgress(pct * 100, 'ffmpeg progress · ' + (e.time || 0) + 'µs');
      });
      await ffmpeg.load({ coreURL: coreURL, wasmURL: wasmURL, classWorkerURL: classWorkerURL });
      engineReady = true;
      setEngineState('引擎已加载（本地 vendor）', 'ready');
      log('引擎加载完成');
      return ffmpeg;
    })();
    try {
      return await loadingPromise;
    } catch (err) {
      loadingPromise = null;
      setEngineState('引擎加载失败：' + err.message, 'error');
      log('ERROR: ' + err.message);
      throw err;
    }
  }

  function resetResult() {
    if (currentUrl) { URL.revokeObjectURL(currentUrl); currentUrl = null; }
    resultBox.innerHTML = '<div class="result-placeholder">处理完成后在这里预览</div>';
    downloadRow.innerHTML = '';
  }

  function showResult(data, mime, ext, label) {
    if (currentUrl) URL.revokeObjectURL(currentUrl);
    var blob = new Blob([data], { type: mime });
    currentUrl = URL.createObjectURL(blob);
    resultBox.innerHTML = '';
    var node;
    if (mime.indexOf('image/') === 0) {
      node = document.createElement('img');
      node.alt = label;
    } else if (mime.indexOf('video/') === 0) {
      node = document.createElement('video');
      node.controls = true;
    } else {
      node = document.createElement('audio');
      node.controls = true;
    }
    node.src = currentUrl;
    resultBox.appendChild(node);
    var hint = document.createElement('div');
    hint.className = 'hint';
    hint.style.marginTop = '10px';
    hint.textContent = label + ' · ' + humanSize(blob.size);
    resultBox.appendChild(hint);

    var a = document.createElement('a');
    a.className = 'btn';
    a.href = currentUrl;
    a.download = 'ffmpeg-toolbox-' + Date.now() + '.' + ext;
    a.textContent = '下载 ' + ext.toUpperCase();
    downloadRow.innerHTML = '';
    downloadRow.appendChild(a);
  }

  async function readInput(f) {
    var buf = await f.arrayBuffer();
    return new Uint8Array(buf);
  }

  function num(id, def, min, max) {
    var raw = $(id).value;
    var v = parseFloat(raw);
    if (!isFinite(v)) v = def;
    if (typeof min === 'number') v = Math.max(min, v);
    if (typeof max === 'number') v = Math.min(max, v);
    return v;
  }

  function buildGifArgs(inputName, outputName) {
    var fps = num('gifFps', 12, 1, 60);
    var width = Math.round(num('gifWidth', 480, 64, 1920) / 2) * 2;
    var start = num('gifStart', 0, 0);
    var end = num('gifEnd', 0, 0);
    var args = [];
    if (start > 0) args.push('-ss', String(start));
    args.push('-i', inputName);
    if (end > start) args.push('-t', String(end - start));
    var vf = 'fps=' + fps + ',scale=' + width + ':-2:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=256[p];[s1][p]paletteuse=dither=bayer:bayer_scale=5';
    args.push('-vf', vf, '-loop', '0', outputName);
    return args;
  }

  function buildCompressArgs(inputName, outputName) {
    var preset = $('compressPreset').value;
    var args = ['-i', inputName, '-c:v', 'libx264', '-preset', preset];
    if ($('useBitrate').checked) {
      args.push('-b:v', Math.round(num('compressBitrate', 1500, 100, 20000)) + 'k');
    } else {
      args.push('-crf', String(Math.round(num('compressCrf', 23, 0, 51))));
    }
    args.push('-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', outputName);
    return args;
  }

  function buildAudioArgs(inputName, outputName) {
    var fmt = $('audioFormat').value;
    var rate = Math.round(num('audioBitrate', 128, 64, 320));
    var args = ['-i', inputName, '-vn'];
    if (fmt === 'mp3') args.push('-c:a', 'libmp3lame', '-b:a', rate + 'k');
    else if (fmt === 'wav') args.push('-c:a', 'pcm_s16le');
    else args.push('-c:a', 'aac', '-b:a', rate + 'k');
    args.push(outputName);
    return args;
  }

  async function runTask(kind) {
    if (busy || !currentFile) return;
    setBusy(true);
    resetResult();
    setProgress(0, '准备中');
    logBox.textContent = '';
    var inputName = 'input_' + safeName(currentFile.name);
    var outputName;
    var args;
    var mime;
    var ext;
    var label;
    if (kind === 'gif') {
      outputName = 'output.gif'; mime = 'image/gif'; ext = 'gif'; label = 'GIF 预览';
      args = buildGifArgs(inputName, outputName);
    } else if (kind === 'compress') {
      outputName = 'output.mp4'; mime = 'video/mp4'; ext = 'mp4'; label = '压缩视频预览';
      args = buildCompressArgs(inputName, outputName);
    } else {
      var fmt = $('audioFormat').value;
      outputName = 'output.' + fmt;
      mime = fmt === 'mp3' ? 'audio/mpeg' : (fmt === 'wav' ? 'audio/wav' : 'audio/mp4');
      ext = fmt; label = '音频预览（' + fmt + '）';
      args = buildAudioArgs(inputName, outputName);
    }

    try {
      var f = await ensureEngine();
      log('命令: ffmpeg ' + args.join(' '));
      setProgress(0, '写入输入文件');
      await f.writeFile(inputName, await readInput(currentFile));
      setProgress(0, '执行中');
      log('开始执行 ' + kind + '…');
      try {
        await f.exec(args);
      } catch (err) {
        if (kind === 'gif') {
          log('高质量 palette 流程失败，回退到简化 GIF 参数：' + err.message);
          var idx = args.indexOf('-vf');
          var simpleVf = 'fps=' + num('gifFps', 12, 1, 60) + ',scale=' + Math.round(num('gifWidth', 480, 64, 1920) / 2) * 2 + ':-2:flags=lanczos';
          args[idx + 1] = simpleVf;
          log('回退命令: ffmpeg ' + args.join(' '));
          await f.exec(args);
        } else {
          throw err;
        }
      }
      setProgress(100, '完成');
      log('执行结束，读取输出：' + outputName);
      var data = await f.readFile(outputName);
      showResult(data, mime, ext, label);
      log('完成，输出大小：' + humanSize(data.length));
      await f.deleteFile(inputName);
      await f.deleteFile(outputName);
      if (kind === 'gif') { try { await f.deleteFile('palette000.png'); } catch (e) {} }
    } catch (err) {
      var msg = String(err && err.message || err);
      log('ERROR: ' + msg);
      progressText.textContent = '失败：' + msg;
      progressText.classList.add('error');
      try { if (ffmpeg) { await ffmpeg.deleteFile(inputName); await ffmpeg.deleteFile(outputName); } } catch (e) {}
    } finally {
      progressText.classList.remove('error');
      setBusy(false);
    }
  }

  function chooseFile(file) {
    if (!file || busy) return;
    currentFile = file;
    fileMeta.textContent = '已选择：' + file.name + ' · ' + humanSize(file.size) + ' · ' + (file.type || '未知类型');
    setBusy(false);
    resetResult();
    setProgress(0, '文件已就绪');
    log('已选择文件：' + file.name);
  }

  dropzone.addEventListener('click', function () { fileInput.click(); });
  dropzone.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInput.click(); }
  });
  fileInput.addEventListener('change', function () { if (fileInput.files && fileInput.files[0]) chooseFile(fileInput.files[0]); });
  ['dragenter', 'dragover'].forEach(function (evt) {
    dropzone.addEventListener(evt, function (e) { e.preventDefault(); dropzone.classList.add('drag'); });
  });
  ['dragleave', 'drop'].forEach(function (evt) {
    dropzone.addEventListener(evt, function (e) { e.preventDefault(); dropzone.classList.remove('drag'); });
  });
  dropzone.addEventListener('drop', function (e) {
    var files = e.dataTransfer && e.dataTransfer.files;
    if (files && files[0]) chooseFile(files[0]);
  });

  btnGif.addEventListener('click', function () { runTask('gif'); });
  btnCompress.addEventListener('click', function () { runTask('compress'); });
  btnAudio.addEventListener('click', function () { runTask('audio'); });

  $('crfValue').textContent = '当前 ' + $('compressCrf').value;
  $('compressCrf').addEventListener('input', function () { $('crfValue').textContent = '当前 ' + this.value; });
  $('useBitrate').addEventListener('change', function () { $('compressBitrate').disabled = !this.checked; });
  [['gifAdvanced', 'gifParams'], ['compressAdvanced', 'compressParams'], ['audioAdvanced', 'audioParams']].forEach(function (pair) {
    $(pair[0]).addEventListener('change', function () { $(pair[1]).style.display = this.checked ? '' : 'none'; });
  });

  if (!FFmpeg) {
    setEngineState('vendor/ffmpeg.js 加载失败', 'error');
    log('ERROR: window.FFmpegWASM 不存在');
  } else {
    log('FFmpeg WASM 页面就绪，首次执行时加载引擎');
  }
  setBusy(false);
})();
