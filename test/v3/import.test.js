import test from "node:test";
import assert from "node:assert/strict";
import { generate } from "astring";
import hookJs from "../../src/v4/index.js";

import baseAst from './baseAst.json' with {type: 'json'};
import snippet from './snippet.json' with {type: 'json'};

test("inserts declaration after variableDeclaration", () => {
    hookJs({
        baseAst, insertIndexString: "knowledge?.imports?.endIndex",
        blankLinesAfter: true, astToInsert: snippet,
        replacements: {}, showLog: true
    });

    console.log("aaaaaaa : ", baseAst);

});
