
const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=10";

export async function getTasks() {

    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Unable to load tasks.");
    }

    const data = await response.json();

    return data.map(function(task) {

        return {
            id: task.id,
            title: task.title,
            completed: task.completed
        };

    });
}
