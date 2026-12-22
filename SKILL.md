---
name: daigakus-template
description: daigakus.com のホームページテンプレート（Astro）を作る・直すときに使う。content.json の契約、必須ページ、問い合わせフォーム、モジュールの表示、外部読み込みの禁止、提出物の規則と検査コマンドをまとめている。テンプレートの新規作成、デザイン変更、ページ追加、提出前チェックを AI に依頼するときに読む。
---

# daigakus.com テンプレート制作スキル

このリポジトリ（`daigakus-template-starter` / スターターパック）は、daigakus.com のテンプレートを 1 つ作るための独立した Astro プロジェクトです。
公開テンプレートリポジトリ（`https://github.com/masamunet/daigakus-template-starter`）から「Use this template」で新規リポジトリを作成するか、スターターパック（zip）を展開して使い始めます。
お客様（テナント）が管理画面で入力した内容が `content.json` として届き、`astro build` で静的 HTML を作ります。

## 最初に読むもの

1. `GUIDE.md` — 仕様の正本。迷ったらここに従う
2. `docs/REFERENCE.md` — 標準セクション（`site`）と標準モジュールの項目一覧（`pnpm exec daigakus-template schema` でも同じ内容）
3. `template.json` と `src/lib/content.ts` — このテンプレートが受け取る値と、その読み込み方
4. `sample/content.json` と `sample/minimal.json` — 確認に使う入力の例

## この案件の形

- テンプレートは「`content.json` を読んで HTML を作る Astro プロジェクト」。**サーバーで動くコードは持たない**（`output: 'static'`）
- ビルドはネットワークなしで行われる。ビルド中に外部 API・CDN・フォントを取りに行けない
- 入力フォームはプラットフォームが用意する。テンプレートの仕事は「入力された値をどう見せるか」
- お客様が編集する内容は、必ず `site`（標準セクション）・`modules`（モジュール）・`template.json` の `schema`（テンプレート独自項目）として宣言する。宣言していない固定文言・画像はテンプレートに直接書いてよい（お客様は編集できない）
- 標準セクションの項目を `schema` に複製しない

## 制作ケース別の進め方

依頼内容に応じて、最初にどのケースに該当するかを判定し、適切な設計・リポジトリ運用で進める。

### ケース A: ゼロベースで汎用テンプレートを作る（複数業種・公開向け）

- **リポジトリ**: Public / Private どちらでも可
- **設計方針**: `site` と標準モジュールを主軸にし、`template.json` の `schema` は配色・レイアウト・汎用キャッチなど共通設定に留める。特定の店名・業種固有の文言・画像をテンプレートに直書きしない
- **検証**: `pnpm dev` の「業種別の見本（24 業種）」と「崩れやすい場合（`edge:empty` / `edge:max` / `edge:noimage`）」をすべて確認し、写真なし・長文・最小入力で破綻しないようにする

### ケース B: ゼロベースで独自（オリジナル）テンプレートを作る（特定テナント専用）

- **リポジトリ**: 特定のお客様・子テナント専用のため、**GitHub では Private（非公開）リポジトリ**として作成・管理する
- **設計方針**: 「お客様が管理画面で更新したい箇所」だけを `site`・`modules`・`template.json` の `schema` に宣言する。ブランドストーリーや固定ページ・独自演出（GSAP・Three.js・専用アセット等）は `src/` や `public/` に直接書いてよい
- **必須契約**: 独自デザインでも、必須ページ（`/`・`/news/`・`/about/`・条件付き `/faq/` `/contact/` `/legal/*`）、`createContract2Extras`、問い合わせフォーム契約、外部読み込み禁止は**例外なく守る**

### ケース C: 既存サイトをテンプレートに変換する（再現度の濃淡あり）

既存の HTML/CSS/JS・WordPress・LP・Astro サイトを移植する場合は、作業前に**再現度レベル**を確認・合意する。

| レベル | 想定用途 | 作り方とデータの切り分け |
| --- | --- | --- |
| **Level 1: 完全再現** | 既存サイトをそのまま引越し（子テナント専用・Private リポジトリ） | 見た目・アニメーション・ページ構成・固定文言/画像を忠実に移植し、更新が必要な部分（お知らせ・会社情報・営業時間・問い合わせ・一部設定）だけを `site` / `schema` に紐づける |
| **Level 2: デザイン踏襲** | 雰囲気を残しつつ CMS 化 | レイアウト・配色・タイポグラフィを踏襲し、テキスト・画像・一覧は `site` / `modules` / `schema` に置き換えて管理画面から編集可能にする |
| **Level 3: エッセンス抽出** | 既存サイトを参考に汎用テンプレート化 | 構成やデザインの型だけを参考にし、固有名詞・固定画像を外して汎用テンプレート（ケース A）として再設計する |

変換時の必須チェック:
- **外部読み込みの排除**: Google Fonts・CDN の CSS/JS・外部スクリプト・Google マップ iframe 等はすべて削除し、npm パッケージ（`@fontsource/*` 等）や `public/` へのローカル同梱、または公式部品（`MapEmbed` / `ExternalEmbed`）へ置換する
- **フォームの差し替え**: 既存の問い合わせフォーム（Contact Form 7・Formrun 等）を `tenant.formEndpoint` へのネイティブ POST 契約に置き換える
- **不足ページの補完**: 既存サイトに無い場合でも、`/news/`・`/about/`・条件付き `/faq/`・`/contact/`・`/legal/*`・追加モジュール・`createContract2Extras` を必ず組み込む
- **元のサイトが daigakus.com で公開済みなら**: `DAIGAKUS_API_KEY=… pnpm dev --site <スラッグ>` で、最後に公開した内容（文言・写真・モジュール）を表示しながら作る（SDK 0.7.0 以降。古ければ `pnpm update-sdk`）。`template.json` で増やした項目・合わない値は仮の値で表示され、切替バーに一覧が出るので、新しい項目には既定値か空のときの表示を用意する。**お客様の内容を `sample/*.json` に書き写さない**（`sample/` は提出物に入る。`sample/` は架空の内容のまま）

## 絶対に守る決まり

1. **`contract` は `2`**。省略すると旧形式になり `site` と `modules` が届かない
2. **必須ページを出す**: `/`・`/news/`・`/about/` は常に。`/faq/` は `site.faq.items` が 1 件以上のとき、`/contact/` は `site.contact.enabled` のとき、`/legal/privacy/`・`/legal/terms/`・`/legal/tokushoho/` はそれぞれ `enabled` のとき。記事（`/articles/`）と独自ページ（`customPages`）は `createContract2Extras(doc, site)`（`@daigakus/shared/render`）で出し、独自ページの公開状態（`published` / `unlisted` / `draft`）に応じて出力・メニュー・`sitemap.xml`・`noindex` を連動させる。条件を満たさないページは出さず、ナビからも消す。独自ページを出せるなら `template.json` に `"freePages": true`（テンプレートが自分で使う一番上の URL があれば `{ "reservedSlugs": [...] }`）を書く。お客様が作ったページはテンプレートのページの後ろに並べ、`.dg-page` の `--dg-*` 変数でテンプレートの色・書体に合わせる
3. **追加されたモジュールをすべて出す**。`template.json` の `modules` に書いたものは専用デザイン、それ以外は `moduleDisplaySections()` の汎用表示（`src/components/modules/Generic.astro`）。標準ページと衝突する id（`RESERVED_MODULE_SLUGS`）はページを作らない。`BANNER_MODULES`（`notice`）はページを作らず、レイアウトで全ページの上部に `noticeBanner` を出す
4. **問い合わせフォームの契約を変えない**: `method="post"`、`action` は `tenant.formEndpoint`、name は `name`・`email`・`phone`・`subject`・`body` と、ボット対策の見えない `website`
5. **外部の JS・CSS・フォント・iframe を読み込まない**。必要なものは同梱する。地図埋め込み・解析タグも不可
6. **Markdown は必ずサニタイズ**してから `set:html`。`src/lib/markdown.ts` を使う。Markdown 以外の入力値は `{value}` で出す
7. **入力 URL は `safeHttpUrl()` を通す**。`javascript:` などを `href` に入れない
8. **`vendor/daigakus-shared.tgz` を改変しない**（サーバーが配布物と sha256 で照合する）
9. **依存は npm レジストリのバージョン指定だけ**（SDK の `file:./vendor/daigakus-shared.tgz` を除く）。`overrides`・`resolutions`・`pnpm.*`・`.npmrc`・`pnpm-workspace.yaml`・`patches/` は使えない
10. **`template.json` の `id` を `starter` のまま提出しない**。`id` は最初に提出した人が永久に所有する。変更したら `sample/*.json` の `template.id` も揃える。`version` は `x.y.z` で、直したら必ず上げる（同じ版は上書きできない）

## 進め方

1. `GUIDE.md` と `src/` を読み、`template.json` の `id`・`name`・`description`・`version` を案件のものに変える
2. `pnpm install --ignore-scripts` → `pnpm dev` で `http://localhost:4321` を確認する
   - 画面左下の「見本」で、業種別の見本（24 業種）と「崩れやすい場合」（必須だけ・すべて上限・上限＋写真なし）に切り替えて確認する。`--preset <id>` / `--edge empty|max|noimage` で最初から選べる（id は `daigakus-template presets`）
3. `src/` のレイアウト・CSS・コンポーネントを作り替える。値は `src/lib/content.ts` から import する（`content.json` を直接読まない）
4. `template.json` の `schema` に、見た目の設定や独自コンテンツの入力欄を足す。**すべての項目に妥当な既定値**を用意するか、未入力でも崩れない表示にする
5. 提出前に必ず検査する（下のコマンド）。エラーが 0 になるまで直す
6. 変更内容と、実行した検査の結果を短く報告する（どのファイルを変えたか、`pnpm check` / `pnpm build` / `pnpm pack:zip` の結果）

## コマンド

| コマンド | すること |
| --- | --- |
| `pnpm dev [--sample 名前 \| --preset id \| --edge 種類]` | プレビュー。左下の切替バーで見本・デザイン設定を切り替え（`--no-toolbar` でなし） |
| `pnpm dev --site スラッグ` | 公開中のサイトの最後に公開した内容で表示（`DAIGAKUS_API_KEY`。持ち主・承認済みの代理店のサイトだけ）。お客様の内容を `sample/` に書き写さない |
| `pnpm check` | 提出前の静的検査＋すべての sample の検証＋`astro check` |
| `pnpm build` | すべての sample で審査と同じテストビルド。必須ページ・フォーム・外部読み込みを検査 |
| `pnpm pack:zip` | 検査とテストビルドのあと `submit/<id>-<version>.zip` を作る |
| `pnpm upload` | 作った zip を API キー（`DAIGAKUS_API_KEY`）でアップロードする |
| `pnpm update-sdk` | 最新の SDK（`vendor/daigakus-shared.tgz`）を取得して更新する |
| `pnpm exec daigakus-template schema` | 標準セクション・標準モジュールの項目一覧 |

`pnpm dev` は保存で自動再読み込みされる。`--date YYYY-MM-DD` でビルド日を固定できる（ピン留めお知らせの確認用）。

## 見た目と品質の目安

- スマートフォン幅（360px 前後）で読める・押せる。ボタンやリンクは高さ 44px 程度
- 本文のコントラストは 4.5:1 以上
- 画像は `media[id].alt` を `alt` に入れる。装飾画像は `alt=""`
- 空の項目は見出しごと出さない（「崩れやすい場合 › 必須の項目だけ」と `sample/minimal.json` で確認）
- 文字を画像に焼き込まない（お客様が差し替えられなくなる）
- 行動ボタン（`resolveCtaButtons(site)`）はトップの目立つ位置に出す
- `thumbnail.png` は 1200x630・2MB まで。テンプレートの見た目に差し替える

## 提出前チェックリスト

- [ ] `pnpm check` がエラーなし
- [ ] `pnpm build` がすべての sample で通る
- [ ] `pnpm dev` の切替バーで「崩れやすい場合」の 3 つと業種別の見本をいくつか見て崩れない
- [ ] 必須ページが条件どおりに出る。ナビのリンク先が存在する
- [ ] フォームの `action`・`method`・name が契約どおり
- [ ] 外部の読み込みが 0（JS・CSS・フォント・iframe）
- [ ] `template.json` の `id` が `starter` ではない。`version` を上げた
- [ ] `vendor/daigakus-shared.tgz` を触っていない
- [ ] `pnpm pack:zip` が通り、`submit/` に zip ができた

## よくある失敗

| 症状 | 対処 |
| --- | --- |
| `content.json does not satisfy template.json` | sample の `data` が `schema` と合っていない。`pnpm check` の指摘箇所を直す |
| `/faq/ が出力されていません` など | そのページを出す条件（`site.faq.items` など）を満たす sample で出力していない |
| `外部のファイルを読み込んでいます` | フォント・JS を同梱し、相対パスで読み込む |
| `pnpm-workspace.yaml は同梱できません` | 削除する。`pnpm install --ignore-scripts` を使う（`pnpm pack:zip` も自動で除外する） |
| `pnpm-lock.yaml` の SDK の検証値（integrity）が合わない | `pnpm update-sdk` か `pnpm install --no-frozen-lockfile --ignore-scripts` を実行して zip を作り直す（CI と判断された環境の pnpm は lockfile を直さずに終わることがある） |
| SDK が配布物と一致しない | スターターパックの `vendor/` をそのまま使う。古い場合は `pnpm update-sdk`（または新しいスターターパックの `vendor/` に差し替え）を実行して `pnpm install --ignore-scripts` |

## してはいけないこと

- プラットフォームの仕様（`site` の項目名・フォームの送信先・モジュールのデータ形）を変える
- 審査を通すために検査を回避する（除外設定・独自スクリプト・外部からの取得）
- 依頼されていない大量のサンプル画像や、権利の不明な素材を追加する
- 既存のお客様の入力が壊れる `schema` の変更（キーの削除・必須化）を、版を上げずに行う

仕様と食い違う点や、判断できない点は、実装を進める前に質問する。
