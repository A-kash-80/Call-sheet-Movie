import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Clapperboard, FilePlus2, FileText, Menu, MoreHorizontal } from "lucide-react";

export default function MainLayout({ children }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

    return (
        <div className="app-shell">
            <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
                <Link to="/" className="brand">
                    <span className="brand-mark">
                        <Clapperboard size={19} />
                    </span>
                    <span>
                        call<span className="brand-light">sheet</span>
                    </span>
                </Link>
                <div className="side-label">WORKSPACE</div>
                <nav className="side-nav">
                    <NavLink end to="/" onClick={() => setMenuOpen(false)}>
                        <span className="nav-icon">◫</span> Overview
                    </NavLink>
                    <NavLink to="/sheets" onClick={() => setMenuOpen(false)}>
                        <FileText size={17} /> All call sheets
                    </NavLink>
                    <NavLink to="/create" onClick={() => setMenuOpen(false)}>
                        <FilePlus2 size={17} /> Create call sheet
                    </NavLink>
                </nav>
                <div className="sidebar-bottom">
                    <div className="tip-card">
                        <div className="tip-icon">
                            <Clapperboard size={16} />
                        </div>
                        <strong>Ready for the next take?</strong>
                        <p>Keep your crew in sync with a clear, shareable call sheet.</p>
                        <Link to="/create">
                            Start planning <ArrowUpRight size={14} />
                        </Link>
                    </div>
                    <div className="profile">
                        <div className="avatar">A</div>
                        <div>
                            <strong>Akash</strong>
                            <span>Magic Frames</span>
                        </div>
                        <MoreHorizontal size={18} />
                    </div>
                </div>
            </aside>
            {menuOpen && (
                <button
                    type="button"
                    className="mobile-scrim"
                    aria-label="Close navigation"
                    onClick={() => setMenuOpen(false)}
                />
            )}
            <main className="main-area">
                <header className="topbar">
                    <button
                        type="button"
                        className="mobile-menu icon-button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle navigation"
                    >
                        <Menu size={19} />
                    </button>
                    <div className="crumb">
                        Studio <span>/</span> <b>Production workspace</b>
                    </div>
                    <div className="top-actions">
                        <span className="today-pill">
                            <span /> Production day
                        </span>
                        <div className="top-avatar">A</div>
                    </div>
                </header>
                <div className="page-transition" key={location.pathname}>
                    {children}
                </div>
            </main>
        </div>
    );
}
