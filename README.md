# ast-knowledge

[![npm version](https://img.shields.io/npm/v/ast-knowledge.svg)](https://www.npmjs.com/package/ast-knowledge)
[![GitHub Pages](https://img.shields.io/badge/docs-GitHub%20Pages-blue)](https://keshavsoft.github.io/ast-knowledge/)
[![GitHub](https://img.shields.io/badge/repo-GitHub-181717)](https://github.com/keshavsoft/ast-knowledge)

Pure ESTree AST analyzer returning structural knowledge JSON (`summary`, `imports`, `exports`, `functionBodies`, and `routeCalls`).

## Links

- [Documentation (GitHub Pages)](https://keshavsoft.github.io/ast-knowledge/)
- [Monaco Playground (V1)](https://keshavsoft.github.io/ast-knowledge/monaco/v1/)
- [npm package](https://www.npmjs.com/package/ast-knowledge)
- [GitHub repository](https://github.com/keshavsoft/ast-knowledge)

## Install

```bash
npm install ast-knowledge
```

## Usage (Node / ESM)

```js
import analyzeAst from "ast-knowledge";

const knowledge = analyzeAst(astJson);
console.log(knowledge);
```

## Usage (Browser · `window.ks.ast.knowledge`)

```html
<script type="module" src="https://keshavsoft.github.io/ast-knowledge/dist/v1/min.js"></script>
<script type="module">
  const knowledge = window.ks.ast.knowledge.analyzeAst(astJson);
  console.log(knowledge);
</script>
```

## License

MIT © KeshavSoft.
# hook-js-ast
