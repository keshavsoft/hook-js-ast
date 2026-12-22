const ROUTE_METHODS = new Set(["route", "get", "post", "put", "delete", "patch", "use"]);

export const extractRouteCallsFromBody = (body = [], scope = "program") => {
    const calls = [];

    body.forEach((node, index) => {
        if (node.type !== "ExpressionStatement") return;
        const expr = node.expression;
        if (expr?.type !== "CallExpression" || expr.callee?.type !== "MemberExpression") return;

        const method = expr.callee.property?.name ?? null;
        if (!ROUTE_METHODS.has(method)) return;

        calls.push({
            index,
            scope,
            object: expr.callee.object?.name ?? null,
            method,
            path: expr.arguments?.[0]?.value ?? null
        });
    });

    return calls;
};

export default extractRouteCallsFromBody;
