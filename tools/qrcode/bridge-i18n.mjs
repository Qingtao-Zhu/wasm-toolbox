// qrcode 页桥接：把 app.js 暴露的 __qrTools.DICT 接到全站 lang-switch。
// lang-switch.js 的 init 在 DOM ready 后立即 applyI18n(window.__PAGE_I18N__)，而 app.js 与本桥接都是 module（按序执行），
// 本桥接执行时 __qrTools 已存在；再监听 wb:langchange 做切换重渲染（app.js 内部若已监听则以其为准，此处只兜底 data-i18n 文案）。
import { applyI18n } from '../../assets/i18n.js';

function bridge() {
  const d = window.__qrTools && window.__qrTools.DICT;
  if (d && !window.__PAGE_I18N__) {
    window.__PAGE_I18N__ = d;
    applyI18n(d);
  }
}
bridge();
window.addEventListener('wb:langchange', () => {
  const d = window.__qrTools && window.__qrTools.DICT;
  if (d) applyI18n(d);
});
