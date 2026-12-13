import { useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowUpRight,
    CalendarDays,
    Clock3,
    Clapperboard,
    FileText,
    Plus,
    Search,
    Trash2,
    Users,
} from "lucide-react";
import PageHeader from "../components/common/PageHeader";
import CallSheetCard from "../components/callSheet/CallSheetCard";

export default function DashboardPage({
    sheets,
    onDelete,
    all = false,
    upcomingOnly = false,
}) {
    const [query, setQuery] = useState("");
    const [confirm, setConfirm] = useState(null);
    // Search the list directly so the filtering logic stays easy to follow.
    const filtered = sheets.filter((s) =>
        `${s.productionName} ${s.location}`
            .toLowerCase()
            .includes(query.toLowerCase()),
    );
    const upcomingSheets = filtered.filter(
        (sheet) =>
            sheet.date && new Date(`${sheet.date}T23:59:00`) >= new Date(),
    );
    const upcoming = sheets.filter(
        (sheet) =>
            sheet.date && new Date(`${sheet.date}T23:59:00`) >= new Date(),
    ).length;
    const rows = upcomingOnly
        ? upcomingSheets
        : all
          ? filtered
          : filtered.slice(0, 3);
    const showDashboard = !all && !upcomingOnly;
    const todayLabel = new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
    })
        .format(new Date())
        .toUpperCase();
    return (
        <div className="page-wrap">
            <PageHeader
                eyebrow={
                    all ? "LIBRARY" : upcomingOnly ? "UPCOMING" : todayLabel
                }
                title={
                    all
                        ? "All call sheets"
                        : upcomingOnly
                          ? "Upcoming shoots"
                          : "Good morning, Akash"
                }
                subtitle={
                    upcomingOnly
                        ? "Call sheets scheduled for today or later."
                        : all
                          ? "A complete view of your production schedule."
                          : "Here’s what’s happening across your productions."
                }
                action={
                    <Link to="/create" className="btn btn-primary-custom">
                        <Plus size={17} /> New call sheet
                    </Link>
                }
            />
            {showDashboard && (
                <div className="welcome-banner">
                    <div className="banner-copy">
                        <span className="banner-kicker">
                            YOUR NEXT SHOOT STARTS HERE
                        </span>
                        <h2>
                            Make every day on set
                            <br />
                            <em>run like a scene.</em>
                        </h2>
                        <p>
                            Bring your team, schedule, and production details
                            together in one clear call sheet.
                        </p>
                        <Link to="/create" className="banner-link">
                            Create a call sheet <ArrowUpRight size={16} />
                        </Link>
                    </div>
                    <div className="banner-art">
                        <div className="orbit orbit-one" />
                        <div className="orbit orbit-two" />
                        <div className="clap-illustration">
                            <div className="clap-top">
                                <i />
                                <i />
                                <i />
                                <i />
                                <i />
                            </div>
                            <div className="clap-body">
                                <span className="tiny-label">SCENE</span>
                                <b>READY</b>
                                <div className="clap-stripe" />
                            </div>
                        </div>
                        <div className="art-tag tag-one">
                            <CalendarDays size={15} /> Shoot day, sorted
                        </div>
                        <div className="art-tag tag-two">
                            <Users size={15} /> Everyone in sync
                        </div>
                        <div className="sparkle">✳</div>
                    </div>
                    <div className="banner-index">
                        01 <span /> 03
                    </div>
                </div>
            )}
            {showDashboard && (
                <section className="stats-row">
                    <Link
                        to="/sheets"
                        className="stat-card stat-card-link"
                        aria-label="View all call sheets"
                    >
                        <div className="stat-icon purple">
                            <FileText size={18} />
                        </div>
                        <span className="stat-label">TOTAL CALL SHEETS</span>
                        <strong>
                            {sheets.length.toString().padStart(2, "0")}
                        </strong>
                        <small>
                            <span className="trend">
                                <ArrowUpRight size={13} />
                                {sheets.length ? "Active" : "Get started"}
                            </span>{" "}
                            in your workspace
                        </small>
                    </Link>
                    <Link
                        to="/upcoming"
                        className="stat-card stat-card-link"
                        aria-label="View upcoming shoots"
                    >
                        <div className="stat-icon peach">
                            <CalendarDays size={18} />
                        </div>
                        <span className="stat-label">UPCOMING SHOOTS</span>
                        <strong>{upcoming.toString().padStart(2, "0")}</strong>
                        <small>
                            <span className="trend trend-muted">
                                <Clock3 size={13} />
                                {upcoming
                                    ? "On the calendar"
                                    : "Nothing scheduled"}
                            </span>
                        </small>
                    </Link>
                    <div className="stat-card stat-note">
                        <div className="note-top">
                            <span className="note-dot" /> PRODUCTION NOTE
                        </div>
                        <p>
                            “The best call sheet is the one everyone can find.”
                        </p>
                        <span className="note-sign">
                            A little reminder for your next set day ↗
                        </span>
                    </div>
                </section>
            )}
            <section className="sheets-section">
                <div className="section-head">
                    <div>
                        <div className="eyebrow">
                            {upcomingOnly
                                ? "YOUR SCHEDULE"
                                : all
                                  ? "YOUR PRODUCTIONS"
                                  : "KEEP THINGS MOVING"}
                        </div>
                        <h2>
                            {upcomingOnly
                                ? "Upcoming call sheets"
                                : all
                                  ? "Your call sheets"
                                  : "Recent call sheets"}{" "}
                            <span className="count-badge">
                                {upcomingOnly
                                    ? upcomingSheets.length
                                    : sheets.length}
                            </span>
                        </h2>
                    </div>
                    <div className="section-tools">
                        <label className="search-box">
                            <Search size={16} />
                            <input
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search productions..."
                            />
                        </label>
                        {!all && !upcomingOnly && (
                            <Link className="text-link" to="/sheets">
                                View all <ArrowUpRight size={15} />
                            </Link>
                        )}
                    </div>
                </div>
                {rows.length ? (
                    <div className="sheet-grid">
                        {rows.map((sheet) => (
                            <CallSheetCard
                                key={sheet.id}
                                sheet={sheet}
                                onDelete={() => setConfirm(sheet)}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <div className="empty-icon">
                            <Clapperboard size={23} />
                        </div>
                        <h3>
                            {query
                                ? "No productions found"
                                : upcomingOnly
                                  ? "No upcoming shoots scheduled"
                                  : "Your production slate is clear"}
                        </h3>
                        <p>
                            {query
                                ? "Try another title or location."
                                : upcomingOnly
                                  ? "Call sheets dated today or later will appear here."
                                  : "Create your first call sheet and give your crew one place to find the plan."}
                        </p>
                        {!query && !upcomingOnly && (
                            <Link
                                to="/create"
                                className="btn btn-primary-custom"
                            >
                                <Plus size={16} /> Create your first sheet
                            </Link>
                        )}
                    </div>
                )}
            </section>
            {confirm && (
                <div className="dialog-backdrop">
                    <div className="confirm-dialog">
                        <div className="dialog-icon">
                            <Trash2 size={20} />
                        </div>
                        <h3>Delete this call sheet?</h3>
                        <p>
                            “{confirm.productionName}” will be removed from this
                            browser.
                        </p>
                        <div className="dialog-actions">
                            <button
                                type="button"
                                className="btn btn-quiet"
                                onClick={() => setConfirm(null)}
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                className="btn btn-danger"
                                onClick={() => {
                                    onDelete(confirm.id);
                                    setConfirm(null);
                                }}
                            >
                                Delete sheet
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
