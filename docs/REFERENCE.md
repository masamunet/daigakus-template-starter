# 項目リファレンス

content.json の `site`（標準セクション）と、弊社標準モジュールの項目の一覧です。`daigakus-template schema` で同じものを表示できます。
テンプレートは `parseSiteContent(doc)`（`@daigakus/shared/site`）を通した値を使います（既定値の補完と検証が済んでいます）。

## 標準セクション（site）

### 概要

事業者名・キャッチコピー・紹介文・ロゴなど、サイト全体で使う基本の情報です。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `site.profile.name` | 事業者名・店舗名・会社名 | 文字（1 行） | 必須、60 字まで |
| `site.profile.name_kana` | ふりがな | 文字（1 行） | 60 字まで |
| `site.profile.kind` | 事業の形態 | 選択肢 | 既定 "store"、`store`=店舗 / `company`=会社・法人 / `individual`=個人事業 / `other`=その他（団体・教室など） |
| `site.profile.tagline` | キャッチコピー | 文字（1 行） | 120 字まで |
| `site.profile.description` | 紹介文 | Markdown | 5000 字まで |
| `site.profile.logo` | ロゴ | 画像（media_id） |  |
| `site.profile.main_image` | メイン画像 | 画像（media_id） |  |

### 所在地・連絡先

住所・アクセス・電話番号など、お客様が訪問・連絡するための情報です。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `site.location.postal_code` | 郵便番号 | 文字（1 行） | 10 字まで |
| `site.location.address` | 住所 | 文字（複数行） | 200 字まで |
| `site.location.access` | アクセス | 文字（複数行） | 500 字まで |
| `site.location.tel` | 電話番号 | 文字（1 行） | 30 字まで |
| `site.location.fax` | FAX | 文字（1 行） | 30 字まで |
| `site.location.email` | メールアドレス（サイトに表示） | メールアドレス |  |
| `site.location.map_embed_url` | Google マップの埋め込み URL（任意） | URL |  |

### 会社・店舗情報

「会社概要」「店舗情報」として表に並べる項目です。決まった項目のほか、自由に項目を追加できます。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `site.business.representative` | 代表者 | 文字（1 行） | 60 字まで |
| `site.business.established` | 設立・開業 | 文字（1 行） | 60 字まで |
| `site.business.capital` | 資本金 | 文字（1 行） | 60 字まで |
| `site.business.employees` | 従業員数・スタッフ数 | 文字（1 行） | 60 字まで |
| `site.business.business` | 事業内容 | 文字（複数行） | 1000 字まで |
| `site.business.items` | その他の項目 | リスト | 最大 30 件 |
| `site.business.items[].label` | 項目名 | 文字（1 行） | 必須、40 字まで |
| `site.business.items[].value` | 内容 | 文字（複数行） | 必須、500 字まで |

### 営業時間

営業時間・受付時間と定休日です。曜日ごとに時間が違う場合は行を分けて入力します。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `site.hours.rows` | 営業時間 | リスト | 最大 14 件 |
| `site.hours.rows[].days` | 曜日など | 文字（1 行） | 必須、40 字まで |
| `site.hours.rows[].time` | 時間 | 文字（1 行） | 必須、60 字まで |
| `site.hours.rows[].note` | 備考 | 文字（1 行） | 100 字まで |
| `site.hours.holidays` | 定休日 | 文字（1 行） | 100 字まで |
| `site.hours.note` | 補足 | 文字（複数行） | 500 字まで |

### SNS・外部リンク

Google マップや SNS、予約サイト・ネットショップなど外部のページへのリンクです。入力したものだけサイトに表示します。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `site.links.map_url` | Google マップ | URL |  |
| `site.links.instagram` | Instagram | URL |  |
| `site.links.x` | X（旧 Twitter） | URL |  |
| `site.links.facebook` | Facebook | URL |  |
| `site.links.line` | LINE 公式アカウント | 文字（1 行） | 200 字まで |
| `site.links.youtube` | YouTube | URL |  |
| `site.links.tiktok` | TikTok | 文字（1 行） | 200 字まで |
| `site.links.others` | その他のリンク | リスト | 最大 10 件 |
| `site.links.others[].label` | 表示名 | 文字（1 行） | 必須、40 字まで |
| `site.links.others[].url` | URL | URL | 必須 |

### 行動ボタン

サイトを見た人に押してほしいボタン（電話・LINE・予約・問い合わせ）です。トップページの目立つ位置と、スマートフォンでは画面の下に常に表示します。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `site.cta.primary` | いちばん押してほしいボタン | 選択肢 | 既定 "form"、`tel`=電話をかける / `line`=LINE で連絡する / `reservation`=予約ページを開く / `form`=問い合わせフォームを開く |
| `site.cta.primary_label` | ボタンの文言 | 文字（1 行） | 24 字まで |
| `site.cta.secondary` | 2 つめのボタン | 選択肢 | 既定 "none"、`tel`=電話をかける / `line`=LINE で連絡する / `reservation`=予約ページを開く / `form`=問い合わせフォームを開く / `none`=表示しない |
| `site.cta.secondary_label` | 2 つめのボタンの文言 | 文字（1 行） | 24 字まで |
| `site.cta.reservation_url` | 予約ページの URL | URL |  |
| `site.cta.note` | ボタンの近くに添える一言 | 文字（1 行） | 60 字まで |

### 検索・SNS 表示

検索結果や SNS で共有されたときのタイトル・説明文・画像と、ブラウザのタブに出すファビコンです。空欄なら基本情報の内容を使います。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `site.seo.title` | サイトのタイトル | 文字（1 行） | 60 字まで |
| `site.seo.description` | サイトの説明文 | 文字（複数行） | 200 字まで |
| `site.seo.og_image` | SNS で共有したときの画像（OGP 画像） | 画像（media_id） |  |
| `site.seo.favicon` | ファビコン | 画像（media_id） |  |
| `site.seo.noindex` | 検索エンジンにサイトを表示しない（noindex） | はい / いいえ | 既定 false |

### お知らせ

新着情報・お知らせ・ブログです。日付の新しい順にサイトへ表示します。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `site.news.posts` | 記事 | リスト | 最大 300 件 |
| `site.news.posts[].date` | 日付 | 日付（YYYY-MM-DD） | 必須 |
| `site.news.posts[].title` | 見出し | 文字（1 行） | 必須、100 字まで |
| `site.news.posts[].body` | 本文 | Markdown | 10000 字まで |
| `site.news.posts[].image` | 画像 | 画像（media_id） |  |
| `site.news.posts[].pinned` | トップページの上部に目立たせて表示する | はい / いいえ | 既定 false |

### よくある質問

お客様からよくいただく質問と回答です。1 件以上あると、サイトに「よくある質問」ページを作ります。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `site.faq.intro` | ページの説明 | 文字（複数行） | 500 字まで |
| `site.faq.items` | 質問 | リスト | 最大 100 件 |
| `site.faq.items[].question` | 質問 | 文字（1 行） | 必須、200 字まで |
| `site.faq.items[].answer` | 回答 | Markdown | 必須、5000 字まで |
| `site.faq.items[].category` | カテゴリ | 文字（1 行） | 40 字まで |

### 問い合わせフォーム

サイトの問い合わせフォームの表示と文言です。届いた問い合わせは「問い合わせ」画面で確認できます。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `site.contact.enabled` | 問い合わせフォームをサイトに表示する | はい / いいえ | 既定 true |
| `site.contact.mode` | フォームの種類 | 選択肢 | 既定 "native"、`native`=このサイトのフォーム / `external`=外部フォーム（プロ・MAX） |
| `site.contact.embed_url` | 外部フォームの URL | URL |  |
| `site.contact.intro` | フォームの上に表示する説明 | Markdown | 2000 字まで |
| `site.contact.thanks` | 送信後に表示するメッセージ | 文字（複数行） | 500 字まで |

### 外部ツール

予約・外部フォーム・オンラインショップなど、許可された外部サービスの埋め込みです（プロ・MAX）。ページ /tools/ に並びます。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `site.tools.intro` | ページの説明 | Markdown | 2000 字まで |
| `site.tools.items` | 埋め込み | リスト | 最大 5 件 |
| `site.tools.items[].kind` | 種類 | 選択肢 | 既定 "iframe"、`iframe`=埋め込み（フォーム・予約・EC） / `stripe_buy_button`=Stripe Buy Button（決済） |
| `site.tools.items[].label` | 表示名 | 文字（1 行） | 必須、40 字まで |
| `site.tools.items[].url` | 埋め込み URL | URL |  |
| `site.tools.items[].stripe_buy_button_id` | Stripe Buy Button ID | 文字（1 行） |  |
| `site.tools.items[].stripe_publishable_key` | Stripe 公開可能キー | 文字（1 行） |  |
| `site.tools.items[].note` | 説明 | 文字（複数行） | 200 字まで |

### 利用規約・プライバシーポリシー

どちらも必須ではありません。基本情報をもとにしたひな形を入れてあるので、載せたいものにチェックを入れて保存すると、サイトのフッターからリンクします。文章は自由に直せます。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `site.privacy.enabled` | プライバシーポリシーをサイトに載せる | はい / いいえ | 既定 false |
| `site.privacy.body` | 本文 | Markdown | 20000 字まで |
| `site.terms.enabled` | 利用規約をサイトに載せる | はい / いいえ | 既定 false |
| `site.terms.body` | 本文 | Markdown | 30000 字まで |
| `site.tokushoho.enabled` | 特定商取引法に基づく表記をサイトに載せる | はい / いいえ | 既定 false |
| `site.tokushoho.items` | 表記の項目 | リスト | 最大 30 件 |
| `site.tokushoho.items[].label` | 項目名 | 文字（1 行） | 必須、60 字まで |
| `site.tokushoho.items[].value` | 内容 | 文字（複数行） | 必須、1000 字まで |

## 弊社標準モジュール

content.json の `modules[]` に、テナントが追加した順で入ります（`id`・`name`・`version`・`schema`・`data`）。
表のキーは `modules[].data` の中の位置です。代理店が追加したモジュールも同じ形で届くので、知らないモジュールは汎用表示で出してください。

### 一時的なお知らせ（`notice`）

臨時休業・出荷停止などを、サイトのいちばん上に帯で表示します。色（案内・注意・重要・再開）と表示する期間を選べます。ページは作らず、すべてのページの上部に出ます。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `data.notice.items` | お知らせ | リスト | 最大 5 件 |
| `data.notice.items[].level` | 色 | 選択肢 | 既定 "info"、`info`=案内（青） / `warning`=注意（黄） / `danger`=重要（赤） / `success`=再開・通常（緑） |
| `data.notice.items[].title` | 見出し | 文字（1 行） | 60 字まで |
| `data.notice.items[].body` | 本文 | 文字（複数行） | 必須、300 字まで |
| `data.notice.items[].starts_on` | 表示を始める日 | 日付（YYYY-MM-DD） |  |
| `data.notice.items[].ends_on` | 表示を終える日 | 日付（YYYY-MM-DD） |  |
| `data.notice.items[].url` | 詳しいページの URL | URL |  |
| `data.notice.items[].link_label` | リンクの文言 | 文字（1 行） | 24 字まで |
| `data.notice.items[].enabled` | このお知らせを表示する | はい / いいえ | 既定 true |

### 商品情報（`products`）

販売している商品を写真・価格・説明付きで紹介します。ネットショップへのリンクや売り切れ表示もできます。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `data.products.intro` | ページの説明 | 文字（複数行） | 500 字まで |
| `data.products.items` | 商品 | リスト | 最大 200 件 |
| `data.products.items[].name` | 商品名 | 文字（1 行） | 必須、100 字まで |
| `data.products.items[].category` | カテゴリ | 文字（1 行） | 40 字まで |
| `data.products.items[].price` | 価格 | 文字（1 行） | 60 字まで |
| `data.products.items[].image` | 写真 | 画像（media_id） |  |
| `data.products.items[].description` | 説明 | Markdown | 3000 字まで |
| `data.products.items[].url` | 購入・詳細ページの URL | URL |  |
| `data.products.items[].sold_out` | 売り切れ | はい / いいえ | 既定 false |

### メニュー（`menu`）

飲食店・サロンなどのメニューや料金表です。カテゴリごとにまとめて表示し、おすすめに印を付けられます。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `data.menu.intro` | ページの説明 | 文字（複数行） | 500 字まで |
| `data.menu.items` | 品目 | リスト | 最大 200 件 |
| `data.menu.items[].name` | 名前 | 文字（1 行） | 必須、100 字まで |
| `data.menu.items[].category` | カテゴリ | 文字（1 行） | 40 字まで |
| `data.menu.items[].price` | 価格 | 文字（1 行） | 60 字まで |
| `data.menu.items[].image` | 写真 | 画像（media_id） |  |
| `data.menu.items[].description` | 説明 | 文字（複数行） | 1000 字まで |
| `data.menu.items[].recommended` | おすすめ | はい / いいえ | 既定 false |

### 空室情報（`rooms`）

宿泊施設・賃貸物件・貸し会議室などの部屋ごとの空き状況を、お知らせとして載せます（サイトからの予約の受け付けはできません。予約を受け付けるときは「施設の予約」を使います）。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `data.rooms.intro` | ページの説明 | 文字（複数行） | 500 字まで |
| `data.rooms.updated_on` | 情報の更新日 | 日付（YYYY-MM-DD） |  |
| `data.rooms.items` | 部屋・物件 | リスト | 最大 200 件 |
| `data.rooms.items[].name` | 部屋名・物件名 | 文字（1 行） | 必須、100 字まで |
| `data.rooms.items[].status` | 状況 | 選択肢 | 既定 "available"、`available`=空室あり / `few`=残りわずか / `reservation`=受付中 / `full`=満室 / `preparing`=準備中 |
| `data.rooms.items[].type` | タイプ・間取り | 文字（1 行） | 60 字まで |
| `data.rooms.items[].price` | 料金・賃料 | 文字（1 行） | 60 字まで |
| `data.rooms.items[].area` | 広さ・定員 | 文字（1 行） | 60 字まで |
| `data.rooms.items[].available_from` | 入居・利用可能日 | 文字（1 行） | 60 字まで |
| `data.rooms.items[].image` | 写真 | 画像（media_id） |  |
| `data.rooms.items[].description` | 説明 | 文字（複数行） | 1000 字まで |

### 施設の予約（`booking`）

集会所・会議室・レンタルスペースなどを、サイトから予約できるようにします。二重予約は自動で防ぎ、承認あり・なしを部屋ごとに選べます（プロ以上）。部屋と受付のきまりは「予約」の画面で設定します。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `data.booking.intro` | ページの説明 | 文字（複数行） | 1000 字まで |

### スケジュール（`schedule`）

イベント・教室・ライブ・出店予定などの日程です。日付順に表示し、受付中・満席・中止などの状況を出せます。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `data.schedule.intro` | ページの説明 | 文字（複数行） | 500 字まで |
| `data.schedule.hide_past` | 終わった予定をサイトに表示しない | はい / いいえ | 既定 true |
| `data.schedule.events` | 予定 | リスト | 最大 300 件 |
| `data.schedule.events[].date` | 日付 | 日付（YYYY-MM-DD） | 必須 |
| `data.schedule.events[].time` | 時間 | 文字（1 行） | 60 字まで |
| `data.schedule.events[].title` | タイトル | 文字（1 行） | 必須、100 字まで |
| `data.schedule.events[].place` | 場所 | 文字（1 行） | 100 字まで |
| `data.schedule.events[].status` | 状況 | 選択肢 | 既定 "none"、`none`=表示しない / `open`=受付中 / `few`=残りわずか / `full`=満席 / `closed`=受付終了 / `canceled`=中止 |
| `data.schedule.events[].description` | 説明 | 文字（複数行） | 1000 字まで |
| `data.schedule.events[].url` | 詳細・申込みページの URL | URL |  |

### 事例紹介（`works`）

施工事例・制作実績・作品・開催したイベントなどを、写真と説明付きで紹介します。カテゴリ分けやおすすめの表示もできます。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `data.works.intro` | ページの説明 | 文字（複数行） | 500 字まで |
| `data.works.items` | 事例 | リスト | 最大 200 件 |
| `data.works.items[].title` | タイトル | 文字（1 行） | 必須、100 字まで |
| `data.works.items[].category` | カテゴリ | 文字（1 行） | 40 字まで |
| `data.works.items[].date` | 時期 | 日付（YYYY-MM-DD） |  |
| `data.works.items[].client` | お客様・場所 | 文字（1 行） | 100 字まで |
| `data.works.items[].image` | メイン写真 | 画像（media_id） |  |
| `data.works.items[].image2` | 写真 2 | 画像（media_id） |  |
| `data.works.items[].image3` | 写真 3 | 画像（media_id） |  |
| `data.works.items[].image4` | 写真 4 | 画像（media_id） |  |
| `data.works.items[].summary` | 概要 | 文字（複数行） | 300 字まで |
| `data.works.items[].body` | 詳しい説明 | Markdown | 10000 字まで |
| `data.works.items[].details` | データ | 文字（複数行） | 2000 字まで |
| `data.works.items[].url` | 関連ページの URL | URL |  |
| `data.works.items[].featured` | おすすめ（トップページなどで目立たせる） | はい / いいえ | 既定 false |

### お客様の声（`voices`）

サービスや商品をご利用いただいたお客様の声（感想・口コミ）を、お名前やご利用内容・写真付きで紹介します。必ずご本人の了承を得て掲載してください。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `data.voices.intro` | ページの説明 | 文字（複数行） | 500 字まで |
| `data.voices.items` | 声 | リスト | 最大 100 件 |
| `data.voices.items[].text` | 声 | 文字（複数行） | 必須、600 字まで |
| `data.voices.items[].name` | お客様 | 文字（1 行） | 60 字まで |
| `data.voices.items[].service` | ご利用の内容 | 文字（1 行） | 60 字まで |
| `data.voices.items[].image` | 写真 | 画像（media_id） |  |
| `data.voices.items[].date` | 時期 | 日付（YYYY-MM-DD） |  |
| `data.voices.items[].featured` | おすすめ（トップページなどで目立たせる） | はい / いいえ | 既定 false |

### フォトギャラリー（`gallery`）

店内・作品・施工例・活動の様子などの写真を、左右に動かして見られるスライドで紹介します。アルバム名を付けると、アルバムごとに分けて表示します。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `data.gallery.intro` | ページの説明 | 文字（複数行） | 500 字まで |
| `data.gallery.photos` | 写真 | リスト | 最大 200 件 |
| `data.gallery.photos[].image` | 写真 | 画像（media_id） | 必須 |
| `data.gallery.photos[].caption` | 説明 | 文字（1 行） | 120 字まで |
| `data.gallery.photos[].album` | アルバム | 文字（1 行） | 40 字まで |

### 資料・PDF（`documents`）

お知らせのチラシ・回覧板・総会資料・メニュー表・パンフレットなどの PDF を載せます。1 ページ目の縮小画像が付き、その場で開いたりダウンロードしたりできます。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `data.documents.intro` | ページの説明 | 文字（複数行） | 500 字まで |
| `data.documents.items` | 資料 | リスト | 最大 200 件 |
| `data.documents.items[].title` | 資料の名前 | 文字（1 行） | 必須、100 字まで |
| `data.documents.items[].file` | PDF ファイル | file | 必須 |
| `data.documents.items[].date` | 日付 | 日付（YYYY-MM-DD） |  |
| `data.documents.items[].category` | 分類 | 文字（1 行） | 40 字まで |
| `data.documents.items[].description` | 説明 | 文字（複数行） | 500 字まで |

### 作品・読みもの（`portfolio`）

イラスト・写真・絵手紙・ものづくり・エッセイ・小説・絵本など、個人の創作物をまとめて紹介できます。絵本や連作は複数枚の画像を並べて見せられます。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `data.portfolio.intro` | ページの説明 | 文字（複数行） | 500 字まで |
| `data.portfolio.items` | 作品 | リスト | 最大 200 件 |
| `data.portfolio.items[].title` | タイトル | 文字（1 行） | 必須、100 字まで |
| `data.portfolio.items[].kind` | 種類 | 選択肢 | 既定 "work"、`work`=作品・イラスト・ものづくり / `photo`=写真作品 / `etegami`=絵手紙・はがき絵 / `essay`=エッセイ・随筆 / `novel`=小説・短編 / `picturebook`=絵本・連作 / `other`=その他 |
| `data.portfolio.items[].category` | カテゴリ・シリーズ | 文字（1 行） | 40 字まで |
| `data.portfolio.items[].date` | 公開日・制作日 | 日付（YYYY-MM-DD） |  |
| `data.portfolio.items[].image` | メイン画像・表紙 | 画像（media_id） |  |
| `data.portfolio.items[].image2` | 画像 2 | 画像（media_id） |  |
| `data.portfolio.items[].image3` | 画像 3 | 画像（media_id） |  |
| `data.portfolio.items[].image4` | 画像 4 | 画像（media_id） |  |
| `data.portfolio.items[].summary` | ひとこと・あらすじ | 文字（複数行） | 300 字まで |
| `data.portfolio.items[].body` | 本文・制作メモ | Markdown | 20000 字まで |
| `data.portfolio.items[].meta` | 仕様・メモ | 文字（1 行） | 120 字まで |
| `data.portfolio.items[].url` | 関連リンク | URL |  |
| `data.portfolio.items[].featured` | おすすめ（トップで大きく見せる） | はい / いいえ | 既定 false |

### 日記・つぶやき（`journal`）

日々の記録や短文のつぶやきを投稿します。見出し付きの「ブログ風リスト」と、短文や写真を時系列に並べる「SNS風タイムライン」を切り替えられます。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `data.journal.intro` | ページの説明 | 文字（複数行） | 500 字まで |
| `data.journal.display_style` | 表示形式 | 選択肢 | 既定 "blog"、`blog`=ブログ風リスト（見出し＋本文の抜粋を並べる） / `timeline`=SNS風タイムライン（短文・写真・日時をそのまま流す） |
| `data.journal.posts` | 投稿 | リスト | 最大 300 件 |
| `data.journal.posts[].date` | 日付 | 日付（YYYY-MM-DD） | 必須 |
| `data.journal.posts[].time` | 時刻 | 文字（1 行） | 10 字まで |
| `data.journal.posts[].title` | 見出し | 文字（1 行） | 100 字まで |
| `data.journal.posts[].body` | 本文・ひとこと | Markdown | 必須、10000 字まで |
| `data.journal.posts[].image` | 写真 | 画像（media_id） |  |
| `data.journal.posts[].tag` | タグ・気分 | 文字（1 行） | 30 字まで |
| `data.journal.posts[].pinned` | 上に固定する | はい / いいえ | 既定 false |

### お気に入り・リンク集（`picks`）

YouTube プレイリスト、Apple Music プレイリスト、Amazon ストアフロント、楽天 ROOM、愛用品やおすすめの本などを紹介できます。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `data.picks.intro` | ページの説明 | 文字（複数行） | 500 字まで |
| `data.picks.items` | お気に入り | リスト | 最大 100 件 |
| `data.picks.items[].title` | タイトル | 文字（1 行） | 必須、100 字まで |
| `data.picks.items[].kind` | 種類 | 選択肢 | 既定 "other"、`youtube`=YouTube（動画・再生リスト） / `apple_music`=Apple Music（プレイリスト・アルバム） / `shop`=Amazon ストアフロント・楽天 ROOM・ショップ / `book`=本・映画・記事 / `other`=その他のリンク |
| `data.picks.items[].category` | グループ・テーマ | 文字（1 行） | 40 字まで |
| `data.picks.items[].url` | URL | URL | 必須 |
| `data.picks.items[].image` | 画像（任意） | 画像（media_id） |  |
| `data.picks.items[].note` | おすすめの理由・ひとこと | 文字（複数行） | 500 字まで |
| `data.picks.items[].embed` | ページ内にプレイヤーを埋め込む（YouTube / Apple Music） | はい / いいえ | 既定 true |

### ポッドキャスト（`podcast`）

ポッドキャスト番組の概要・配信先リンク（Apple Podcasts / Spotify / stand.fm / Audible など）と、各エピソード（再生プレイヤー・番組ノート）を紹介します。

| キー | 項目 | 型 | 制約 |
| --- | --- | --- | --- |
| `data.show.title` | 番組名 | 文字（1 行） | 100 字まで |
| `data.show.subtitle` | キャッチコピー・パーソナリティ | 文字（1 行） | 120 字まで |
| `data.show.cover` | カバー画像（アートワーク） | 画像（media_id） |  |
| `data.show.intro` | 番組の説明 | 文字（複数行） | 1000 字まで |
| `data.show.apple_podcasts` | Apple Podcasts URL | URL |  |
| `data.show.spotify` | Spotify URL | URL |  |
| `data.show.stand_fm` | stand.fm URL | URL |  |
| `data.show.audible` | Audible URL | URL |  |
| `data.show.youtube` | YouTube / YouTube Podcasts URL | URL |  |
| `data.show.rss_url` | RSS フィード URL | URL |  |
| `data.show.other_url` | その他の配信先 URL | URL |  |
| `data.show.other_label` | その他の配信先名 | 文字（1 行） | 40 字まで |
| `data.episodes.items` | エピソード一覧 | リスト | 最大 300 件 |
| `data.episodes.items[].number` | 回・エピソード番号 | 文字（1 行） | 24 字まで |
| `data.episodes.items[].title` | タイトル | 文字（1 行） | 必須、120 字まで |
| `data.episodes.items[].date` | 配信日 | 日付（YYYY-MM-DD） |  |
| `data.episodes.items[].duration` | 再生時間 | 文字（1 行） | 24 字まで |
| `data.episodes.items[].guest` | ゲスト・出演者 | 文字（1 行） | 100 字まで |
| `data.episodes.items[].cover` | エピソード画像 | 画像（media_id） |  |
| `data.episodes.items[].embed_url` | 埋め込みプレイヤー URL | URL |  |
| `data.episodes.items[].audio_url` | 音声ファイル URL（MP3 / M4A 等） | URL |  |
| `data.episodes.items[].summary` | 概要 | 文字（複数行） | 400 字まで |
| `data.episodes.items[].notes` | 番組ノート・目次・関連リンク | Markdown | 10000 字まで |
| `data.episodes.items[].url` | 外部リンク（配信ページ等） | URL |  |

## モジュールに使えない id（標準ページと衝突するもの）

`about`、`access`、`api`、`app`、`assets`、`company`、`contact`、`faq`、`index`、`legal`、`media`、`news`、`privacy`、`search`、`services`、`sitemap`、`terms`、`tokushoho`、`tools`

