import { Link } from "react-router-dom";
import {
    ArrowUpRight,
    CalendarDays,
    Clapperboard,
    MapPin,
    MoreHorizontal,
} from "lucide-react";
import { formatDate, formatTime } from "../../utils/dateFormatter";

export default function CallSheetCard({ sheet, onDelete }) {
    return (
        <article className="sheet-card">
            <div className="sheet-card-top">
                <div className="production-symbol">
                    <Clapperboard size={19} />
                </div>
                <button
                    type="button"
                    className="icon-button more-button"
                    onClick={onDelete}
                    aria-label="Delete call sheet"
                >
                    <MoreHorizontal size={18} />
                </button>
            </div>
            <h3>{sheet.productionName}</h3>
            <div className="card-meta">
                <span>
                    <CalendarDays size={14} />
                    {formatDate(sheet.date)}
                </span>
                <span>
                    <MapPin size={14} />
                    {sheet.location || "Location TBD"}
                </span>
            </div>
            <div className="card-divider" />
            <div className="card-bottom">
                <div>
                    <span className="meta-label">GENERAL CALL</span>
                    <strong>{formatTime(sheet.callTime)}</strong>
                </div>
                <span className="scene-count">
                    {sheet.scenes.length} scenes
                </span>
            </div>
            <div className="card-actions">
                <Link to={`/view/${sheet.id}`} className="btn btn-dark-soft">
                    View sheet <ArrowUpRight size={15} />
                </Link>
                <Link to={`/edit/${sheet.id}`} className="btn btn-quiet">
                    Edit
                </Link>
            </div>
        </article>
    );
}
