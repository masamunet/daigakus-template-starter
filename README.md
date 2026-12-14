# daigakus.com テンプレート スターターパック（`daigakus-template-starter`）

daigakus.com（個人店舗・中小企業向けのホームページサービス）のテンプレートを作るための独立リポジトリ / スターターパックです。
このまま動く「スターター」テンプレートと、開発ツール `daigakus-template`、仕様書が入っています。

- GitHub テンプレートリポジトリ: https://github.com/masamunet/daigakus-template-starter （「Use this template」で自分のリポジトリを作成できます）
- 仕様書: [GUIDE.md](./GUIDE.md)（ウェブ版: https://daigakus.com/partners/developers ）
- 項目の一覧: [docs/REFERENCE.md](./docs/REFERENCE.md)（`pnpm exec daigakus-template schema` でも表示できます）
- AI と一緒に作る: [SKILL.md](./SKILL.md)（Claude Code などのコーディングエージェントに渡す要点。ウェブ版: https://daigakus.com/partners/developers/skill.md ）

## 必要なもの
- Node.js 22 以上
- pnpm 9 以上（`corepack enable` で使えます。審査は pnpm で依存を入れるので、npm・yarn は使えません）

## はじめかた

GitHub の **「Use this template」** から自分のリポジトリを作成して `git clone` するか、スターターパック（zip）を展開して始めます。
特定のお客様（子テナント）専用のオリジナルテンプレートを作る場合は、GitHub で **Private（非公開）リポジトリ** として作成してください。

このリポジトリは、次の 3 つの作り方すべてに対応しています（詳細は [GUIDE.md](./GUIDE.md) §3.1・[SKILL.md](./SKILL.md) を参照）。

- **ゼロベースで汎用テンプレートを作る**（複数業種向け）
- **ゼロベースで独自テンプレートを作る**（特定のお客様・子テナント専用）
- **既存サイトをテンプレートに変換する**（完全再現〜デザイン踏襲・汎用化まで）

```sh
cd <your-template-repo>
pnpm install --ignore-scripts   # 審査と同じ入れ方（依存のビルドスクリプトは動かしません）
pnpm dev                        # http://localhost:4321 でプレビュー（左下の「見本」で業種別の見本・崩れやすい場合に切り替え）
DAIGAKUS_API_KEY=dgk_… pnpm dev --site my-shop   # 公開中のサイトの内容で表示（自分のサイト・承認済みのお客様だけ。GUIDE.md §4.2）
```

1. `template.json` の `id`（英小文字・数字・ハイフン）・`name`・`description` を、あなたのテンプレートのものに変えます。`sample/*.json` の `template.id` も同じ値にします
2. `src/` を自由に作り替えます。保存するとブラウザが自動で更新されます
3. 別の内容で確かめるときは、プレビュー画面の左下の「見本」から選びます（24 業種の見本と、必須だけ・すべて上限・写真なしの自動の見本）。`sample/` に JSON を足すと、そこにも並びます

## 提出まで
```sh
pnpm check      # 提出前の検査（ファイル構成・template.json・sample・型チェック）
pnpm build      # sample/*.json すべてで審査と同じテストビルドをして、必要なページが出ているか確かめる
pnpm pack:zip   # 検査とテストビルドのあと、submit/<id>-<version>.zip を作る
pnpm upload     # （任意）DAIGAKUS_API_KEY を設定して CLI から直接アップロード
```
できた zip は、代理店の管理画面（`/partner`）の「新規提出」または `pnpm upload`（要 API キー: `/partner/api-keys`）から提出します（プロ・MAX のお客様は、ご自身の管理画面 `/app/template`、または `/app/template/api-keys` で発行した API キーを使って `pnpm upload` で直接アップロードすることもできます）。
SDK を最新化したいときは `pnpm update-sdk && pnpm install --ignore-scripts` を実行してください。

## 中身
| パス | 内容 |
| --- | --- |
| `template.json` | テンプレートの名前・バージョンと、テンプレート独自の設定項目（配色・特長など） |
| `GUIDE.md` | 仕様書。迷ったらこれに従います |
| `SKILL.md` | AI コーディングエージェント（Claude Code など）向けの要点。`GUIDE.md` の要約と守るべき決まり |
| `thumbnail.png` | テンプレート一覧に出す画像（1200x630）。差し替えてください |
| `src/lib/content.ts` | content.json を読んで検証し、ページで使う値を用意する |
| `src/lib/markdown.ts` | Markdown を安全な HTML にする（許可リスト方式） |
| `src/pages/` | トップ・お知らせ・会社概要/店舗情報・FAQ・問い合わせ・規約類・モジュールのページ、404・sitemap・robots |
| `sample/content.json` | テスト用の内容（審査のテストビルドにも使われます）。写真は `sample/public/media/`（CC0） |
| `sample/minimal.json` | ほとんど空のサイト。入力が少ないお客様でも崩れないかの確認用 |
| `vendor/daigakus-shared.tgz` | SDK（検証の関数と開発ツール）。**改変せずに**そのまま提出物に入れます |
