const KEY = "callsheet.records.v1";

export function getAllCallSheets() {
    try {
        const value = JSON.parse(localStorage.getItem(KEY) || "[]");
        return Array.isArray(value) ? value : [];
    } catch {
        return [];
    }
}

export function getCallSheetById(id) {
    return getAllCallSheets().find((sheet) => sheet.id === id) || null;
}
export function createCallSheet(data) {
    const sheet = {
        ...data,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(KEY, JSON.stringify([sheet, ...getAllCallSheets()]));
    return sheet;
}
export function updateCallSheet(id, data) {
    const records = getAllCallSheets();
    const index = records.findIndex((sheet) => sheet.id === id);
    if (index < 0) throw new Error("Call sheet not found");
    records[index] = {
        ...records[index],
        ...data,
        id,
        updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(KEY, JSON.stringify(records));
    return records[index];
}
export function deleteCallSheet(id) {
    localStorage.setItem(KEY, JSON.stringify(getAllCallSheets().filter((sheet) => sheet.id !== id)));
}
