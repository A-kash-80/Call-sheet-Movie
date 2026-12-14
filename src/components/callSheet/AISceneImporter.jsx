import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Clapperboard, Sparkles, Users } from "lucide-react";
import { extractScenesFromText } from "../../services/aiService";

const exampleText = `Scene 1:\nDescription: Hero arrives at the railway station.\nShooting Time: 8:00 AM\nCast:\nAkash - Arjun - Call Time: 7:00 AM\nRahul - Police Officer - Call Time: 7:30 AM\n\nScene 2:\nDescription: Hero meets heroine near the railway station.\nShooting Time: 10:00 AM\nCast:\nAkash - Arjun - Call Time: 9:30 AM\nAnju - Meera - Call Time: 9:00 AM`;
const MAX_INPUT_LENGTH = 12000;

function formatTime(value) {
    if (!value) return "Not provided";
    const match = /^(\d{1,2}):(\d{2})$/.exec(value);
    if (!match) return value;
    const hour = Number(match[1]);
    if (hour > 23 || Number(match[2]) > 59) return value;
    const period = hour >= 12 ? "PM" : "AM";
    return `${hour % 12 || 12}:${match[2]} ${period}`;
}

export default function AISceneImporter({ onImport }) {
    const [sourceText, setSourceText] = useState("");
    const [scenes, setScenes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");
    const [processingStatus, setProcessingStatus] = useState("");
    const requestInProgress = useRef(false);
    const inputLimitExceeded = useRef(false);

    const generate = async () => {
        if (requestInProgress.current) return;
        if (!sourceText.trim()) {
            setError("Paste a scene list before generating scenes.");
            return;
        }
        requestInProgress.current = true;
        setError("");
        setNotice("");
        setScenes([]);
        setLoading(true);
        setProcessingStatus("Analyzing your shooting schedule...");
        try {
            await new Promise((resolve) => window.requestAnimationFrame(resolve));
            const extractedScenes = await extractScenesFromText(sourceText, setProcessingStatus);
            setScenes(extractedScenes);
            setNotice(`${extractedScenes.length} ${extractedScenes.length === 1 ? "scene was" : "scenes were"} generated successfully. Review the details below.`);
        } catch (cause) {
            setError(cause?.message || "We couldn’t read that schedule. Please try again.");
        } finally {
            requestInProgress.current = false;
            setLoading(false);
            setProcessingStatus("");
        }
    };

    const addScenes = () => {
        onImport(scenes);
        setNotice(`${scenes.length} ${scenes.length === 1 ? "scene" : "scenes"} added to your call sheet. You can review and edit them below.`);
        setScenes([]);
        setSourceText("");
    };

    return (
        <>
            <button
                type="button"
                className="btn btn-ai-import"
                data-bs-toggle="modal"
                data-bs-target="#aiSceneImporterModal"
            >
                <Sparkles size={15} /> Import Scenes with AI
            </button>

            {createPortal(
            <div className="modal fade ai-import-modal" id="aiSceneImporterModal" tabIndex="-1" aria-labelledby="aiSceneImporterTitle" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">
                    <div className="modal-content">
                        <div className="modal-header">
                            <div className="ai-modal-title">
                                <span className="ai-modal-icon"><Sparkles size={17} /></span>
                                <div>
                                    <h2 className="modal-title" id="aiSceneImporterTitle">AI Scene List Importer</h2>
                                    <p>Paste your shooting schedule below. Gemini AI will identify scenes, shooting times and cast information automatically.</p>
                                </div>
                            </div>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
                        </div>
                        <div className="modal-body">
                            {notice && <div className="ai-import-notice" role="status">{notice}</div>}
                            <label className="ai-source-label" htmlFor="aiSceneSource">Shooting schedule</label>
                            <textarea
                                id="aiSceneSource"
                                className="form-control ai-source-textarea"
                                value={sourceText}
                                maxLength={MAX_INPUT_LENGTH}
                                onBeforeInput={(event) => {
                                    const { inputType, data } = event.nativeEvent;
                                    if (!inputType.startsWith("insert") || typeof data !== "string") return;
                                    const selectionLength = event.currentTarget.selectionEnd - event.currentTarget.selectionStart;
                                    if (sourceText.length - selectionLength + data.length > MAX_INPUT_LENGTH) {
                                        event.preventDefault();
                                        setError(`The schedule is limited to ${MAX_INPUT_LENGTH.toLocaleString()} characters. Remove some text before adding more.`);
                                    }
                                }}
                                onPaste={(event) => {
                                    const pastedText = event.clipboardData.getData("text");
                                    const selectionLength = event.currentTarget.selectionEnd - event.currentTarget.selectionStart;
                                    if (sourceText.length - selectionLength + pastedText.length > MAX_INPUT_LENGTH) {
                                        inputLimitExceeded.current = true;
                                        setError(`The schedule is limited to ${MAX_INPUT_LENGTH.toLocaleString()} characters. Extra pasted text will not be added.`);
                                    }
                                }}
                                onChange={(event) => {
                                    const nextText = event.target.value;
                                    if (nextText.length > MAX_INPUT_LENGTH) {
                                        setSourceText(nextText.slice(0, MAX_INPUT_LENGTH));
                                        setError(`The schedule is limited to ${MAX_INPUT_LENGTH.toLocaleString()} characters. Extra text was not added.`);
                                        return;
                                    }
                                    setSourceText(nextText);
                                    if (inputLimitExceeded.current) {
                                        inputLimitExceeded.current = false;
                                    } else if (error) {
                                        setError("");
                                    }
                                    if (notice) setNotice("");
                                    if (scenes.length) setScenes([]);
                                }}
                                placeholder={exampleText}
                                disabled={loading}
                            />
                            <div className="ai-source-meta">
                                <div className="ai-source-hint">Numbered lists, bullets, and plain paragraphs are supported.</div>
                                <span className="ai-source-counter" aria-live="polite">{sourceText.length.toLocaleString()} / {MAX_INPUT_LENGTH.toLocaleString()}</span>
                            </div>
                            {error && <div className="ai-import-error" role="alert">{error}</div>}

                            {loading && (
                                <div className="ai-processing" role="status" aria-live="polite">
                                    <span className="ai-processing-mark" aria-hidden="true"><Sparkles size={17} /></span>
                                    <span className="ai-processing-copy">
                                        <strong>{processingStatus || "Analyzing your shooting schedule..."}</strong>
                                        <small>Your schedule is being processed by Gemini AI.</small>
                                    </span>
                                    <span className="ai-processing-spinner" aria-hidden="true" />
                                </div>
                            )}

                            {scenes.length > 0 && (
                                <section className="ai-preview" aria-live="polite">
                                    <div className="ai-preview-heading">
                                        <div>
                                            <h3>Extracted scenes</h3>
                                            <span>{scenes.length} {scenes.length === 1 ? "scene" : "scenes"} found</span>
                                        </div>
                                    </div>
                                    <div className="ai-preview-list">
                                        {scenes.map((scene, index) => (
                                            <article className="ai-preview-scene" key={`${index}-${scene.number}`} style={{ "--scene-index": index }}>
                                                <div className="ai-preview-scene-head">
                                                    <strong>Scene {scene.number || index + 1}</strong>
                                                    <span><Clapperboard size={13} /> {formatTime(scene.time)}</span>
                                                </div>
                                                <p>{scene.description || "No description provided"}</p>
                                                {scene.cast.length > 0 && (
                                                    <div className="ai-preview-cast">
                                                        <span className="ai-preview-cast-label"><Users size={13} /> Cast</span>
                                                        {scene.cast.map((member, castIndex) => (
                                                            <div className="ai-preview-cast-row" key={`${castIndex}-${member.name}`}>
                                                                <span><strong>{member.name || "Name not provided"}</strong>{member.character ? ` · ${member.character}` : ""}</span>
                                                                <small>Call {formatTime(member.callTime)}</small>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </article>
                                        ))}
                                    </div>
                                </section>
                            )}
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-quiet" data-bs-dismiss="modal">Close</button>
                            {scenes.length > 0 && (
                                <button type="button" className="btn btn-quiet" onClick={generate} disabled={loading || !sourceText.trim()}>
                                    {loading ? <><span className="spinner-border spinner-border-sm" aria-hidden="true" /> Generating…</> : <><Sparkles size={15} /> Generate again</>}
                                </button>
                            )}
                            {scenes.length > 0 ? (
                                <button type="button" className="btn btn-primary-custom" onClick={addScenes} disabled={loading}>
                                    <Clapperboard size={15} /> Add {scenes.length} {scenes.length === 1 ? "scene" : "scenes"} to sheet
                                </button>
                            ) : (
                                <button type="button" className="btn btn-primary-custom" onClick={generate} disabled={loading || !sourceText.trim()}>
                                    {loading ? <><span className="spinner-border spinner-border-sm" aria-hidden="true" /> Generating…</> : <><Sparkles size={15} /> Generate Scenes with AI</>}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>,
            document.body,
            )}
        </>
    );
}
