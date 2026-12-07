import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";

export function TodoToolbar() {
    const { filter, setFilter } = useContext(TodoContext);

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
            </select>
        </div>
    );
}