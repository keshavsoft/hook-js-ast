import extractVariableDeclaration from "./extractVariableDeclaration.js";
import extractImports from "./extractImports.js";
import extractExports from "./extractExports.js";
import extractFunctionBodies from "./extractFunctionBodies.js";
import { extractRouteCallsFromBody } from "./extractRouteCalls.js";
import registerGlobal from "./register/index.js";

const analyzeAst = (ast) => {
    const body = ast?.body ?? [];

    const variableDeclaration = extractVariableDeclaration(body);
    const imports = extractImports(body);
    const exportsInfo = extractExports(body);
    const functionBodies = extractFunctionBodies(body);
    const topLevelRouteCalls = extractRouteCallsFromBody(body, "program");
    const routeCalls = [
        ...topLevelRouteCalls,
        ...functionBodies.flatMap(fn => fn.routeCalls)
    ];

    return {
        summary: {
            sourceType: ast?.sourceType ?? null,
            totalStatements: body.length,
            importCount: imports.count,
            exportCount: exportsInfo.count,
            functionBodyCount: functionBodies.length,
            variableCount: body.filter(node => node.type === "VariableDeclaration").length,
            routeCallCount: routeCalls.length
        },
        imports,
        exports: exportsInfo,
        functionBodies,
        routeCalls,
        variableDeclaration
    };
};

export { analyzeAst };
export default analyzeAst;

registerGlobal(analyzeAst);