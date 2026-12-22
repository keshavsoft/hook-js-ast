const EXPORT_TYPES = new Set(["ExportDefaultDeclaration", "ExportNamedDeclaration", "ExportAllDeclaration"]);

const resolveExportName = (declaration) => {
    if (!declaration) return null;
    if (declaration.type === "Identifier") return declaration.name;
    if (declaration.id?.name) return declaration.id.name;
    return null;
};

const extractExports = (body = []) => {
    const items = [];
    let defaultExport = null;

    body.forEach((node, index) => {
        if (!EXPORT_TYPES.has(node.type)) return;

        const entry = {
            index,
            type: node.type,
            declarationType: node.declaration?.type ?? null,
            name: resolveExportName(node.declaration)
        };

        items.push(entry);

        if (node.type === "ExportDefaultDeclaration") {
            defaultExport = entry;
        }
    });

    return {
        count: items.length,
        startIndex: items.length ? items[0].index : -1,
        endIndex: items.length ? items[items.length - 1].index : -1,
        defaultExport,
        items
    };
};

export default extractExports;
