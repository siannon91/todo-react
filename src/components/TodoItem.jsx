import { useContext, useState } from "react";
import { TodoContext } from "../context/TodoContext";
import { formatDue, isTodoOverdue } from "../utils/dates";
import { useNow } from "../hooks/useNow";

export function TodoItem({ todo }) {
    const {
        todos, filter,
        toggleTodo, removeTodo, editTodo,
        selectedId, setSelectedId, moveTodo } =
            useContext(TodoContext);
    const [isEditing, setIsEditing] = useState(false);
    const [draft, setDraft] = useState(todo.text);
    const [draftDate, setDraftDate] = useState(todo.dueDate || "");
    const [draftTime, setDraftTime] = useState(todo.dueTime || "");
    const now = useNow();
    const isOverdue = isTodoOverdue(todo, now);
    const isSelected = selectedId === todo.id;
    const undatedTodos = todos.filter((t) => !t.dueDate);
    const position = undatedTodos.findIndex((t) => t.id === todo.id);
    const showArrows = isSelected && !todo.dueDate && filter === "all";

    function startEdit() {
        setDraft(todo.text);
        setDraftDate(todo.dueDate || "");
        setDraftTime(todo.dueTime || "");
        setIsEditing(true);
    }

    function saveEdit() {
        editTodo(todo.id, draft, draftDate, draftTime);
        setIsEditing(false);
    }

    function cancelEdit() {
        setIsEditing(false);
    }

    if (isEditing) {
        return (
            <li>
                <div className="edit-fields">
                    <input
                        type="text"
                        className="edit-input"
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") saveEdit();
                            if (e.key === "Escape") cancelEdit();
                        }}
                        autoFocus
                    />
                    <div className="due-row">
                        <input
                            type="date"
                            aria-label="Frist dato"
                            value={draftDate}
                            onChange={(e) =>
                                setDraftDate(e.target.value)}
                        />
                        <input
                            type="time"
                            aria-label="Frist klokkeslett"
                            value={draftTime}
                            onChange={(e) =>
                                setDraftTime(e.target.value)}
                            disabled={!draftDate}
                        />
                    </div>
                </div>
                <button onClick={saveEdit}>✔</button>
                <button onClick={cancelEdit}>✘</button>
            </li>
        );
    }

    return (
        <li className={`${todo.dueDate ? "has-due" : ""} ${isSelected ? "selected" : ""}`}>
            {showArrows && (
                <div className="arrows">
                    <button
                        onClick={() => moveTodo(todo.id, -1)}
                        disabled={position === 0}
                        aria-label="Flytt opp"
                    >
                        ▲
                    </button>
                    <button
                        onClick={() => moveTodo(todo.id, 1)}
                        disabled={position === undatedTodos.length - 1}
                        aria-label="Flytt ned"
                    >
                        ▼
                    </button>
                </div>
            )}
                       
            <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
            />
            <div className="todo-main" onClick={() => setSelectedId(isSelected ? null : todo.id)}>
                <span className={todo.done ? "done" : ""}>{todo.text}</span>
                {todo.dueDate && (
                    <small className={isOverdue ? "due overdue" : "due"}>⏰{formatDue(todo)}</small>
                )}
            </div>
            <button className="edit" onClick={startEdit} aria-label="Rediger">✏️</button>
            <button className="remove" onClick={() => removeTodo(todo.id)}>✘</button>
        </li>
    );
}