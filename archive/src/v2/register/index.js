import meta from "./meta.js";

export const registerGlobal = (hookFunc) => {
    if (!hookFunc || typeof globalThis === "undefined") return;

    globalThis.ks ??= {};
    globalThis.ks.ast ??= {};

    globalThis.ks.ast.hook = {
        meta,
        hookFunc
    };
};

export default registerGlobal;
