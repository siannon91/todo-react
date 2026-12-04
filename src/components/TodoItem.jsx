import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";

export function TodoItem({ todo }) {
    const { toggleTodo, removeTodo } =
useContext(TodoContext);

    return (
        <li>
            <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
            />
            <span className={todo.done ? "done" : ""}>
            {todo.text}</span>
            <button className="remove" onClick={() => removeTodo(todo.id)}>X</button>
        </li>
    );
}