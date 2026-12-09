# Open All Links for PopClip

A [PopClip](https://www.popclip.app/) extension that opens every link in the selected text as browser tabs, including URLs hidden behind link text.

PopClip's built-in *Open Link* action only sees URLs written out in the text. This extension also reads the HTML of the selection, so it works with links in chat apps, web pages and rich-text documents.

The extension package is in [`OpenAllLinks.popclipext`](OpenAllLinks.popclipext). See its [readme](OpenAllLinks.popclipext/readme.md) for options and details.

## Install

- From the PopClip Extensions Directory, once it is published there.
- Or download this repository and double-click `OpenAllLinks.popclipext`. PopClip shows a warning for unsigned extensions; this one contains only JavaScript.

Requires PopClip 2026.8.1 or later.

## Privacy

The extension does not send the selected text anywhere. It only asks the browser to open the URLs found in the selection.

## License

[MIT](LICENSE) © BoxPistols

---

## 日本語

選択したテキストに含まれるリンクを、リンク文字の裏にあるURLも含めて、まとめてブラウザのタブで開くPopClip拡張です。

- **インストール:** 公式ディレクトリで公開されたらそこから入れられます。それまでは、このリポジトリをダウンロードして `OpenAllLinks.popclipext` をダブルクリックしてください。
- **設定:** 開くブラウザ、一度に開く上限（10・20・30・50件）、開かないドメインを選べます。Shiftを押しながら押すと裏のタブで開きます。
- **プライバシー:** 選択したテキストをどこにも送りません。見つけたURLをブラウザで開くだけです。
- **動作環境:** PopClip 2026.8.1以降。
