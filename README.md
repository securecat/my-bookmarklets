# My Bookmarklets

個人的なブックマークレット集です。誰かの役に立つかもしれないということで公開しておきます。

## Installation

[インストールページ](https://securecat.github.io/my-bookmarklets/)を開き、各ブックマークレット名のリンクをブラウザのブックマークバーへドラッグ&ドロップしてください。

ドラッグができない場合は、各 `.js` ファイルの内容に`Javascript:`スキームをつけて、ブラウザのブックマークのURLとしてください。

## Bookmarklets

### kinotento

紀伊国屋書店ウェブストアの店頭在庫在庫検索はとても便利で貴重な機能ですが、調べるのがかなり面倒なので作りました。このブックマークレットを日本地図の画面で実行すれば、全店舗での在庫を調べて、店舗一覧の各店舗に結果を表示します。

[Install / View](./bookmarklets/kinotento.js)

### notion-link-visibility

Notion のリンク・メンション・目次・未入力のプロパティ・コメントの日付などの薄いグレーの文字を見やすい色にし、半透明の極細の下線を標準の下線に戻します。ボタンブロックの枠線とインラインコードも、見やすい色にします。もう一度実行すると元に戻ります。

Tampermonkey 用のユーザースクリプト [notion-link-visibility.user.js](https://github.com/securecat/tampermonkey-userscripts/blob/main/userscripts/notion-link-visibility.user.js) を、Tampermonkey をインストールできない環境でも使えるようにブックマークレットにしたものです。

[Install / View](./bookmarklets/notion-link-visibility.js)

### unlock

サイトが仕込んでいるコピー・右クリック・テキスト選択の禁止を解除します。動的に追加される要素やShadow DOMにも対応しています。

[Install / View](./bookmarklets/unlock.js)

### URL CleanCopy

表示中のページのURLから、「?」以降のパラメーターと「#」以降を取り除いて、クリップボードにコピーします。YouTube の動画ページでは、動画を指定する `v=` だけを残します。

[Install / View](./bookmarklets/url-clean-copy.js)


