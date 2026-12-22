import { generate } from "astring";

const shiftNodePositions = (node, characterDelta, lineDelta) => {
    if (!node || typeof node !== "object") return;

    if (Array.isArray(node)) {
        node.forEach((item) => shiftNodePositions(item, characterDelta, lineDelta));
        return;
    }

    if (Number.isInteger(node.start)) node.start += characterDelta;
    if (Number.isInteger(node.end)) node.end += characterDelta;

    if (Array.isArray(node.range)) {
        if (Number.isInteger(node.range[0])) node.range[0] += characterDelta;
        if (Number.isInteger(node.range[1])) node.range[1] += characterDelta;
    }

    if (node.loc) {
        if (Number.isInteger(node.loc.start?.line)) node.loc.start.line += lineDelta;
        if (Number.isInteger(node.loc.end?.line)) node.loc.end.line += lineDelta;
    }

    for (const [key, value] of Object.entries(node)) {
        if (key === "loc" || key === "range" || key === "start" || key === "end") continue;
        shiftNodePositions(value, characterDelta, lineDelta);
    }
};

const insertStatementAndShift = (program, requestedIndex, statement, blankLinesAfter = 0) => {
    const body = program.body ?? [];
    const insertIndex = Number.isInteger(requestedIndex)
        ? Math.max(0, Math.min(requestedIndex, body.length))
        : body.length;
    const anchor = body[insertIndex];
    const previous = body[insertIndex - 1];
    const generatedCode = generate(statement, { indent: "  ", lineEnd: "\n" });
    const internalLineBreaks = (generatedCode.match(/\r\n|\r|\n/g) ?? []).length;
    const trailingGap = Number.isInteger(blankLinesAfter) ? Math.max(0, blankLinesAfter) : 0;
    const characterDelta = generatedCode.length + 1 + trailingGap;
    const lineDelta = internalLineBreaks + 1 + trailingGap;

    const startOffset = Number.isInteger(anchor?.start)
        ? anchor.start
        : Number.isInteger(previous?.end)
            ? previous.end + 1
            : (program.start ?? 0);
    const startLoc = anchor?.loc?.start ?? (previous?.loc?.end
        ? { line: previous.loc.end.line + 1, column: 0 }
        : (program.loc?.start ?? { line: 1, column: 0 }));
    const generatedLines = generatedCode.split(/\r\n|\r|\n/);
    const lastGeneratedLine = generatedLines[generatedLines.length - 1] ?? "";

    statement.start = startOffset;
    statement.end = startOffset + generatedCode.length;
    statement.loc = {
        start: {
            line: startLoc.line,
            column: startLoc.column ?? 0
        },
        end: {
            line: startLoc.line + internalLineBreaks,
            column: internalLineBreaks === 0
                ? (startLoc.column ?? 0) + lastGeneratedLine.length
                : lastGeneratedLine.length
        }
    };

    if (Array.isArray(statement.range)) {
        statement.range = [statement.start, statement.end];
    }

    for (let i = insertIndex; i < body.length; i++) {
        shiftNodePositions(body[i], characterDelta, lineDelta);
    }

    if (Array.isArray(program.comments)) {
        for (const comment of program.comments) {
            if (Number.isInteger(comment.start) && comment.start >= startOffset) {
                shiftNodePositions(comment, characterDelta, lineDelta);
            }
        }
    }

    body.splice(insertIndex, 0, statement);
    program.body = body;

    if (Number.isInteger(program.end)) program.end += characterDelta;
    if (Array.isArray(program.range) && Number.isInteger(program.range[1])) {
        program.range[1] += characterDelta;
    }
    if (Number.isInteger(program.loc?.end?.line)) {
        program.loc.end.line += lineDelta;
    }

    return program;
};

export default insertStatementAndShift;
