# テンプレート制作ガイド

daigakus.com のテンプレートを作る方のための仕様書です。スターターパックの `GUIDE.md` と、ウェブ版（https://daigakus.com/partners/developers ）は同じ内容です。

## 1. しくみ

daigakus.com のお客様（テナント）は、管理画面のフォームに店名・営業時間・お知らせ・メニューなどを入力します。
公開ボタンを押すと、プラットフォームがその内容を **content.json** に書き出し、テンプレートを **Astro の静的ビルド**にかけて、できた HTML をそのまま配信します。

```
お客様の入力 ─→ content.json ─→ astro build（あなたのテンプレート）─→ 静的な HTML・CSS
```

- テンプレートは「content.json を読んで HTML を作る Astro プロジェクト」です。サーバーで動くコードはありません
- ビルドはネットワークに繋がっていない環境で行います。ビルド中に外部の API や CDN へ取りに行くことはできません
- 入力欄（フォーム）はテンプレートが作るのではなく、プラットフォームが用意します。テンプレートは **入力された値をどう見せるか** を担当します

テンプレートが受け取る内容は 3 種類です。

| 種類 | 中身 | 決めるのは |
| --- | --- | --- |
| 標準セクション（`site`） | 基本情報・所在地・営業時間・SNS・行動ボタン・お知らせ・よくある質問・問い合わせ・規約類 | 全テンプレート共通（daigakus） |
| モジュール（`modules`） | メニュー・商品情報・空室情報・スケジュール・事例紹介など、お客様が追加・削除する部品 | daigakus と代理店 |
| テンプレート設定（`data`） | 配色・レイアウトの選び方・トップの見せ方・独自のコンテンツ項目など、そのテンプレート独自の項目 | あなた（`template.json` の `schema`） |

お客様はテンプレートを切り替えても、標準セクションとモジュールの内容はそのまま引き継がれます。プラットフォームが決めるのは**入力欄とデータの受け渡し**だけで、**レイアウトと見せ方は自由**です。

自由にできること:

- レイアウト（1 カラム / 2 カラム / 非対称、セクションの順序・余白・グリッド）、CSS、コンポーネント分割、画像、同梱フォント
- 同梱した JavaScript による軽い動き（外部の読み込みは不可。§10）
- `template.json` の `schema` に、配色・レイアウトの選び方・トップの見せ方などの見た目の項目を追加する
- `schema` に、そのテンプレートだけのコンテンツ項目（例: 「お店のこだわり」）を追加する（標準セクションと重複させない）
- 固定文言のページを追加する（お客様が編集しない紹介ページなど。標準セクションのページは必須のまま残します）

変えられないこと:

- 標準セクションのページを出すこと、追加されたモジュールをすべて表示すること（§8・§9）
- 問い合わせフォームの送信先・フィールド名（§11）
- 外部の JS・CSS・フォント・iframe を読み込まない（§10）
- サーバーで動くコードを持たない（静的ビルドのみ）

「自由なレイアウト」と「お客様が編集できる項目」は別です。レイアウトは自由ですが、**お客様が編集する内容は必ず入力欄（標準セクション・モジュール・`schema`）として宣言**します。宣言していない文言・画像はテンプレートに直接書いてよく、お客様は編集できません（1 社専用のテンプレートでは、固定の紹介ページを作るのに使えます）。

## 2. 用意するもの

- Node.js 22 以上
- pnpm 9 以上（`corepack enable` で使えます）。審査では pnpm で依存を入れるので、lockfile は `pnpm-lock.yaml` が必要です
- Astro（5 系）の基本的な知識。スターターは Astro 5・素の CSS で書いています

## 3. はじめかた

テンプレート開発は、公開テンプレートリポジトリから自分のリポジトリを作る方法（推奨）と、スターターパック（zip）をダウンロードする方法の 2 通りがあります。

1. **リポジトリを用意する**
   - **方法 A（推奨・GitHub）**: 公開テンプレートリポジトリ（https://github.com/masamunet/daigakus-template-starter ）の「Use this template」から自分のリポジトリを作成して `git clone` します。特定のお客様専用のオリジナルテンプレートを作る場合は、作成時に **Private（非公開）** を選んでください
   - **方法 B（zip）**: スターターパック（https://app.daigakus.com/developers/starter ）をダウンロードして展開します
2. プロジェクトのディレクトリに移動して、依存を入れます

   ```sh
   pnpm install --ignore-scripts
   pnpm dev
   ```

   `http://localhost:4321` で、`sample/content.json` の内容のサイトが表示されます。ファイルを保存するとブラウザが自動で更新されます。
   ページ左下の「見本」から、ほかの業種の内容・崩れやすい場合・デザイン設定に切り替えられます（§4.1）
3. `template.json` の `id`・`name`・`description` を変えます。`id` はテンプレートの識別子で、**最初に提出した方が永続的に所有します**（英小文字で始まる 2〜31 文字の英小文字・数字・ハイフン）。`sample/*.json` の `template.id` も同じ値にします
4. `src/` を作り替えます。`src/lib/content.ts` が値の準備をしているので、ページはそこから import して使います

`--ignore-scripts` を付けるのは、審査と同じ条件にするためです（付けないと pnpm 11 は依存のビルドスクリプトについて確認を求め、`pnpm-workspace.yaml` を作ります。このファイルは提出物に入れられませんが、`pnpm pack:zip` は自動で除外します）。

### 3.1 作るテンプレートの種類と進め方（3 つのケース）

作る目的に合わせて、次の 3 つの進め方から選べます（どれも同じスターターリポジトリから始められます）。

| ケース | 向き | リポジトリ公開設定 | 設計・検証のポイント |
| --- | --- | --- | --- |
| **A. ゼロベースで汎用テンプレート** | 不特定多数のテナント向け・テンプレート配布 | Public / Private | `site` と標準モジュールを中心に設計し、特定の業種・店名を直書きしない。`pnpm dev` の「業種別の見本（24 業種）」と「崩れやすい場合（3 種）」すべてで崩れないことを確認する |
| **B. ゼロベースで独自テンプレート** | 特定のお客様・子テナント専用（オリジナル） | **Private（非公開）推奨** | お客様が更新したい箇所だけを `site`・`modules`・`schema` にし、固定ページやブランド演出（独自画像・動き）は `src/`・`public/` に直書きできる。必須ページ・フォーム契約・外部読み込み禁止は同じく必須 |
| **C. 既存サイトをテンプレートに変換** | WordPress・静的 HTML・LP の移行 | 用途に応じる（専用なら **Private**） | 再現度に応じて「完全再現（見た目・文言を維持し更新部のみ CMS 化）」「デザイン踏襲（CMS 項目へ全面置換）」「エッセンス抽出（汎用化）」を決め、外部 CDN・iframe・外部フォームをすべて同梱・公式契約へ置き換える |

## 4. 開発ツール

SDK（`vendor/daigakus-shared.tgz`）に入っているコマンド `daigakus-template` です。スターターの `package.json` に短縮のスクリプトがあります。

| コマンド | スクリプト | すること |
| --- | --- | --- |
| `daigakus-template dev [--sample 名前 \| --preset id \| --edge 種類]` | `pnpm dev` | プレビュー用の開発サーバー。左下の切替バーで見本を切り替えられる（§4.1）。最初に表示する見本を `--sample minimal`・`--preset garage`・`--edge max` で選べる。`--no-toolbar` で切替バーなし |
| `daigakus-template dev --site スラッグ` | `pnpm dev --site スラッグ` | 公開中のサイトの内容で表示する（§4.2）。API キー（`DAIGAKUS_API_KEY`）が必要 |
| `daigakus-template presets` | | 業種別の見本の一覧（id・業種・見本の名前） |
| `daigakus-template build [--sample 名前 \| --all]` | `pnpm build`（`--all`） | 審査と同じテストビルド。出力に必要なページ・問い合わせフォームの契約・外部ファイルの読み込みを検査する |
| `daigakus-template check [--typecheck]` | `pnpm check` | 提出前の検査（ファイル構成・package.json・lockfile・template.json・すべての sample）。`--typecheck` で `astro check` も |
| `daigakus-template pack [--no-build]` | `pnpm pack:zip` | 検査とテストビルドのあと、提出用の `submit/<id>-<version>.zip` を作る |
| `daigakus-template upload [--file <zip>]` | `pnpm upload` | 作った zip を API キー（`DAIGAKUS_API_KEY`）で直接アップロードする |
| `daigakus-template update-sdk` | `pnpm update-sdk` | 最新の SDK（`vendor/daigakus-shared.tgz`）を取得して差し替え、`pnpm-lock.yaml` も合わせる |
| `daigakus-template schema` | | 標準セクションと標準モジュールの項目一覧（Markdown） |

共通のオプション: `--date YYYY-MM-DD`（ビルド日を固定。ピン留めお知らせの期限の確認などに使う）。

検査の規則はサーバーの受付と同じ関数を使っています。手元の `pnpm pack:zip` が通れば、サーバーの自動検査も（SDK の改変がない限り）通ります。


### 4.1 プレビューの見本（本来は管理画面から入る情報）

公開されるサイトでは、店名・紹介文・営業時間・お知らせ・写真などはお客様が管理画面で入力し、`content.json` としてテンプレートに渡されます。手元のプレビューでは、その代わりになる「見本」を次の 3 種類から選べます。`pnpm dev` の画面の左下にある「見本」を押すと切り替えられ、開発サーバーを起動し直す必要はありません。

| 見本 | 中身 | 確かめること |
| --- | --- | --- |
| このテンプレートの見本 | `sample/*.json`（あなたが用意するもの） | 想定どおりの見た目になるか |
| 業種別の見本 | 飲食・美容・整備・教室・士業・自治会など 24 業種の、標準セクション・モジュール・写真（SDK に同梱。写真はすべて CC0） | 想定と違う業種のお客様が使っても破綻しないか。写真の無い業種（ピアノ教室・町内会）もあります |
| 崩れやすい場合 | 項目の定義から自動で作る内容: 「必須の項目だけ（ほぼ空）」「すべての項目が上限（文字数・件数）」「上限＋写真なし」 | 空の項目の見出しが残らないか、長い文・区切りのない英数字・URL・件数の多い一覧ではみ出さないか、横長・縦長の写真で崩れないか |

- 業種別の見本と崩れやすい場合でも、テンプレート固有の設定（`template.json` の `schema`）は `sample/content.json` の `data` を使います（「崩れやすい場合」は設定も同じ規則で埋めます）
- `template.json` の選択肢（select）とオン・オフ（boolean）の項目は、切替バーの「デザイン設定」でその場で変えられます。`sample/*.json` は書き換わりません
- 「崩れやすい場合」の写真は、寸法と縦横比を描いた仮の画像です。対角線が切れていれば、その写真はトリミングされています
- `sample/*.json` や `template.json` を保存すると、選んでいる見本のまま自動で再読み込みされます
- 切替バーは `pnpm dev` のときだけ出ます。`pnpm build`・審査・公開されるサイトには入りません

### 4.2 公開中のサイトの内容で表示する

すでに公開しているサイトのためのオリジナルテンプレートを作るときは、そのサイトの実際の文言・写真で表示しながら作れます。SDK 0.7.0 以降の機能です（`vendor/daigakus-shared.tgz` が古いときは `pnpm update-sdk` で更新してください）。

```sh
DAIGAKUS_API_KEY=dgk_… pnpm dev --site my-shop
```

- `my-shop` はサイトのアドレスの名前（`my-shop.daigakus.com` の `my-shop`）です。API キーはアップロードと同じものです
- 使えるのは、キーの持ち主のサイトだけです。テナントのキーはそのテナントのサイト、代理店のキーは契約を預かるクライアント・自分のサンドボックス・お客様が承認したサポート中のサイトです
- 表示するのは**最後に公開した内容**です（下書きは出ません）。公開し直したら、切替バーの「公開中の内容を取り直す」を押してください
- 内容はこのコンピューターの一時フォルダにだけ置きます。テンプレートのフォルダ（`sample/` など）には書かないので、提出する zip にお客様の内容は入りません
- `template.json` で項目を増やしたり変えたりしても表示は止まりません。既定値のある項目は既定値、値の無い任意の項目は空のまま、欠けた必須の項目や合わない値は「必須の項目だけ」の見本と同じ仮の値で表示し、どの項目がそうなっているかを切替バーに出します
- 「空の基本情報を見本で埋める」で業種別の見本を選ぶと、公開中のサイトで空になっている基本情報だけを見本の値で埋めます
- 問い合わせフォームから送信しても、お客様には届きません
- お客様の内容を `sample/*.json` に書き写さないでください。`sample/` は提出物に入り、審査する人の目にも触れます。`sample/` には架空の店の内容を置き、実際の内容は `--site` で見てください
- 既存サイトの変換（§3.1 の C）で、元のサイトがすでに daigakus.com で公開されているなら、`--site` で元の内容を表示しながら移植すると、文言の長さや写真の比率の違いにすぐ気づけます

## 5. ファイル構成

```
my-template/
  template.json              テンプレートの定義（必須）
  thumbnail.png              一覧に出す画像。1200x630 の PNG を推奨、2MB まで（必須）
  package.json               dependencies に astro と "@daigakus/shared": "file:./vendor/daigakus-shared.tgz"（必須）
  pnpm-lock.yaml             pnpm install で作られる（必須）
  vendor/daigakus-shared.tgz SDK。改変せずにそのまま入れる（必須）
  sample/content.json        テスト用の内容。審査のテストビルドに使う（必須）
  sample/*.json              ほかのテスト用の内容（任意。check と build --all が検査する）
  sample/public/media/       サンプルの写真（sample の内容でビルドするときだけ使う）
  astro.config.mjs           output: 'static'
  src/                       ページ・部品・CSS
  public/                    すべてのサイトに入る静的ファイル（サンプル写真は置かない）
```

## 6. template.json

```json
{
  "id": "hana-cafe",
  "name": "はなカフェ",
  "version": "1.0.0",
  "description": "カフェ・喫茶店向け。季節のおすすめと営業時間をトップで伝える",
  "contract": 2,
  "modules": ["menu"],
  "schema": {
    "sections": [
      {
        "key": "design",
        "label": "デザイン",
        "fields": [
          { "key": "theme", "type": "select", "label": "配色", "default": "light",
            "options": [{ "value": "light", "label": "明るい" }, { "value": "dark", "label": "落ち着いた" }] },
          { "key": "layout", "type": "select", "label": "トップの構成", "default": "image",
            "options": [{ "value": "image", "label": "大きな写真" }, { "value": "text", "label": "文章中心" }] }
        ]
      }
    ]
  }
}
```

| キー | 内容 |
| --- | --- |
| `id` | テンプレートの識別子。一度提出したら変えない |
| `name` / `description` | お客様のテンプレート一覧に出る名前と説明 |
| `version` | `x.y.z`。**同じバージョンは中身を変えられません**。直したら版を上げて提出し直します |
| `contract` | `2` にします（標準セクションとモジュールを受け取る形）。省略すると旧形式（1）になり、`site` と `modules` が届きません |
| `modules` | 専用のデザインで表示するモジュールの id（任意）。ここに無いモジュールも、汎用表示で必ず出します（§9） |
| `freePages` | お客様が管理画面の「追加ページ」で作るページを、ヘッダーとフッターの間に出せるかどうか（任意）。`true` か `{ "reservedSlugs": ["services", "price"] }`。`reservedSlugs` にはテンプレートが自分で使う一番上の URL を書きます（お客様はその名前のページを一番上には作れません。`news`・`about` などの標準ページとモジュールの id は書かなくても守られます）。書かないと、お客様の画面に「追加ページ」は出ません。スターターは対応済みで `true` です（docs/65） |
| `schema` | テンプレート独自の入力欄（見た目・独自コンテンツ）。`sections`（`key`・`label`・`fields`）の配列 |

### 入力欄の型

| 型 | 値 | 備考 |
| --- | --- | --- |
| `text` / `textarea` | 文字列 | `max` で文字数の上限 |
| `markdown` | Markdown の文字列 | 表示前に必ずサニタイズする（§10） |
| `number` | 数値 | |
| `boolean` | true / false | |
| `date` | `YYYY-MM-DD` | |
| `url` / `email` | 文字列（未入力は空文字） | url は保存時に http / https / mailto / tel だけに制限済み |
| `select` | `options` の `value` のどれか | `options: [{ "value", "label" }]` |
| `image` | media_id（文字列） | `content.media[id]` で実体を引く（§8） |
| `list` | 行の配列 | `fields` を持つ。入れ子は 1 段まで。`max` で件数の上限 |

共通の属性: `key`・`type`・`label`・`help`（入力欄の下の説明）・`required`・`default`・`max`。
`default` を付けた項目は、お客様が未入力でも既定値が入って届きます。デザイン設定はお客様が一度も保存しなくても公開できるので、**すべての項目に妥当な既定値を用意するか、未入力でも崩れない表示**にしてください。

## 7. content.json

ビルドのとき、環境変数 `DAIGAKUS_CONTENT` に content.json のパスが入ります。

```json
{
  "template": { "id": "hana-cafe", "version": "1.0.0" },
  "tenant": { "slug": "cafe-hana", "primaryHost": "cafe-hana.daigakus.com", "formEndpoint": "https://app.daigakus.com/api/forms/cafe-hana" },
  "data": { "design": { "theme": "light" } },
  "site": { "profile": { "name": "カフェ花", "kind": "store" }, "news": { "posts": [] } },
  "modules": [
    { "id": "menu", "name": "メニュー", "version": "1.0.0", "schema": { "sections": [] }, "data": { "menu": { "items": [] } } }
  ],
  "media": { "01HX...": { "src": "/media/01HX....webp", "width": 1200, "height": 800, "alt": "" } }
}
```

| キー | 内容 |
| --- | --- |
| `tenant.primaryHost` | 公開先のホスト名（独自ドメインのこともある）。canonical・OGP・sitemap の絶対 URL に使う |
| `tenant.formEndpoint` | 問い合わせフォームの送信先（§11） |
| `data` | デザイン設定（template.json の `schema` の形） |
| `site` | 標準セクション（§8）。項目の一覧は `docs/REFERENCE.md` |
| `modules` | お客様が追加したモジュール（表示順）（§9） |
| `media` | 画像。`image` 型の値（media_id）から引く |

読み込みと検証は SDK の関数で行います。スターターの `src/lib/content.ts` がそのまま使えます。

```ts
import { loadContentFromEnv, validateContentAgainstManifest } from '@daigakus/shared/content-loader';
import { parseSiteContent } from '@daigakus/shared/site';

const doc = loadContentFromEnv();                         // 構造の検証
const design = validateContentAgainstManifest(doc, manifest); // デザイン設定の検証と既定値の補完
const site = parseSiteContent(doc);                       // 標準セクションの検証と既定値の補完
```

検証に失敗したら例外を投げてビルドを止めてください（壊れたサイトを公開しないため）。スターターはそのようにしています。

## 8. 標準セクションとページ

contract 2 のテンプレートは、次のページを必ず出力します。

| URL | 出す条件 | 中身 |
| --- | --- | --- |
| `/` | 常に | トップ |
| `/news/` | 常に | お知らせ（`site.news.posts`、新しい順） |
| `/about/` | 常に | 会社概要・店舗情報（`site.business`・`hours`・`location`）。見出しは `site.profile.kind` で「会社概要」「店舗情報」「事業者情報」「概要」を出し分ける |
| `/faq/` | `site.faq.items` が 1 件以上 | よくある質問 |
| `/contact/` | `site.contact.enabled` | 問い合わせフォーム（§11） |
| `/legal/privacy/` | `site.privacy.enabled` | プライバシーポリシー（Markdown） |
| `/legal/terms/` | `site.terms.enabled` | 利用規約（Markdown） |
| `/legal/tokushoho/` | `site.tokushoho.enabled` | 特定商取引法に基づく表記（項目の表） |
| `/tools/` | `site.tools.items` が 1 件以上 | 外部ツール（フォーム・予約・EC。プロ・MAX。`ExternalEmbed`。docs/27） |
| `/{モジュールの id}/` | 追加されたモジュールごと | モジュールのページ（§9） |
| `/articles/`・`/articles/{slug}/` | 記事モジュール（`articles`）が有効 | 記事一覧と記事詳細（`createContract2Extras` が生成） |
| `/{独自ページのスラッグ}/` | `freePages` を宣言していて、お客様が作成した追加ページ（`published` / `unlisted`） | ブロックページ（`createContract2Extras` が生成。`draft` は非出力、`unlisted` は `noindex`・メニュー/sitemap 除外） |

推奨: `/404.html`・`/sitemap.xml`・`/robots.txt`・`/rss.xml`、OGP と canonical、構造化データ（JSON-LD）。スターターはすべて入っています。
出す条件を満たさないページは出力せず、ナビゲーションからも消します。`daigakus-template build` は出力にこれらのページがあるかを検査します。

標準セクション・追加ページを使うときの共通の関数:

- `resolveCtaButtons(site)`（`@daigakus/shared/site`）… 行動ボタン（電話・LINE・予約ページ・フォーム）を「押せるボタン」最大 2 個にしたもの。電話番号が無いのに電話ボタン、のような壊れたボタンを除き、代わりのボタンを選び済みです。トップの目立つ位置に出してください
- `pinnedPost(site, now)`（`@daigakus/shared/site`）… トップの上部に目立たせるお知らせ（臨時休業など）。30 日を過ぎたものは返しません
- `moduleDisplaySections(module)`（`@daigakus/shared/site`）… モジュールの汎用表示用の値（§9）
- `createContract2Extras(doc, site)`（`@daigakus/shared/render`）… 記事（`/articles/`）と独自ページ（`customPages`）のナビ項目・`sitemap.xml` 対象パス・HTML 描画関数をまとめたもの。スターターの `src/lib/content.ts`・`src/pages/[...slug].astro`・`src/pages/articles/` に組み込み済みです

入力の少ないお客様も多くいます。**空の項目は見出しごと出さない**ようにしてください（プレビューの「崩れやすい場合 › 必須の項目だけ」や `sample/minimal.json` で確かめられます）。

## 9. モジュール

`content.modules` には、お客様が追加したモジュールが表示順で入ります。各要素は `id`・`name`・`version`・`schema`（入力欄の定義）・`data`（入力値）を持ちます。

- 追加されたモジュールは**すべて**サイトに出します。ナビゲーションの順は `content.modules` の順です
- `template.json` の `modules` に書いたモジュールは、専用のデザインで表示します（例: `menu` を写真付きのお品書きに）
- それ以外（知らないモジュール・あとから追加されたモジュール）は、`moduleDisplaySections(module)` を使った**汎用表示**で出します。スターターの `src/components/modules/Generic.astro` がそのまま使えます
- 標準ページと衝突する id（`news`・`faq`・`contact`・`legal`・`about` など、`RESERVED_MODULE_SLUGS`）のモジュールはページを作りません
- `BANNER_MODULES`（`notice`）はページを持たないモジュールです。`src/lib/content.ts` の `noticeBanner` を、`src/layouts/Base.astro` のヘッダーの上（スキップリンクの直後）に出してください。HTML と CSS は `noticeBannerHtml()` / `@daigakus/shared/module-widgets.css` が用意しています

弊社標準のモジュール（商品情報・メニュー・空室情報・スケジュール・事例紹介）の項目は `docs/REFERENCE.md` にあります。`sample/content.json` にはそれぞれのサンプルが入っています。

## 10. 画像と安全の決まり

テナントのサイトは、お客様が入力した文章をそのまま表示します。次の決まりを守ってください（審査で確認します）。

- **Markdown は必ずサニタイズ**してから `set:html` で出す。スターターの `src/lib/markdown.ts`（`marked` + `sanitize-html` の許可リスト方式。許可するのは `p br strong em del ul ol li a h3 h4 blockquote code pre hr`、リンクは http / https / mailto / tel だけ）を使えば足ります
- Markdown 以外の入力値は、Astro の通常の式（`{value}`）で出す（自動でエスケープされます）。`set:html` に入力値を直接渡さない
- 入力された URL は、**http / https 以外を捨ててから** `href` に使う（スターターの `safeHttpUrl()`）。電話は `tel:`、メールは形式を確かめてから `mailto:` を作る
- JSON-LD など `<script>` の中に値を入れるときは、`JSON.stringify(...)` のあと `<` を `<` に置き換える
- 外部の JS・CSS・フォントを読み込まない（必要なものはテンプレートに同梱する）。地図の埋め込み（iframe）やアクセス解析のタグも入れない。外部サービス（Google マップ・GA4・外部フォーム/予約/EC）は、プラットフォームの公式設定と `MapEmbed` / `ExternalEmbed` 部品だけを使う（docs/27）
- JavaScript は最小限に。スターターでは問い合わせの送信結果の表示だけに、小さなインラインスクリプトを使っています

画像:

- `image` 型の値は media_id です。`content.media[id]` の `src`（`/media/...` の相対パス、または `https://media.daigakus.com/...` の絶対 URL）・`width`・`height`・`alt` を使います
- 画像の実体はプラットフォームがビルドの前に `public/media/` へ置きます。テンプレートが画像を変換・取得する必要はありません
- サンプルの写真は `sample/public/media/` に置きます。`astro.config.mjs` は、`DAIGAKUS_CONTENT` が `sample/` の中を指すときだけ `sample/public` を使うので、お客様のサイトにサンプル写真は入りません
- `public/` に置いたものは、すべてのお客様のサイトに入ります（ファビコンの既定・共通のアイコンなど）

## 11. 問い合わせフォーム

`/contact/` には、`content.tenant.formEndpoint` へ**ネイティブの form POST** をするフォームを置きます。

- `method="post"`、`action` は `tenant.formEndpoint`
- 入力欄の name: `name`（必須）・`email`（必須）・`phone`・`subject`・`body`（必須）、ボット対策の見えない欄 `website`（人には見えないようにし、空のまま送らせる）
- 送信後、サーバーは成功時 `/contact?sent=1`、入力不備のとき `/contact?error=1` へ 303 で戻します。テンプレートはクエリを見て結果を表示します（JS が無くても送信自体はできる）
- 成功時のメッセージは `site.contact.thanks`（空なら既定の文）、フォームの上の説明は `site.contact.intro`（Markdown）
- プライバシーポリシーを載せている（`site.privacy.enabled`）なら、フォームの近くにリンクを置く

スターターの `src/components/ContactPage.astro` がこの契約どおりに作ってあります。

## 12. 提出物の決まり

`pnpm pack:zip` で作った zip をそのまま提出すれば、次の決まりは満たされます。

- zip は 20MB まで、展開後 100MB・5,000 ファイルまで
- 入れないもの: `node_modules/`・`.git/`・シンボリックリンク・`..` を含むパス・絶対パス
- 使えないもの（どの階層でも）: `.npmrc`・`.pnpmfile.cjs`・`pnpm-workspace.yaml`・ルートの `patches/`、package.json の `overrides`・`resolutions`・`pnpm.*` の設定
- 依存はすべて npm レジストリのバージョン指定（`file:`・`link:`・git・URL は SDK 以外は不可）。lockfile もレジストリの integrity だけ
- `vendor/daigakus-shared.tgz` は配布した SDK と完全に一致すること（サーバーで照合します。改変・再圧縮しない）
- `postinstall` などのスクリプトは審査の install では動きません（`--ignore-scripts`）
- `template.json` の `id` がスターターのまま（`starter`）だと受け付けません

## 13. 審査

提出は、代理店の管理画面（`/partner`）の「新規提出」、または CLI（`pnpm upload`）から行います（代理店のご契約が必要です。https://daigakus.com/partners/templates ）。プロ・MAX のお客様は、ご自身の管理画面（`/app/template`）から専用テンプレートの zip を直接アップロードすることもできます（初回審査 3,000 円。docs/18 §1.2）。

CLI（`pnpm upload`）を使う場合は、あらかじめ管理画面から API キーを発行し、環境変数 `DAIGAKUS_API_KEY`（または `--token`）に設定してください。

- **代理店**: `/partner/api-keys`（サイドバーの「API キー」）から発行します。アップロードしたテンプレートは「下書き」として登録されるため、`/partner` で確認して審査へ提出してください。
- **プロ・MAX テナント（および運営テナント）**: `/app/template` 下部の「開発者向け API キーを管理」（`/app/template/api-keys`）から発行します。アップロードと同時に自動で審査へ提出されます。

提出後、次の順で進みます。

1. **自動の検査**（提出の直後）: ファイル構成・template.json・package.json・lockfile・SDK の照合・sample/content.json の検証。エラーがあればその場で理由が表示されます
2. **目視の確認**（弊社の担当者）: ファイルの中身（特にビルド時に実行される設定ファイルと、公開されるファイル）と、§10 の決まりを確認します
3. **依存の導入とテストビルド**: `pnpm install --prod --frozen-lockfile --ignore-scripts` のあと、ネットワークなし・メモリ 1GB・5 分以内で `sample/content.json` をビルドします
4. 承認されると、公開テンプレートはすべてのお客様のテンプレート一覧に並びます（非公開テンプレートは指定のお客様だけ）

手元での確認の目安:

- [ ] `pnpm pack:zip` がエラーなく終わる
- [ ] `pnpm build`（すべての sample）が通る
- [ ] `pnpm dev` の切替バーで、業種別の見本をいくつかと「崩れやすい場合」の 3 つを見て、空のサイト・上限まで入ったサイトが崩れない
- [ ] スマートフォンの幅（360px 前後）で読める・押せる（ボタンやリンクは 44px 程度の高さ）
- [ ] 文字と背景のコントラストが十分（本文は 4.5:1 以上）
- [ ] 画像に `alt`（`media[id].alt`）を使っている。装飾の画像は `alt=""`
- [ ] 外部の読み込み（JS・CSS・フォント・iframe）がない
- [ ] `thumbnail.png` を、あなたのテンプレートの見た目に差し替えた

## 14. 新しいバージョン

- 直したら `template.json` の `version` を上げて（例 `1.0.0` → `1.1.0`）、もう一度提出します。審査は同じ流れです
- 使っているお客様は、承認された新しい版に管理画面から更新できます（自動では切り替わりません）
- デザイン設定の項目を変えるときは、既存のお客様の入力が新しい定義でも通るようにします（キーを消すと値は無視され、新しい必須項目は未入力扱いになります）

## 15. よくあるエラー

| 表示 | 対処 |
| --- | --- |
| `pnpm-workspace.yaml は同梱できません` | pnpm が自動で作った設定です。削除するか、`pnpm pack:zip` で zip を作れば自動で外れます。次から `pnpm install --ignore-scripts` を使います |
| `vendor/daigakus-shared.tgz が配布した SDK と一致しません` | スターターパックに入っていた SDK をそのまま使ってください。古いスターターパックを使っている場合は、`pnpm update-sdk`（または新しいスターターパックの `vendor/` で差し替え）を実行し、`pnpm install --ignore-scripts` をやり直します |
| `pnpm-lock.yaml の lockfileVersion は '9.0'` | pnpm 9 以上で `pnpm install` し直します |
| `pnpm-lock.yaml にある @daigakus/shared の検証値（integrity）が … と合いません` | SDK を差し替えたあと lockfile が古いままです。`pnpm update-sdk` を実行するか、`pnpm install --no-frozen-lockfile --ignore-scripts` を実行してから zip を作り直します |
| `content.json does not satisfy template.json` | sample の `data` が template.json の `schema` と合っていません。`pnpm check` で場所が分かります |
| `/faq/ が出力されていません` など | 出す条件（§8）を満たす sample で、そのページを出力していません |
| `外部のファイルを読み込んでいます` | フォントや JS をテンプレートに同梱し、相対パスで読み込みます |

## 16. AI と一緒に作る（SKILL.md）

Claude Code などのコーディングエージェントに作らせる場合は、スターターパックの `SKILL.md` をプロジェクトに置いてから依頼します。置き場所はエージェントの決まりに従ってください（Claude Code なら `.claude/skills/daigakus-template/SKILL.md`）。

- `SKILL.md` は、このガイドの要点と、守るべき決まり（必須ページ・フォーム・外部読み込み・提出物）を AI 向けに短くまとめたものです。ウェブ版（https://daigakus.com/partners/developers/skill.md ）からもダウンロードできます
- 仕様の正本はこのガイドと `docs/REFERENCE.md` です。`SKILL.md` と食い違うときは、このガイドに従ってください
- AI が書いたコードでも、提出前の `pnpm check`・`pnpm build`・`pnpm pack:zip` は人が実行して結果を確認します。審査で見るのは、だれが書いたかではなく、実際のファイルとビルド結果です
