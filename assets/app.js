// app.js 位于 assets/，注册表位于 tools/，必须 ../ 回退一级。
// 注意：渲染出的 href 是相对「文档 URL」(首页) 解析的，./tools/<id>/index.html 正确。
import { TOOLS } from '../tools/registry.js';

const grid = document.getElementById('tool-grid');
const count = document.getElementById('tool-count');

// 注册表是本地静态数据；仍做最小转义，避免特殊字符破坏卡片 DOM。
function esc(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

if (grid) {
  grid.innerHTML = TOOLS.map((tool) => `
    <a class="card" href="${esc(tool.href)}" aria-label="${esc(tool.name)}">
      <div class="card-icon" aria-hidden="true">${esc(tool.icon)}</div>
      <div class="card-body">
        <h2>${esc(tool.name)}</h2>
        <p>${esc(tool.description)}</p>
        <div class="tags">${tool.tags.map((tag) => `<span>${esc(tag)}</span>`).join('')}</div>
      </div>
      <span class="card-arrow" aria-hidden="true">→</span>
    </a>
  `).join('');
  if (count) count.textContent = String(TOOLS.length);
}
