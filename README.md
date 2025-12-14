# カウンターアプリ

Nuxt3 を使って簡単なカウンターアプリを作成しました。
作成日時　 2025 年 12 月 14 日

<img width="1034" height="407" alt="Image" src="https://github.com/user-attachments/assets/83c9bad2-e8ce-4d70-8f05-dedab7c62259" />

## アプリケーション URL

開発環境：`http://localhost:3000`

## 使用技術（実行環境）

Nuxt：3.2.3、node.js：18.15.0、yarn： v1.22.22

## 環境構築

git@github.com:fukumamire/nuxt3-counter.git

① プロジェクトをクローン

②Nuxt 3 プロジェクトを初期化

`npx nuxi@3.2.3 init`

③package.json の修正追加

`"nuxt": "3.2.3"へ修正`

追加

```
"resolutions": {
    "nitropack": "1.0.0",
    "@nuxt/telemetry": "3.2.0"
  }
```

④.env ファイルの作成

`echo "NUXT_TELEMETRY_DISABLED=true" > .env`

⑤ パッケージをインストール

`yarn install`

※this list: 2.6.6 　を選択

⑥ 作成したプロジェクトを起動

`yarn dev -o`
