import { useContext, useState } from "react";
import { TodoContext } from "../context/TodoContext";
import { formatDue, getDueTimestamp } from "../utils/dates";
import { useNow } from "../hooks/useNow";

export function TodoItem({ todo }) {
    const { toggleTodo, removeTodo, editTodo } =
useContext(TodoContext);
    const [isEditing, setIsEditing] = useState(false);
    const [draft, setDraft] = useState(todo.text);
    const now = useNow();
    const dueAt = getDueTimestamp(todo);
    const isOverdue = !todo.done && dueAt !== null && dueAt < now;

    function startEdit() {
        setDraft(todo.text);
        setIsEditing(true);
    }

    function saveEdit() {
        editTodo(todo.it, draft);
        setIsEditing(false);
    }

    function cancelEdit() {
        setIsEditing(false);
    }

    if (isEditing) {
        return (
            <li>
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
                <button onClick={saveEdit}>✔</button>
                <button onClick={cancelEdit}>✘</button>
            </li>
        );
    }

    return (
        <li className={todo.dueDate ? "has-due" : ""}>
            <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
            />
            <div className="todo-main">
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