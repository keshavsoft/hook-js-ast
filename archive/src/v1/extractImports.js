const extractImports = (body = []) => {
    const items = [];

    body.forEach((node, index) => {
        if (node.type !== "ImportDeclaration") return;

        const locals = (node.specifiers ?? []).map(spec => spec.local?.name).filter(Boolean);
        items.push({
            index,
            source: node.source?.value ?? null,
            locals
        });
    });

    return {
        count: items.length,
        startIndex: items.length ? items[0].index : -1,
        endIndex: items.length ? items[items.length - 1].index : -1,
        items
    };
};

export default extractImports;
