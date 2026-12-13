export const emptySheet = () => ({
    productionName: "",
    date: "",
    location: "",
    callTime: "",
    scenes: [],
});
export const emptyScene = () => ({
    id: crypto.randomUUID(),
    number: "",
    description: "",
    time: "",
    cast: [],
});
export const emptyCast = () => ({
    id: crypto.randomUUID(),
    name: "",
    character: "",
    callTime: "",
});
