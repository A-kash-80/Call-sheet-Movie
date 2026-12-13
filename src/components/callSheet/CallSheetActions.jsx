import { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";
import { createShareUrl } from "../../utils/shareUrl";
import { formatDate } from "../../utils/dateFormatter";

export default function CallSheetActions({ sheet }) {
    const [copied, setCopied] = useState(false);
    const url = () => createShareUrl(sheet);
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(url());
            setCopied(true);
            setTimeout(() => setCopied(false), 2200);
        } catch {
            window.prompt("Copy this share link:", url());
        }
    };
    const share = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: `${sheet.productionName} call sheet`,
                    text: `Call sheet for ${formatDate(sheet.date)}`,
                    url: url(),
                });
                return;
            } catch (error) {
                if (error.name === "AbortError") return;
            }
        }
        await copy();
    };
    return (
        <>
            <button type="button" className="btn btn-quiet" onClick={share}>
                <Share2 size={15} /> Share
            </button>
            <button type="button" className="btn btn-quiet" onClick={copy}>
                {copied ? <Check size={15} /> : <Copy size={15} />} {copied ? "Copied" : "Copy link"}
            </button>
        </>
    );
}
