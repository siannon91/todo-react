import { useContext, useState } from "react";
import { TodoContext } from "../context/TodoContext";

export function TodoItem({ todo }) {
    const { toggleTodo, removeTodo, editTodo } =
useContext(TodoContext);
    const [isEditing, setIsEditing] = useState(false);
    const [draft, setDraft] = useState(todo.text);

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
        <li>
            <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
            />
            <span className={todo.done ? "done" : ""}>{todo.text}</span>
            <button className="edit" onClick={startEdit} aria-label="Rediger">🖉</button>
            <button className="remove" onClick={() => removeTodo(todo.id)}>✘</button>
        </li>
    );
}