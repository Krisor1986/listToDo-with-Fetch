const API_URL = "https://playground.4geeks.com/todo";
const USERNAME = "krisor1986-todo";

// Load the user's tasks.
export const getTasks = async () => {
    const response = await fetch(`${API_URL}/users/${USERNAME}`);

    if (!response.ok) {
        throw new Error(`Could not load tasks (${response.status}).`);
    }

    const data = await response.json();
    console.log("API response:", data);
    return data.todos;
};

// Save a new task.
export const createTask = async (label) => {
    const response = await fetch(`${API_URL}/todos/${USERNAME}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            label: label,
            is_done: false
        })
    });

    if (!response.ok) {
        throw new Error(`Could not save task (${response.status}).`);
    }
};

// Delete a task using its server ID.
export const deleteTask = async (taskId) => {
    const response = await fetch(`${API_URL}/todos/${taskId}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error(`Could not delete task (${response.status}).`);
    }
};