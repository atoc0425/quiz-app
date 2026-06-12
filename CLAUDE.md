# quiz-app

一般常識クイズアプリ。HTML/CSS/JavaScript のみで構成されたフロントエンドアプリケーション。

## 技術スタック

- **HTML5** — マークアップ・画面構成
- **CSS3** — スタイリング（レスポンシブ対応）
- **JavaScript (Vanilla JS)** — ゲームロジック・DOM操作

バックエンドなし。ビルドツールなし。外部ライブラリなし。

## ファイル構成（想定）

```
quiz-app/
├── index.html       # エントリーポイント
├── style.css        # スタイルシート
├── script.js        # ゲームロジック
└── questions.js     # クイズ問題データ（または questions.json）
```

## 開発方針

- `index.html` をブラウザで直接開いて動作確認する（サーバー不要）
- ES モジュール（`import/export`）は使用しない（ローカルファイル制約のため）
- クイズデータは JavaScript の配列オブジェクトとして管理する

## コーディング規約

- インデントはスペース 2 つ
- 関数はアロー関数より `function` 宣言を優先（可読性のため）
- DOM 要素の取得は `querySelector` / `querySelectorAll` を使用
- コメントは日本語で記述

## クイズ問題の形式

```js
{
  question: "問題文",
  choices: ["選択肢A", "選択肢B", "選択肢C", "選択肢D"],
  answer: 0  // 正解のインデックス（0始まり）
}
```

## 動作確認

```
index.html をブラウザ（Chrome / Edge 推奨）で開く
```
