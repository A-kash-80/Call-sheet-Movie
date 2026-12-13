const SHARE_DOMAIN = "https://call-sheet-movie.vercel.app";

export function createShareUrl(sheet) {
    const bytes = new TextEncoder().encode(JSON.stringify(sheet));
    let binary = "";
    bytes.forEach((byte) => {
        binary += String.fromCharCode(byte);
    });
    const encoded = btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
    return `${SHARE_DOMAIN}/share?data=${encoded}`;
}

export function decodeShareData(value) {
    if (!value || value.length > 100000) throw new Error("This share link is invalid or incomplete.");
    try {
        const normalized = value.replaceAll("-", "+").replaceAll("_", "/");
        const binary = atob(normalized + "=".repeat((4 - (normalized.length % 4)) % 4));
        const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
        const sheet = JSON.parse(new TextDecoder().decode(bytes));
        if (!sheet?.productionName || !Array.isArray(sheet.scenes)) throw new Error("Invalid data");
        return sheet;
    } catch {
        throw new Error("This share link is invalid or incomplete.");
    }
}
