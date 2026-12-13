import { Link } from "react-router-dom";
import {
    ArrowLeft,
    ArrowUpRight,
    CalendarDays,
    Clapperboard,
    Clock3,
    MapPin,
    Printer,
} from "lucide-react";
import CallSheetActions from "./CallSheetActions";
import { formatDate, formatTime } from "../../utils/dateFormatter";
import NotFoundPage from "../../pages/NotFoundPage";

export default function CallSheetPreview({ sheet, shared = false }) {
    if (!sheet)
        return <NotFoundPage text="This call sheet could not be found." />;
    return (
        <div className="document-wrap">
            <div className="document-actions screen-only">
                {shared ? (
                    <Link className="back-link" to="/">
                        CallSheet workspace <ArrowUpRight size={15} />
                    </Link>
                ) : (
                    <Link className="back-link" to="/">
                        {" "}
                        <ArrowLeft size={15} /> Dashboard
                    </Link>
                )}
                <div>
                    {!shared && (
                        <Link
                            className="btn btn-quiet"
                            to={`/edit/${sheet.id}`}
                        >
                            Edit sheet
                        </Link>
                    )}
                    <CallSheetActions sheet={sheet} />
                    <button
                        type="button"
                        className="btn btn-primary-custom"
                        onClick={() => window.print()}
                    >
                        <Printer size={15} /> Print / PDF
                    </button>
                </div>
            </div>
            <article className="call-document">
                <div className="doc-masthead">
                    <div className="doc-brand">
                        <span className="brand-mark">
                            <Clapperboard size={17} />
                        </span>{" "}
                        CALLSHEET
                    </div>
                    <span className="doc-date-label">
                        DAILY PRODUCTION SCHEDULE
                    </span>
                </div>
                <div className="doc-title-block">
                    <div>
                        <span className="doc-kicker">
                            PRODUCTION CALL SHEET
                        </span>
                        <h1>{sheet.productionName}</h1>
                    </div>
                    <div className="doc-day-mark">
                        <span>SHOOT DAY</span>
                        <strong>
                            {formatDate(sheet.date, { day: "2-digit" })}
                        </strong>
                        <small>
                            {formatDate(sheet.date, {
                                month: "long",
                                year: "numeric",
                            })}
                        </small>
                    </div>
                </div>
                <div className="doc-summary">
                    <div className="doc-location">
                        <MapPin size={17} />
                        <span>
                            <small>SHOOTING LOCATION</small>
                            <strong>{sheet.location}</strong>
                        </span>
                    </div>
                    <div className="doc-general-call">
                        <Clock3 size={17} />
                        <span>
                            <small>GENERAL CALL</small>
                            <strong>{formatTime(sheet.callTime)}</strong>
                        </span>
                    </div>
                    <div className="doc-date">
                        <CalendarDays size={17} />
                        <span>
                            <small>SHOOTING DATE</small>
                            <strong>{formatDate(sheet.date)}</strong>
                        </span>
                    </div>
                </div>
                <section className="doc-section">
                    <div className="doc-section-title">
                        <span>01</span>
                        <h2>Schedule of scenes</h2>
                        <i />
                    </div>
                    <div className="table-responsive">
                        <table className="schedule-table">
                            <thead>
                                <tr>
                                    <th>SCENE</th>
                                    <th>DESCRIPTION</th>
                                    <th>TIME</th>
                                    <th>CAST / CHARACTERS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {sheet.scenes.map((scene, index) => (
                                    <tr key={scene.id || index}>
                                        <td>
                                            <strong className="scene-badge">
                                                {scene.number || index + 1}
                                            </strong>
                                        </td>
                                        <td>{scene.description}</td>
                                        <td>
                                            <span className="time-label">
                                                <Clock3 size={13} />
                                                {formatTime(scene.time)}
                                            </span>
                                        </td>
                                        <td>
                                            {scene.cast?.length ? (
                                                scene.cast.map((c, i) => (
                                                    <div
                                                        className="cast-document"
                                                        key={c.id || i}
                                                    >
                                                        <strong>
                                                            {c.name ||
                                                                "Cast member"}
                                                        </strong>
                                                        <span>
                                                            {c.character ||
                                                                "Character TBD"}
                                                        </span>
                                                        {c.callTime && (
                                                            <small className="cast-call">
                                                                Call{" "}
                                                                {formatTime(
                                                                    c.callTime,
                                                                )}
                                                            </small>
                                                        )}
                                                    </div>
                                                ))
                                            ) : (
                                                <span className="muted">
                                                    No cast assigned
                                                </span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
                <div className="doc-footer">
                    <div>
                        <span className="footer-star">✳</span>
                        <span>
                            <strong>Have a great shoot.</strong>
                            <small>
                                Please arrive camera ready at your call time.
                            </small>
                        </span>
                    </div>
                    <span>
                        Generated with <b>CallSheet</b>
                    </span>
                </div>
            </article>
        </div>
    );
}
