import test from "node:test";
import assert from "node:assert/strict";
import { generate } from "astring";
import hookJs from "../../src/v2/index.js";

const analyzeAst = (ast) => {
    const body = ast.body ?? [];
    let exportStartIndex;

    body.forEach((node, idx) => {
        if (exportStartIndex === undefined && (node.type === "ExportDefaultDeclaration" || node.type === "ExportNamedDeclaration")) {
            exportStartIndex = idx;
        }
    });

    return {
        exports: exportStartIndex !== undefined ? { startIndex: exportStartIndex } : undefined
    };
};

const createBaseAst = () => ({
    type: "Program",
    start: 0,
    end: 86,
    body: [
        {
            type: "ImportDeclaration",
            specifiers: [{ type: "ImportSpecifier", imported: { type: "Identifier", name: "Hono" }, local: { type: "Identifier", name: "Hono" } }],
            source: { type: "Literal", value: "hono" }
        },
        {
            type: "VariableDeclaration",
            kind: "const",
            declarations: [{
                type: "VariableDeclarator",
                id: { type: "Identifier", name: "endPoints" },
                init: { type: "NewExpression", callee: { type: "Identifier", name: "Hono" }, arguments: [] }
            }]
        },
        {
            type: "ExportDefaultDeclaration",
            declaration: { type: "Identifier", name: "endPoints" }
        }
    ]
});

const usageAst = {
    type: "ExpressionStatement",
    expression: {
        type: "CallExpression",
        callee: { type: "MemberExpression", object: { type: "Identifier", name: "endPoints" }, property: { type: "Identifier", name: "get" }, computed: false },
        arguments: [
            { type: "Literal", value: "poka" },
            { type: "Identifier", name: "raka" }
        ]
    }
};

test("inserts usage before export default", () => {
    globalThis.window = { ks: { ast: { knowledge: { analyzeAst } } } };

    const baseAst = createBaseAst();
    hookJs(baseAst, "knowledge?.exports?.startIndex", 1, usageAst, { raka: "readHandler", poka: "/read" });

    const code = generate(baseAst, { indent: "  ", lineEnd: "\n" });
    const usageIdx = code.indexOf('endPoints.get("/read", readHandler);');
    const exportIdx = code.indexOf("export default endPoints;");

    assert.ok(usageIdx !== -1, "usage should be present");
    assert.ok(usageIdx < exportIdx, "usage should appear before export default");
});
