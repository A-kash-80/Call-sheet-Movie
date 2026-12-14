import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Check, Clapperboard, FileText, Plus } from "lucide-react";
import PageHeader from "../components/common/PageHeader";
import SceneForm from "../components/callSheet/SceneForm";
import AISceneImporter from "../components/callSheet/AISceneImporter";
import TimePicker from "../components/common/TimePicker";
import { emptySheet, emptyScene } from "../utils/callSheetDefaults";
import NotFoundPage from "./NotFoundPage";

export default function CallSheetFormPage({ sheet, onSave, editing = false }) {
    const { id } = useParams();
    const [data, setData] = useState(sheet || emptySheet());
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);
    const navigate = useNavigate();
    if (editing && !sheet)
        return <NotFoundPage text="This call sheet could not be found." />;
    const set = (key, value) =>
        setData((current) => ({ ...current, [key]: value }));
    const save = (e) => {
        e.preventDefault();
        setError("");
        if (
            !data.productionName.trim() ||
            !data.date ||
            !data.location.trim() ||
            !data.callTime
        ) {
            setError(
                "Complete all production details before saving the call sheet.",
            );
            return;
        }
        if (!data.scenes.length) {
            setError("Add at least one scene to complete your call sheet.");
            return;
        }
        const hasIncompleteScene = data.scenes.some(
            (scene) =>
                !scene.number.trim() ||
                !scene.description.trim() ||
                !scene.time,
        );
        if (hasIncompleteScene) {
            setError(
                "Please complete the scene number, description, and shooting time for every scene.",
            );
            return;
        }
        const hasIncompleteCast = data.scenes.some((scene) =>
            scene.cast.some(
                (castMember) =>
                    !castMember.name.trim() ||
                    !castMember.character.trim() ||
                    !castMember.callTime,
            ),
        );
        if (hasIncompleteCast) {
            setError(
                "Complete the cast name, character, and individual call time for every cast member.",
            );
            return;
        }
        setSaving(true);
        try {
            const saved = onSave(id, data, editing);
            navigate(`/view/${saved.id}`, { state: { saved: true } });
        } catch {
            setError(
                "We couldn’t save this call sheet. Check that browser storage is available and try again.",
            );
            setSaving(false);
        }
    };
    return (
        <div className="page-wrap form-page">
            <PageHeader
                eyebrow={editing ? "UPDATE PRODUCTION" : "NEW PRODUCTION"}
                title={editing ? "Edit call sheet" : "Build your call sheet"}
                subtitle={
                    editing
                        ? "Keep the whole team up to date with the latest plan."
                        : "Add your production details and map out the day on set."
                }
                action={
                    <Link
                        to={editing ? `/view/${id}` : "/"}
                        className="back-link"
                    >
                        <ArrowLeft size={15} /> Back
                    </Link>
                }
            />
            <form onSubmit={save}>
                <section className="form-panel">
                    <div className="panel-heading">
                        <div className="panel-icon">
                            <Clapperboard size={18} />
                        </div>
                        <div>
                            <h2>Production details</h2>
                            <p>The essentials your crew needs to know.</p>
                        </div>
                        <span className="step-label">
                            01 <span>/ 02</span>
                        </span>
                    </div>
                    <div className="form-grid">
                        <label className="field field-wide">
                            <span>
                                Production name <i>*</i>
                            </span>
                            <input
                                required
                                value={data.productionName}
                                onChange={(e) =>
                                    set("productionName", e.target.value)
                                }
                                placeholder="e.g. The Last Light"
                            />
                        </label>
                        <label className="field">
                            <span>
                                Shooting date <i>*</i>
                            </span>
                            <input
                                required
                                type="date"
                                value={data.date}
                                onChange={(e) => set("date", e.target.value)}
                            />
                        </label>
                        <label className="field">
                            <span>
                                General call time <i>*</i>
                            </span>
                            <TimePicker
                                required
                                label="General call time"
                                value={data.callTime}
                                onChange={(value) => set("callTime", value)}
                            />
                        </label>
                        <label className="field field-wide">
                            <span>
                                Shooting location <i>*</i>
                            </span>
                            <input
                                required
                                value={data.location}
                                onChange={(e) =>
                                    set("location", e.target.value)
                                }
                                placeholder="Address or location name"
                            />
                        </label>
                    </div>
                </section>
                <section className="form-panel scenes-panel">
                    <div className="panel-heading">
                        <div className="panel-icon panel-icon-peach">
                            <FileText size={18} />
                        </div>
                        <div>
                            <h2>Scene schedule</h2>
                            <p>
                                Set the rhythm of the day, one scene at a time.
                            </p>
                        </div>
                        <span className="step-label">
                            02 <span>/ 02</span>
                        </span>
                    </div>
                    <div className="scene-import-toolbar">
                        <p>Start with a blank scene or import a schedule you already have.</p>
                        <AISceneImporter
                            onImport={(importedScenes) =>
                                setData((current) => ({
                                    ...current,
                                    scenes: [
                                        ...current.scenes,
                                        ...importedScenes.map((scene) => ({
                                            id: scene.id,
                                            number: scene.number,
                                            description: scene.description,
                                            time: scene.time,
                                            cast: scene.cast.map((member) => ({
                                                id: member.id,
                                                name: member.name,
                                                character: member.character,
                                                callTime: member.callTime,
                                            })),
                                        })),
                                    ],
                                }))
                            }
                        />
                    </div>
                    {data.scenes.length ? (
                        <div className="scene-list">
                            {data.scenes.map((scene, index) => (
                                <SceneForm
                                    key={scene.id}
                                    scene={scene}
                                    index={index}
                                    update={(next) =>
                                        set(
                                            "scenes",
                                            data.scenes.map((s) =>
                                                s.id === next.id ? next : s,
                                            ),
                                        )
                                    }
                                    remove={() =>
                                        set(
                                            "scenes",
                                            data.scenes.filter(
                                                (s) => s.id !== scene.id,
                                            ),
                                        )
                                    }
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="scene-blank">
                            <div className="blank-icon">
                                <FileText size={21} />
                            </div>
                            <strong>Your schedule starts with a scene</strong>
                            <span>
                                Add your first scene, then assign cast and call
                                times.
                            </span>
                        </div>
                    )}
                    <button
                        type="button"
                        className="add-scene"
                        onClick={() =>
                            set("scenes", [...data.scenes, emptyScene()])
                        }
                    >
                        <span>
                            <Plus size={16} />
                        </span>{" "}
                        Add a scene
                    </button>
                </section>
                {error && (
                    <div className="form-error">
                        <span>!</span>
                        {error}
                    </div>
                )}
                <div className="form-footer">
                    <span>
                        <i>*</i> Required fields
                    </span>
                    <div>
                        <Link
                            to={editing ? `/view/${id}` : "/"}
                            className="btn btn-quiet"
                        >
                            Cancel
                        </Link>
                        <button
                            className="btn btn-primary-custom"
                            type="submit"
                            disabled={saving}
                        >
                            {saving ? (
                                "Saving…"
                            ) : (
                                <>
                                    <Check size={16} />{" "}
                                    {editing
                                        ? "Save changes"
                                        : "Save call sheet"}
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}
