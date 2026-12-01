// local-start 页：纯静态说明页，无引擎逻辑。本模块只承载 i18n 字典。
// 含内嵌 <code>/<strong> 的元素，en 词条用 |...| 包裹的 HTML 形式（applyI18n 受控解析）。
const DICT = {
  zh: {},
  en: {
    'common.back': 'Home',
    'ls.title': 'Local Start Guide',
    'ls.desc': 'Every tool here is a pure front-end local page; you must open it through a local HTTP server. Double-clicking index.html over file:// will not work.',
    'ls.badge': 'No CDN · files never leave the browser',
    'ls.whyTitle': 'Why double-clicking index.html fails',
    'ls.whyBody': '|These pages use ES Modules (<code>&lt;script type="module"&gt;</code>) and <code>fetch()</code> to load local wasm / JS modules. The browser same-origin policy treats <code>file://</code> as an opaque origin, so module and resource loading is blocked.|',
    'ls.whyForms': 'Typical error output:',
    'ls.whyHint': '|A local server gives the page an <code>http://localhost</code> origin so modules and wasm load normally under the same-origin policy.|',
    'ls.normalTitle': 'Normal mode: one command to start',
    'ls.normalIn': 'In ',
    'ls.normalRoot': 'the project root',
    'ls.normalRun': ' open PowerShell / CMD and run:',
    'ls.normalVisit1': 'Open ',
    'ls.normalVisit2': ' in the browser and pick a tool from the list; SQLite can also be opened directly at ',
    'ls.normalVisit3': '.',
    'ls.normalHint': '|Note: <code>python -m http.server</code> is a built-in Python module — no pip install, no network. If PowerShell does not support <code>cd /d</code>, use <code>Set-Location \'D:\\wasm-toolbox\'</code>. In normal mode SQLite uses an in-memory database; data is cleared on reload.|',
    'ls.opfsTitle': 'Advanced start: SQLite OPFS persistence',
    'ls.opfsBody': '|The OPFS VFS requires <code>SharedArrayBuffer</code>, which needs COOP / COEP response headers. The SQLite tool directory ships a dedicated server (port 8082):|',
    'ls.opfsVisit1': 'Open ',
    'ls.opfsVisit2': ' in the browser. The page shows "OPFS persistent store"; tables and rows survive a page reload.',
    'ls.opfsHint': '|If the server does not send <code>Cross-Origin-Opener-Policy: same-origin</code> and <code>Cross-Origin-Embedder-Policy: require-corp</code>, the page clearly reports OPFS unavailable and falls back to in-memory — it never fakes persistence.|',
    'ls.privacyTitle': 'Offline & privacy',
    'ls.priv1': '|All wasm engine files ship with the project under local <code>vendor/</code> directories; page code references no CDN or external links.|',
    'ls.priv2': 'CSV / text content is parsed and processed only inside the browser; files never upload to any server.',
    'ls.priv3': '|In normal mode data lives only in page memory; in OPFS mode data lives in the OPFS area exclusive to the current origin (<code>http://localhost:8082</code>).|',
    'ls.priv4': 'The local server serves static files only — no accounts, no telemetry, no outbound calls; works offline.'
  }
};
window.__PAGE_I18N__ = DICT;
window.dispatchEvent(new CustomEvent('wb:page-dict'));
