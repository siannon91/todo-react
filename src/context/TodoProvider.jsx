import { TodoContext } from "./TodoContext";
import { useLocalStorage } from "../hooks/useLocalStorage";

function formatText(text) {
    const clean = text.trim();
    return clean.charAt(0).toUpperCase() + clean.slice(1);
}

export function TodoProvider({ children }) {
    const [todos, setTodos] = useLocalStorage("todos", []);

    function addTodo(text) {
        const formatted = formatText(text);
            if (formatted === "") return;
        const newTodo = { id: Date.now(), text: formatted, done: false};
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

    return (
        <TodoContext.Provider
            value={{ todos, addTodo, toggleTodo, removeTodo}}
        >
            {children}
        </TodoContext.Provider>
    );
}