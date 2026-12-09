import { useContext, useState } from "react";
import { TodoContext } from "../context/TodoContext";

export function AddTodo() {
    const { addTodo } = useContext(TodoContext);
    const [text, setText] = useState("");
    const [dueDate, setDueDate] = useState("");
    const [dueTime, setDueTime] = useState("");
    const [error, setError] = useState(false);

    function handleAdd(e) {
        e.preventDefault();
        if (text.trim() === "") {
            setError(true);
            return;
        }
        addTodo(text, dueDate, dueTime);
        setText("");
        setDueDate("");
        setDueTime("");
    }

    return (
        <form
            className="add-form"
            onSubmit={handleAdd}
            onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget))
                    setError(false);
            }} >
            <div className="add-row">
                <input
                    type="text"
                    className={error ? "input-error" : ""}
                    value={text}
                    onChange={(e) => {
                        setText(e.target.value)
                        setError(false);
                    }}
                    placeholder={error ? "Skriv noe først" : "Skriv inn en todo"}
                />
                <button type="submit" aria-label="Legg til">✚</button>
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