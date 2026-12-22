import { extractRouteCallsFromBody } from "./extractRouteCalls.js";

const resolveFunctionNode = (node) => {
    if (node.type === "FunctionDeclaration") return node;
    if (node.type === "ExportDefaultDeclaration" && node.declaration?.type === "FunctionDeclaration") {
        return node.declaration;
    }
    return null;
};

const extractFunctionBodies = (body = []) => {
    const functionBodies = [];

    body.forEach((node, programIndex) => {
        const fnNode = resolveFunctionNode(node);
        const fnBody = fnNode?.body?.body;
        if (!Array.isArray(fnBody)) return;

        const name = fnNode.id?.name ?? "anonymous";
        const returnIndex = fnBody.findIndex(stmt => stmt.type === "ReturnStatement");

        functionBodies.push({
            name,
            programIndex,
            statementCount: fnBody.length,
            returnIndex,
            routeCalls: extractRouteCallsFromBody(fnBody, `function:${name}`)
        });
    });

    return functionBodies;
};

export default extractFunctionBodies;
