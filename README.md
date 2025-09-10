# Terraform AWS Provider Watcher (React + Vite)

Terraform AWS Provider のGitHub Releasesを定期的に参照し、直近N日間に公開されたリリースから以下のセクションを抽出・表示するシングルページアプリです。

- FEATURES: 新機能
- ENHANCEMENTS: 機能改善（= 更新された機能）
- BUG FIXES: 不具合修正

## 技術スタック
- Vite + React 18 + TypeScript
- Chakra UI (UIコンポーネント)
- TanStack Query (取得・キャッシュ・自動再取得)
- date-fns (日付整形)

## 使い方
1. Node.js 18 以上を用意します。
2. 依存関係をインストールします。
   ```bash
   npm i
   ```
3. 開発サーバーを起動します。
   ```bash
   npm run dev
   ```
4. ブラウザで表示されたURL(通常 http://localhost:5173) を開きます。

## GitHub APIとレート制限について
- データは GitHub Releases API (`hashicorp/terraform-provider-aws`) から取得します。
- 本アプリは匿名アクセスのみで動作します（トークン入力UIはありません）。
- 匿名アクセスにはレート制限（概ね 60 req/hour/IP）があるため、長時間の自動更新や頻繁な再取得では上限に達する場合があります。
  - その場合は時間を置いて再試行するか、自動更新間隔を長めに設定してください。

## 画面の主な機能
- 期間固定: 直近7日間のリリースを取得・表示。
- 今すぐ再取得: ワンクリックで最新化。
- Markdownでコピー: 現在表示中の結果をMarkdownとしてクリップボードにコピー。
 - 背景: 暗めの星空アニメーション（常時ダーク背景、テーマ切替なし）。

## 実装の仕組み
- `src/api/github.ts`: Releases APIを呼び出し、`published_at >= (今日 - 7日)` のリリースに絞り込みます。
- `src/parser/releaseParser.ts`: リリース本文(Release Notes)から `FEATURES / ENHANCEMENTS / BUG FIXES / BREAKING CHANGES / NOTES` セクションを抽出します。
- `src/components/*`: 結果一覧、Markdown出力UI。

## ビルド/デプロイ
- 本番ビルド: `npm run build`
- 生成物は `dist/` に出力されるため、任意の静的ホスティング（GitHub Pages等）に配置できます。

## 注意事項
- リリースノートの記法は基本的に安定していますが、将来的なフォーマット変更により一部の項目が「未分類」になる可能性があります。その場合はパーサ(`releaseParser.ts`)の正規表現を調整してください。
- 機能分類（ENHANCEMENTS=更新、BUG FIXES=修正）の日本語表記は説明上の便宜であり、公式の和訳ではありません。

## カスタマイズ例
- 監視対象リポジトリの変更: `src/api/github.ts` の `AWS_PROVIDER_REPO` を変更。
- デフォルト自動更新間隔: `src/App.tsx` の `autoRefreshMs` 既定値を変更。
- 追加のセクション抽出: `releaseParser.ts` に項目を追加。

---
このプロジェクトはクライアントサイドのみで動作します。サーバーレス関数やDBは不要です。
