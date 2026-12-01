// image-pro 页桥接：把 app.js 暴露的 __imagePro.DICT / applyI18n 接到全站 lang-switch。
// image-pro 的 applyI18n(lang) 是页内实现（zh/en 两套 DICT），这里双通道：
//   1) 初始按当前语言调用页内 applyI18n（覆盖动态徽标等）；
//   2) 把 DICT 挂 __PAGE_I18N__，lang-switch 的共享 applyI18n 兜底静态 data-i18n。
function bridge() {
  const d = window.__imagePro && window.__imagePro.DICT;
  if (d && !window.__PAGE_I18N__) {
    window.__PAGE_I18N__ = d;
    window.dispatchEvent(new CustomEvent('wb:page-dict'));
  }
  const lang = (window.localStorage && localStorage.getItem('wb-lang')) || 'zh';
  if (window.__imagePro && typeof window.__imagePro.applyI18n === 'function') {
    window.__imagePro.applyI18n(lang);
  }
}
bridge();
window.addEventListener('wb:langchange', (e) => {
  const lang = (e.detail && e.detail.lang) || 'zh';
  if (window.__imagePro && typeof window.__imagePro.applyI18n === 'function') {
    window.__imagePro.applyI18n(lang);
  }
});
