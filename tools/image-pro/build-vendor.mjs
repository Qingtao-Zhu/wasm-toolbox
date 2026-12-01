// esbuild 配置：把 @imagemagick/magick-wasm 的 ESM glue 打成单文件 vendor/magick-wasm.mjs。
// 注意：glue 里 wasm 定位默认依赖 import.meta.url（打包后指向 vendor/ 自身），为保证零猜错，
// 初始化时由 app.js 显式传 new URL('magick.wasm', import.meta.url)。
// 用法（在 tools/image-pro/ 下）：npm run build:vendor
import esbuild from 'esbuild';

await esbuild.build({
  entryPoints: ['node_modules/@imagemagick/magick-wasm/dist/index.js'],
  outfile: 'vendor/magick-wasm.mjs',
  bundle: true,
  format: 'esm',
  platform: 'browser',
  target: 'es2020',
  minify: false,
  legalComments: 'none',
  logLevel: 'info'
});
console.log('vendor/magick-wasm.mjs built.');
