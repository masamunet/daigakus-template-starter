import { resolve } from 'node:path';
import { defineConfig } from 'astro/config';

// 静的出力。outDir はプラットフォームが `astro build --outDir <dir>` で指定する。
// サンプル（このテンプレートの sample/*.json）でビルドするときだけ、サンプル写真のある sample/public を使う。
// public/ はテナントのサイトに必ず含まれるので、サンプル写真を置かない。
const sampleDir = resolve('sample') + '/';
const content = process.env.DAIGAKUS_CONTENT ? resolve(process.env.DAIGAKUS_CONTENT) : '';

export default defineConfig({
  output: 'static',
  devToolbar: { enabled: false },
  publicDir: content.startsWith(sampleDir) ? './sample/public' : './public',
});
