# シンプル けいさん ドリル

四則演算（たし算・ひき算・かけ算・わり算）の計算ドリルWebアプリです。3段階の難易度で15問ずつ出題され、タイムと正答数を記録します。

## 技術スタック

- [Nuxt](https://nuxt.com/) 4 / Vue 3
- [Tailwind CSS](https://tailwindcss.com/)
- TypeScript

## セットアップ

```bash
npm install
```

## 開発

```bash
npm run dev
```

`http://localhost:3000` で開発サーバーが起動します。

## ビルド・デプロイ

```bash
npm run generate
```

`docs/` ディレクトリに静的ファイルが生成されます（GitHub Pages 向け）。

## プロジェクト構成

```
app/
├── pages/
│   ├── index.vue              # トップページ（難易度選択・演算メニュー）
│   ├── addition/              # たし算
│   ├── subtraction/           # ひき算
│   ├── multiplication/        # かけ算
│   └── division/              # わり算
│       ├── index.vue          # 問題ページ
│       └── result.vue         # 結果ページ
└── composables/
    ├── useGenerateQuestion.ts # 問題生成ロジック
    └── useDrillResult.ts      # 結果の状態管理
```

## 難易度

| 難易度 | たし算・ひき算 | かけ算・わり算 |
| --- | --- | --- |
| かんたん | 1〜9 | 1〜9 |
| ふつう | 0〜19 | 1〜19 |
| むずかしい | 0〜99 | 1〜99 |
