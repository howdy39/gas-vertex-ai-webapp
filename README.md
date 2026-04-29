# gas-vertex-ai-webapp

Google Apps Script と Vertex AI (Gemini) を組み合わせたウェブアプリ

## Tech Stack

- [google/clasp](https://github.com/google/clasp)
- [rollup](https://rollupjs.org/)
- [TypeScript](http://www.typescriptlang.org/)
- [ESLint](https://github.com/eslint/eslint)
- [Prettier](https://prettier.io/)
- [Jest](https://facebook.github.io/jest/)
- [Vertex AI (Gemini)](https://cloud.google.com/vertex-ai)

## Prerequisites

- [Node.js](https://nodejs.org/)
- [google/clasp](https://github.com/google/clasp) (グローバルインストール推奨)
- Google Cloud Project
  - Vertex AI API が有効化されていること

## Getting Started

### Install dependencies

```
npm install
```

### Configuration

#### `.clasp.json` を作成して scriptId を設定する

`.clasp.json` は `.gitignore` に含まれているため、手動で作成してください。  
scriptId の確認方法: https://github.com/google/clasp#scriptid-required

```json
{
  "scriptId": "<your_script_id>",
  "rootDir": "dist"
}
```

#### GCP_PROJECT_ID をスクリプトプロパティに設定する

GASスクリプトエディタの「プロジェクトの設定」→「スクリプト プロパティ」から以下を設定してください。

| プロパティ名 | 値 |
|---|---|
| `GCP_PROJECT_ID` | GCPプロジェクトID |

#### Vertex AI Advanced Service を有効化する

`src/appsscript.json` に設定済みですが、GASスクリプトエディタの「サービス」から Vertex AI を有効化する必要があります。

### Development and build

```
npm run build
```

### Push to GAS

```
npm run push
```

## License

This software is released under the MIT License, see LICENSE.txt.
