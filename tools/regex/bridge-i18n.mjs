// regex 页桥接：把全站 lang-switch 接到页面自带的 applyI18n(lang)。
// 同时把页面 DICT 交给共享 applyI18n 兜底处理 data-i18n 文案。
function bridge() {
  const d = window.__regexTool && window.__regexTool.DICT;
  if (d && !window.__PAGE_I18N__) {
    window.__PAGE_I18N__ = d;
    window.dispatchEvent(new CustomEvent('wb:page-dict'));
  }
  const lang = (window.localStorage && localStorage.getItem('wb-lang')) || 'zh';
  if (window.__regexTool && typeof window.__regexTool.applyI18n === 'function') {
    window.__regexTool.applyI18n(lang);
  }
}
bridge();
window.addEventListener('wb:langchange', (e) => {
  const lang = (e.detail && e.detail.lang) || 'zh';
  if (window.__regexTool && typeof window.__regexTool.applyI18n === 'function') {
    window.__regexTool.applyI18n(lang);
  }
});
