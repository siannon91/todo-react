export function formatDue(todo) {
    const date = new Date(`${todo.dueDate}T00:00`);
    const day = date.toLocaleDateString("nb-NO", {
        day: "numeric",
        month: "short",
    });
    return todo.dueTime ? `${day} kl. ${todo.dueTime}` : day;
}