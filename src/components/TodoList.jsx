import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";
import { TodoItem } from "./TodoItem";
import { getDueTimestamp } from "../utils/dates";

export function TodoList() {
    const { todos, filter } = useContext(TodoContext);

    const visibleTodos = todos.filter((todo) => {
        if (filter === "active") return !todo.done;
        if (filter === "done") return todo.done;
        return true;
    });

    const sortedTodos = [...visibleTodos].sort((a, b) => {
        const dueA = getDueTimestamp(a);
        const dueB = getDueTimestamp(b);
        if (dueA === null && dueB === null) return 0;
        if (dueA === null) return 1;
        if (dueB === null) return -1;
        return dueA - dueB;
    });

    return (
        <ul>
            {sortedTodos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} />
            ))}
        </ul>
    );
}