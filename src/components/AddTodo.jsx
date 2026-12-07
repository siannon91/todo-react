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
        <form className="add-form" onSubmit={handleAdd}>
            <div className="add-row">
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Skriv inn en todo"
                />
                <button type="submit" aria-label="Legg til">+</button>
            </div>
            <div className="due-row">
                <input
                    type="date"
                    aria-label="Frist dato"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                />
                <input
                    type="time"
                    aria-label="Frist klokkeslett"
                    value={dueTime}
                    onChange={(e) => setDueTime(e.target.value)}
                    disabled={!dueDate}
                />
            </div>
        </form>
    );
}