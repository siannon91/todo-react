import { useContext, useState } from "react";
import { TodoContext } from "../context/TodoContext";

export function AddTodo() {
    const { addTodo } = useContext(TodoContext);
    const [text, setText] = useState("");
    const [dueDate, setDueDate] = useState("");
    const [dueTime, setDueTime] = useState("");

    function handleAdd(e) {
        e.preventDefault();
        if (text.trim() === "") return;
        addTodo(text, dueDate, dueTime);
        setText("");
        setDueDate("");
        setDueTime("");
    }

    return (
        <form className="add-row" onSubmit={handleAdd}>
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Skriv inn en todo"
            />
            <button type="submit" aria-label="Legg til">+</button>
        </form>
    );
}