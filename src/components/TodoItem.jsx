import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";

export function TodoItem({ todo }) {
    const { toggleTodo, removeTodo } =
useContext(TodoContext);
}