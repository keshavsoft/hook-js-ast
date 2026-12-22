import analyzeAst from "ast-knowledge";

import insertStatementAndShift from "./insertStatementAndShift.js";
import registerGlobal from "./register/index.js";

const replacePlaceholders = (node, replacements) => {
    const raw = JSON.stringify(node);
    let updated = raw;
    for (const [token, value] of Object.entries(replacements)) {
        updated = updated.split(token).join(value);
    }
    return JSON.parse(updated);
};

const startFunc = ({ baseAst, insertIndexString,
    blankLinesAfter, astToInsert, replacements, showLog = false }) => {
    if (showLog) console.log("insertIndexString : ", insertIndexString);

    const knowledge = analyzeAst(baseAst);

    if (showLog) console.log("knowledge : ", knowledge);

    const startIndex = eval(insertIndexString);

    if (startIndex) console.log("startIndex : ", startIndex);

    if (astToInsert) {
        const declarationToInsert = replacePlaceholders(astToInsert, replacements);
        const insertIndex = Number.isInteger(startIndex) ? startIndex : baseAst.body.length;

        insertStatementAndShift(baseAst, insertIndex, declarationToInsert, blankLinesAfter);
    };

    return baseAst;
};

export default startFunc;

registerGlobal(startFunc);