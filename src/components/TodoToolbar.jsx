import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";

export function TodoToolbar() {
    const { filter, setFilter, todos, clearCompleted } = useContext(TodoContext);
    const hasCompleted = todos.some((todo) => todo.done);

    return (
        <div className="toolbar">
            <select
                aria-label="Filter"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
            >
                <option value="all">Alle</option>
                <option value="active">Aktive</option>
                <option value="done">Fullførte</option>
                <option value="overdue">Forfalt</option>
            </select>
            {hasCompleted && (
                <button onClick={clearCompleted}>
                    Fjern fullførte
                </button>
            )}
        </div>
    );
}