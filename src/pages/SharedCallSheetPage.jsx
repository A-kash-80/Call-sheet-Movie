import { Link, useSearchParams } from "react-router-dom";
import { FileText } from "lucide-react";
import { decodeShareData } from "../utils/shareUrl";
import CallSheetPreview from "../components/callSheet/CallSheetPreview";

export default function SharedCallSheetPage() {
    const [params] = useSearchParams();
    let sheet;
    let error;
    try {
        sheet = decodeShareData(params.get("data"));
    } catch (e) {
        error = e.message;
    }
    return error ? (
        <div className="shared-error">
            <div className="empty-icon">
                <FileText size={23} />
            </div>
            <h1>Call sheet unavailable</h1>
            <p>{error}</p>
            <Link to="/" className="btn btn-primary-custom">
                Go to CallSheet
            </Link>
        </div>
    ) : (
        <div className="shared-view">
            <CallSheetPreview sheet={sheet} shared />
        </div>
    );
}
