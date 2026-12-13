import { useParams } from "react-router-dom";
import CallSheetPreview from "../components/callSheet/CallSheetPreview";

export default function ViewCallSheetPage({ sheets }) {
    const { id } = useParams();
    const sheet = sheets.find((item) => item.id === id);
    return (
        <div className="page-wrap view-wrap">
            <CallSheetPreview sheet={sheet} />
        </div>
    );
}
