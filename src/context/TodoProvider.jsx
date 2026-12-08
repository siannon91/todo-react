import { useState } from "react";
import { TodoContext } from "./TodoContext";
import { useLocalStorage } from "../hooks/useLocalStorage";

function formatText(text) {
    const clean = text.trim();
    return clean.charAt(0).toUpperCase() + clean.slice(1);
}

export function TodoProvider({ children }) {
    const [todos, setTodos] = useLocalStorage("todos", []);
    const [filter, setFilter] = useState("all");
    const [selectedId, setSelectedId] = useState(null);

    function addTodo(text, dueDate = "", dueTime = "") {
        const formatted = formatText(text);
            if (formatted === "") return;
        const newTodo = {
            id: Date.now(),
            text: formatted,
            done: false,
            dueDate: dueDate,
            dueTime: dueDate ? dueTime : "",
        };
        setTodos([...todos, newTodo]);
    }

    function toggleTodo(id) {
        setTodos(
            todos.map((todo) =>
                todo.id === id ? { ...todo, done: !todo.done } : todo)
        );
    }

    function removeTodo(id) {
        setTodos(todos.filter((todo) => todo.id !== id));
    }

    function editTodo(id, newText, dueDate, dueTime) {
        const formatted = formatText(newText);
        if (formatted === "") return;
        setTodos(
            todos.map((todo) =>
                todo.id === id
                    ? {...todo, text: formatted, dueDate, dueTime: dueDate ? dueTime : "" }
                    : todo
                )
        );
    }

    function clearCompleted() {
        setTodos(todos.filter((todo) => !todo.done));
    }

    function moveTodo(id, direction) {
        const index = todos.findIndex((todo) => todo.id === id);
        if (index === -1) return;
        let target = index + direction;
        while (todos[target] && todos[target].dueDate) {
            target += direction;
        }
        if (!todos[target]) return;
        const newTodos = [...todos];
        [newTodos[index], newTodos[target]] = [newTodos[target], newTodos[index]];
        setTodos(newTodos);
    }

    return (
        <TodoContext.Provider
            value={{ todos, addTodo, toggleTodo,
                removeTodo, editTodo, filter, setFilter,
                clearCompleted, selectedId, setSelectedId, moveTodo }}
        >
            {children}
        </TodoContext.Provider>
    );
}