export function getDueTimestamp(todo) {
    if (!todo.dueDate) return null;
    const time = todo.dueTime || "23:59";
    return new Date(`${todo.dueDate}T${time}`).getTime();
}

export function isTodoOverdue(todo, now) {
    const dueAt = getDueTimestamp(todo);
    return !todo.done && dueAt !== null && dueAt < now;
}

export function formatDue(todo) {
    const date = new Date(`${todo.dueDate}T00:00`);
    const day = date.toLocaleDateString("nb-NO", {
        day: "numeric",
        month: "short",
    });
    return todo.dueTime ? `${day} kl. ${todo.dueTime}` : day;
}