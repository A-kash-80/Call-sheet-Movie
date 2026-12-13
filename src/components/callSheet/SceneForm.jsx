import { Plus, Trash2, Users, X } from "lucide-react";
import { emptyCast } from "../../utils/callSheetDefaults";
import TimePicker from "../common/TimePicker";

export default function SceneForm({ scene, index, update, remove }) {
    const set = (key, value) => update({ ...scene, [key]: value });
    return (
        <div className="scene-editor">
            <div className="scene-heading">
                <div className="scene-number">
                    {String(index + 1).padStart(2, "0")}
                </div>
                <div>
                    <strong>Scene {scene.number || index + 1}</strong>
                    <span>Scene details & cast</span>
                </div>
                <button
                    type="button"
                    className="icon-button danger-icon"
                    onClick={remove}
                    aria-label="Remove scene"
                >
                    <Trash2 size={16} />
                </button>
            </div>
            <div className="form-grid scene-fields">
                <label className="field">
                    <span>Scene number</span>
                    <input
                        value={scene.number}
                        onChange={(e) => set("number", e.target.value)}
                        placeholder="e.g. 12A"
                        required
                    />
                </label>
                <label className="field">
                    <span>Shooting time</span>
                    <TimePicker
                        required
                        label={`Scene ${scene.number || index + 1} shooting time`}
                        value={scene.time}
                        onChange={(value) => set("time", value)}
                    />
                </label>
                <label className="field field-wide">
                    <span>Scene description</span>
                    <input
                        value={scene.description}
                        onChange={(e) => set("description", e.target.value)}
                        placeholder="Briefly describe what happens in this scene"
                        required
                    />
                </label>
            </div>
            <div className="cast-area">
                <div className="cast-head">
                    <div>
                        <Users size={15} />
                        <strong>Cast members</strong>
                        <span>{scene.cast.length}</span>
                    </div>
                    <button
                        type="button"
                        className="small-add"
                        onClick={() =>
                            set("cast", [...scene.cast, emptyCast()])
                        }
                    >
                        <Plus size={14} /> Add cast
                    </button>
                </div>
                {scene.cast.length === 0 ? (
                    <div className="cast-empty">
                        No cast assigned to this scene yet.
                    </div>
                ) : (
                    scene.cast.map((member, castIndex) => (
                        <div className="cast-row" key={member.id}>
                            <span className="cast-index">
                                {String(castIndex + 1).padStart(2, "0")}
                            </span>
                            <input
                                aria-label="Cast name"
                                placeholder="Cast name"
                                value={member.name}
                                onChange={(e) =>
                                    set(
                                        "cast",
                                        scene.cast.map((c) =>
                                            c.id === member.id
                                                ? { ...c, name: e.target.value }
                                                : c,
                                        ),
                                    )
                                }
                            />
                            <input
                                aria-label="Character name"
                                placeholder="Character"
                                value={member.character}
                                onChange={(e) =>
                                    set(
                                        "cast",
                                        scene.cast.map((c) =>
                                            c.id === member.id
                                                ? {
                                                      ...c,
                                                      character: e.target.value,
                                                  }
                                                : c,
                                        ),
                                    )
                                }
                            />
                            <TimePicker
                                required
                                label={`${member.name || `Cast member ${castIndex + 1}`} call time`}
                                value={member.callTime}
                                onChange={(value) =>
                                    set(
                                        "cast",
                                        scene.cast.map((c) =>
                                            c.id === member.id
                                                ? {
                                                      ...c,
                                                      callTime: value,
                                                  }
                                                : c,
                                        ),
                                    )
                                }
                            />
                            <button
                                type="button"
                                className="icon-button danger-icon"
                                onClick={() =>
                                    set(
                                        "cast",
                                        scene.cast.filter(
                                            (c) => c.id !== member.id,
                                        ),
                                    )
                                }
                                aria-label="Remove cast member"
                            >
                                <X size={15} />
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
