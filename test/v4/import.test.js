import test from "node:test";
import assert from "node:assert/strict";
import { generate } from "astring";
import hookJs from "../../src/v4/index.js";

import templates from "json-api-builder-input-templates-routes-js"
import snippet from "json-api-builder-input-snippets-routes-js"

test("inserts declaration after variableDeclaration", () => {
    console.log("templates : ", templates);

    let baseAst = templates?.estree;
    let astToInsert = snippet?.estree;

    hookJs({
        baseAst, insertIndexString: "knowledge?.imports?.endIndex",
        blankLinesAfter: true, astToInsert,
        replacements: {}, showLog: false
    });

    console.log("aaaaaaa : ", baseAst);
});