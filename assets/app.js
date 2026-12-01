// app.js 位于 assets/，注册表位于 tools/，必须 ../ 回退一级。
// 渲染出的 href 是相对「文档 URL」(首页) 解析的，./tools/<id>/index.html 正确。
// i18n：卡片文案键在 tools/registry.js（nameI18nKey 等），英文词条在 assets/i18n.js SHARED_DICT。
import { TOOLS } from '../tools/registry.js';
import { applyI18n, getLang, t, SHARED_DICT } from './i18n.js';

const grid = document.getElementById('tool-grid');
const count = document.getElementById('tool-count');

// 注册表是本地静态数据；仍做最小转义，避免特殊字符破坏卡片 DOM。
function esc(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

function cardTexts(tool) {
  const lang = getLang();
  if (lang === 'zh') {
    return { name: tool.name, desc: tool.description, tags: tool.tags };
  }
  const name = SHARED_DICT.en[tool.nameI18nKey] || tool.name;
  const desc = SHARED_DICT.en[tool.descI18nKey] || tool.description;
  const tagsRaw = SHARED_DICT.en[tool.tagsI18nKey];
  const tags = tagsRaw ? tagsRaw.split(',') : tool.tags;
  return { name, desc, tags };
}

function renderCards() {
  if (!grid) return;
  grid.innerHTML = TOOLS.map((tool) => {
    const { name, desc, tags } = cardTexts(tool);
    return `
    <a class="card" href="${esc(tool.href)}" aria-label="${esc(name)}">
      <div class="card-icon" aria-hidden="true">${esc(tool.icon)}</div>
      <div class="card-body">
        <h2>${esc(name)}</h2>
        <p>${esc(desc)}</p>
        <div class="tags">${tags.map((tag) => `<span>${esc(tag)}</span>`).join('')}</div>
      </div>
      <span class="card-arrow" aria-hidden="true">→</span>
    </a>`;
  }).join('');
  if (count) count.textContent = String(TOOLS.length);
}

renderCards();
applyI18n();
window.addEventListener('wb:langchange', renderCards);
