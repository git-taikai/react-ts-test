# React + TypeScript + Tailwind CSS 学習環境

このプロジェクトは、React、TypeScript、Tailwind CSSを学習するための環境です。Viteを使用して高速な開発サーバーとホットリロード機能を提供します。

## セットアップ

### 必要な環境

- Node.js (v18以上推奨)
- npm または yarn

### インストール

```bash
npm install
```

### 開発サーバーの起動

```bash
npm run dev
```

ブラウザで `http://localhost:5173` を開いてアプリケーションを確認できます。

### ビルド

プロダクション用のビルドを作成する場合：

```bash
npm run build
```

### プレビュー

ビルド結果をプレビューする場合：

```bash
npm run preview
```

## プロジェクト構造

```
react-ts-test/
├── src/
│   ├── components/          # Reactコンポーネント
│   │   ├── Counter.tsx      # カウンターコンポーネント（useStateの例）
│   │   └── UserCard.tsx     # ユーザーカードコンポーネント（型定義の例）
│   ├── App.tsx              # メインアプリケーションコンポーネント
│   ├── main.tsx             # アプリケーションのエントリーポイント
│   └── index.css            # Tailwind CSSディレクティブ
├── public/                  # 静的ファイル
├── index.html               # HTMLエントリーポイント
├── package.json             # 依存関係とスクリプト
├── tsconfig.json            # TypeScript設定
├── vite.config.ts           # Vite設定
├── tailwind.config.js       # Tailwind CSS設定
└── postcss.config.js        # PostCSS設定
```

## 学習ポイント

### TypeScriptの型定義

このプロジェクトでは、以下のTypeScriptの機能を学習できます：

1. **インターフェース定義** (`interface`)
   - `Counter.tsx` と `UserCard.tsx` で使用例を確認できます

2. **型エイリアス** (`type`)
   - `App.tsx` で `User` 型の定義例を確認できます

3. **ジェネリクス**
   - `useState<number>` のように型パラメータを指定できます

4. **ユニオン型**
   - `role: 'admin' | 'user' | 'guest'` のように複数の型を組み合わせられます

### React Hooks

1. **useState**
   - `Counter.tsx` で状態管理の例を確認できます
   - `App.tsx` で配列の状態管理の例を確認できます

2. **イベントハンドラー**
   - 型安全なイベントハンドラーの書き方を学習できます

### Tailwind CSS

1. **ユーティリティクラス**
   - レスポンシブデザイン（`md:grid-cols-2` など）
   - カラーパレット（`bg-blue-500`、`text-gray-800` など）
   - スペーシング（`p-6`、`mb-4` など）

2. **コンポーネントスタイリング**
   - ホバーエフェクト（`hover:bg-blue-600`）
   - トランジション（`transition-colors`）
   - シャドウとボーダー（`shadow-md`、`rounded-lg`）

## 学習リソース

### 公式ドキュメント

- **React**: https://react.dev
  - コンポーネント、Hooks、状態管理など
- **TypeScript**: https://www.typescriptlang.org
  - 型システム、インターフェース、ジェネリクスなど
- **Tailwind CSS**: https://tailwindcss.com
  - ユーティリティクラス、レスポンシブデザインなど
- **Vite**: https://vite.dev
  - ビルドツール、開発サーバーなど

### 推奨学習順序

1. **React基礎**
   - コンポーネントの作成
   - JSXの記法
   - Propsの受け渡し

2. **TypeScript基礎**
   - 基本的な型（string, number, boolean）
   - インターフェースと型エイリアス
   - 関数の型定義

3. **React Hooks**
   - useState
   - useEffect（必要に応じて）
   - カスタムフック（応用）

4. **Tailwind CSS**
   - ユーティリティクラスの基本
   - レスポンシブデザイン
   - カスタマイズ

## サンプルコンポーネント

### Counter コンポーネント

`src/components/Counter.tsx` では以下の内容を学習できます：

- TypeScriptのインターフェース定義
- useState Hookの使用
- イベントハンドラーの型定義
- Tailwind CSSによるスタイリング

### UserCard コンポーネント

`src/components/UserCard.tsx` では以下の内容を学習できます：

- 複雑な型定義（ユニオン型）
- 条件付きレンダリング
- オプショナルなProps
- 関数型のProps

## 次のステップ

1. 既存のコンポーネントを編集して動作を確認
2. 新しいコンポーネントを作成
3. より複雑な状態管理を実装（useReducer、Context APIなど）
4. カスタムフックの作成
5. フォーム処理の実装

## トラブルシューティング

### 開発サーバーが起動しない場合

```bash
# node_modulesを削除して再インストール
rm -rf node_modules package-lock.json
npm install
```

### Tailwind CSSのスタイルが適用されない場合

1. `tailwind.config.js` の `content` パスが正しいか確認
2. `src/index.css` にTailwindディレクティブが含まれているか確認
3. `src/main.tsx` で `index.css` がインポートされているか確認

## ライセンス

このプロジェクトは学習目的で作成されています。
