import test from "node:test";
import assert from "node:assert/strict";
import { generate } from "astring";
import hookJs from "../../src/v2/index.js";

const analyzeAst = (ast) => {
    const body = ast.body ?? [];
    let varEndIndex;
    let exportStartIndex;

    body.forEach((node, idx) => {
        if (node.type === "VariableDeclaration") {
            varEndIndex = idx;
        }
        if (exportStartIndex === undefined && (node.type === "ExportDefaultDeclaration" || node.type === "ExportNamedDeclaration")) {
            exportStartIndex = idx;
        }
    });

    return {
        variableDeclaration: varEndIndex !== undefined ? { endIndex: varEndIndex } : undefined,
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

const declarationAst = {
    type: "VariableDeclaration",
    kind: "const",
    declarations: [{
        type: "VariableDeclarator",
        id: { type: "Identifier", name: "poka" },
        init: {
            type: "ArrowFunctionExpression",
            async: true,
            params: [{ type: "Identifier", name: "c" }],
            body: {
                type: "BlockStatement",
                body: [{
                    type: "ReturnStatement",
                    argument: {
                        type: "CallExpression",
                        callee: { type: "MemberExpression", object: { type: "Identifier", name: "c" }, property: { type: "Identifier", name: "json" }, computed: false },
                        arguments: [{ type: "ObjectExpression", properties: [{ type: "Property", key: { type: "Identifier", name: "ok" }, value: { type: "Literal", value: true }, kind: "init" }] }]
                    }
                }]
            }
        }
    }]
};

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

test("inserts declaration after variableDeclaration and usage before export default", () => {
    globalThis.window = { ks: { ast: { knowledge: { analyzeAst } } } };

    const baseAst = createBaseAst();

    // 1. Insert declaration
    hookJs(baseAst, "knowledge?.variableDeclaration?.endIndex + 1", 1, declarationAst, { poka: "readHandler" });
    // 2. Insert usage
    hookJs(baseAst, "knowledge?.exports?.startIndex", 1, usageAst, { raka: "readHandler", poka: "/read" });

    const code = generate(baseAst, { indent: "  ", lineEnd: "\n" });
    const exportIdx = code.indexOf("export default endPoints;");
    const usageIdx = code.indexOf('endPoints.get("/read", readHandler);');
    const declIdx = code.indexOf("const readHandler = async c =>");

    assert.ok(declIdx !== -1, "declaration should be present");
    assert.ok(usageIdx !== -1, "usage should be present");
    assert.ok(exportIdx !== -1, "export default should be present");
    assert.ok(declIdx < usageIdx, "declaration should appear before usage");
    assert.ok(usageIdx < exportIdx, "usage should appear before export default");
});
