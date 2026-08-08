# GOTOJI Compass 公式サイト

福岡県田川市・後藤寺商店街のコミュニティスペース「GOTOJI Compass」の公式サイトです。
1ページ縦スクロールの静的サイト(HTML / CSS / vanilla JS)で、フレームワークは使っていません。

- 公開URL: https://infolocaleducation.github.io/gotoji-compass/
- リポジトリ: https://github.com/infolocaleducation/gotoji-compass

## ファイル構成

```
gotoji-compass/
├── index.html      … ページ本体(文章もすべてこの中にあります)
├── css/style.css   … 見た目(色・フォント・レイアウト)
├── js/main.js      … スマホメニューの開閉・ふわっと表示
├── images/         … 写真・ロゴ
└── README.md       … このファイル
```

## 更新のしかた

### テキストを直したいとき

`index.html` をテキストエディタ(メモ帳でもOK)で開き、直したい文章を探して書き換えます。
`<!-- ② コンセプト -->` のようなコメントが各セクションの目印です。

### 写真を差し替えたいとき

`images/` フォルダの同じファイル名で上書きすれば、サイトに反映されます。

| ファイル名 | 使われている場所 |
|---|---|
| `hero.jpg` | ファーストビュー背景(横長・1920px幅推奨) |
| `concept.jpg` | コンセプトの写真 |
| `story.jpg` | ストーリーの写真(商店街外観) |
| `kyukei.jpg` | できること「休憩スペース」 |
| `jishu.jpg` | できること「自習・グループワーク」 |
| `event.jpg` | できること「セミナー・イベント」 |
| `shop.jpg` | できること「チャレンジショップ」 |
| `gallery1.jpg`〜`gallery3.jpg` | ギャラリー(横スクロール部分) |
| `logo.svg` / `logo-white.svg` / `favicon.svg` | ロゴ(黒 / 白 / ファビコン) |

写真は 1200〜1920px 幅・200KB前後 に圧縮すると表示が速くなります
(スマホの写真そのまま(4000px・5MB)を置くと重くなるので注意)。

### 色を変えたいとき

`css/style.css` の一番上にある `:root { ... }` の色コードを書き換えます。

## GitHub Pages への反映

このリポジトリの `main` ブランチに push すると、数分で公開URLに自動反映されます。

```
git add .
git commit -m "写真を差し替え"
git push
```

## 残りのTODO

1. **ロゴ**: 現在の `images/logo.svg` は提供画像を元にした再現版です。正式なロゴデータ(SVG/PNG)があれば差し替えてください
   (`index.html` 内の `logo.svg` / `logo-white.svg` / `favicon.svg` 参照箇所を置き換え。PNGにする場合は拡張子も直す)。
2. **お約束の内容確認**: 「利用案内」のお約束は仮の文面です。正式なA4お約束シートに合わせて調整してください。
3. **郵便番号の確認**: アクセスに 〒825-0016 と記載しています。誤りがあれば `index.html` の該当箇所を修正してください。
4. **キャッチコピーの最終決定**: 現在は案の「進みたい方角が、見つかる場所。」を使用しています。

## Instagram最新投稿の自動表示のしくみ

サイトの「日々の様子」には、最新のInstagram投稿3件が自動で表示されます。

1. [gotoji-compass-notifier](https://github.com/infolocaleducation/gotoji-compass-notifier) リポジトリの
   GitHub Actions(`ig-feed.yml`)が毎朝8:15頃、Graph APIで最新3投稿を取得し、
   画像と `output/ig_feed/feed.json` をコミットします
2. このサイトの `js/main.js` がそのファイルを読み込んで表示します

つまり **Instagramに投稿するだけで、翌朝までにサイトへ自動反映**されます。
すぐ反映したいときは、notifierリポジトリの Actions タブ → ig-feed → Run workflow で手動実行できます。
フィードが取得できない場合でも、サイトはフォローボタンだけを表示して正常に動きます
(認証トークンはnotifier側の `refresh-ig-token.yml` が自動更新しています)。

## 制作メモ

- 運営: 一般社団法人Local Education
- お問い合わせフォーム: Google Form 埋め込み(`index.html` 内の iframe の `src` を差し替えれば変更可能)
- 地図: Google マップ埋め込み(APIキー不要の `output=embed` 方式)
