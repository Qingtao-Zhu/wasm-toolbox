// 语言切换控件：注入每页顶栏 + 首页 hero 区；持久化到 localStorage（wb-lang），刷新/换页保持。
// 依赖 assets/i18n.js（同一目录）。
import { getLang, setLang, applyI18n } from './i18n.js';

function label(lang) {
  return lang === 'en' ? '中文' : 'English';
}

function makeButton() {
  const btn = document.createElement('button');
  btn.id = 'lang-switch';
  btn.className = 'lang-switch';
  btn.type = 'button';
  const sync = () => { btn.textContent = label(getLang()); };
  btn.addEventListener('click', () => {
    setLang(getLang() === 'zh' ? 'en' : 'zh');
  });
  window.addEventListener('wb:langchange', sync);
  sync();
  return btn;
}

function injectTopbar() {
  const nav = document.querySelector('.topbar .nav');
  if (!nav || document.getElementById('lang-switch')) return;
  nav.appendChild(makeButton());
}

function init() {
  document.documentElement.lang = getLang() === 'en' ? 'en' : 'zh-CN';
  injectTopbar();
  // 页面自身的 DICT 挂在 window.__PAGE_I18N__（由各页 app.js 设置；本脚本在其后加载时 DOM 已就绪）。
  const pageDict = window.__PAGE_I18N__ || null;
  applyI18n(pageDict);
  // app.js 可能晚于本脚本设置 __PAGE_I18N__（module 顺序问题），监听一个一次性的注册事件兜底。
  window.addEventListener('wb:page-dict', () => applyI18n(window.__PAGE_I18N__ || null));
  window.addEventListener('wb:langchange', () => applyI18n(window.__PAGE_I18N__ || null));
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
