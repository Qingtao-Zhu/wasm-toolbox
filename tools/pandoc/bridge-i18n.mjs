// pandoc 页桥接：把 app.js 暴露的 __pandoc.DICT 接到全站 lang-switch。
import { applyI18n } from '../../assets/i18n.js';

function bridge() {
  const d = window.__pandoc && window.__pandoc.DICT;
  if (d && !window.__PAGE_I18N__) {
    window.__PAGE_I18N__ = d;
    applyI18n(d);
  }
}
bridge();
window.addEventListener('wb:langchange', () => {
  const d = window.__pandoc && window.__pandoc.DICT;
  if (d) applyI18n(d);
});
