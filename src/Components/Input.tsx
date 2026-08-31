import { useState } from "react";
import "./Input.css";

import type { Task } from "../App";

type InputProps = {
    task : Task[];
    setTask: React.Dispatch<React.SetStateAction<Task[]>>;
}

export function Input({ task, setTask }: InputProps) {
    const [text, setText] = useState("");
    const [priority, setPriority] = useState<Task["priority"]>("high");

    const addBtn = () => {
        const trimed = text.trim();
        if (!trimed) return;

        const newTask = [
            ...task,
            {
                id: crypto.randomUUID(),
                text: trimed,
                priority: priority,
                done: false,
                created: Date.now(),
            },
        ];
        setTask(newTask);
        setText("");
    };

    function saveText(event: React.ChangeEvent<HTMLInputElement>) {
        setText(event.target.value);
    }

    function KeyPressedEvent(event: React.KeyboardEvent<HTMLInputElement>) {
        if (event.key === "Enter") {
            addBtn();
        }
    }
    return (
        <>
            <div className="input-card">
                <div className="input-row">
                    <input
                        className="task-input"
                        id="taskInput"
                        type="text"
                        placeholder="Add a new task..."
                        maxLength={80}
                        autoComplete="off"
                        value={text}
                        onChange={saveText}
                        onKeyDown={KeyPressedEvent}
                    />
                    <button className="add-btn" onClick={addBtn}>
                        + Add
                    </button>
                </div>
                <div className="priority-row">
                    <span className="priority-label">Priority:</span>
                    <button
                        className={`pri-btn high ${priority === "high" ? "selected" : ""}`}
                        onClick={() => setPriority("high")}
                    >
                        🔴 High
                    </button>
                    <button
                        className={`pri-btn med ${priority === "med" ? "selected" : ""}`}
                        onClick={() => setPriority("med")}
                    >
                        🟡 Medium
                    </button>
                    <button
                        className={`pri-btn low ${priority === "low" ? "selected" : ""}`}
                        onClick={() => setPriority("low")}
                    >
                        🟢 Low
                    </button>
                </div>
            </div>
        </>
    );
}
