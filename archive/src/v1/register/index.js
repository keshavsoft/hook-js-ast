import meta from "./meta.js";

export const registerGlobal = (analyzeAst) => {
    if (!analyzeAst || typeof globalThis === "undefined") return;

    globalThis.ks ??= {};
    globalThis.ks.ast ??= {};

    globalThis.ks.ast.knowledge = {
        meta,
        analyzeAst
    };
};

export default registerGlobal;
