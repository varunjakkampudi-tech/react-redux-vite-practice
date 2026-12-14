// JSONPlaceholder's documented todo shape is checked at the network boundary.
export async function fetchData(url, { expectedId, signal, request = fetch }) {
    const response = await request(url, { signal });
    if (!response.ok) {
        throw new Error(`Todo request failed (${response.status})`);
    }

    const todo = await response.json();
    if (!Number.isInteger(todo?.id) || todo.id !== expectedId || !Number.isInteger(todo?.userId) ||
        typeof todo.title !== "string" || typeof todo.completed !== "boolean") {
        throw new Error("Unexpected todo response");
    }
    return todo;
}
