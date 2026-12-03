# devtools-propeller

ブラウザーの開発者ツールで、プロペラ帽をかぶったペンギンのAAが回ります。

[デモを開く](https://h4m4chi-ttr.github.io/devtools-propeller/) → F12 → Elements（要素）。`<html>` のすぐ上の HTML コメントに「暇なの？」とペンギンが出てきます。

## コードから使う

`index.js` をブラウザー向けのモジュールとして読み込みます。コメントの先頭に表示するメッセージは省略できます。

```js
import { startPropeller } from "./index.js";

const stop = startPropeller({ message: "暇なの？" });

// 回転を止めてコメントを消すとき
stop();
```

動作中は、同じコメント1個の内容を80ミリ秒ごとに更新します。非表示のタブではタイマーを休止します。ページ全体を監視する `MutationObserver` には、監視設定に応じてコメントの追加・更新・削除が通知されます。

## ライセンス

ソースコードとオリジナルのペンギンAAは [0BSD](LICENSE) で利用できます。
