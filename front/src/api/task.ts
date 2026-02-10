import type { Task } from "../types/task";

const API_URL = "http://localhost:3000";

export const getTasks = async () : Promise<Task[]> => {
    const res = await fetch(`${API_URL}/task`);
    if (!res.ok) throw new Error("Erreur lors de la récupération des tâches");
    return res.json()
};

export const getTasksByDate = async (date: string): Promise<Task[]> => {
    const res = await fetch(`${API_URL}/task/date/${date}`);
    if (!res.ok) throw new Error("Erreur lors de la récupération des tâches par date");
    return res.json();
};

export const getTaskById = async (id: number): Promise<Task> => {
    const res = await fetch(`${API_URL}/task/${id}`);
    if (!res.ok) {
        if (res.status === 404) throw new Error("Tâche non trouvée");
        throw new Error("Erreur lors de la récupération de la tâche");
    }
    return res.json();
};

export const createTask = async (taskData: { title: string; description: string; createdAt: string }): Promise<Task> => {
    const res = await fetch(`${API_URL}/task`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(taskData),
    });

    if (!res.ok) throw new Error("Erreur lors de la création de la tâche");
    return res.json();
};

export const updateTask = async (id: number, taskData: { title: string; description: string; completed: boolean }): Promise<Task> => {
    const res = await fetch(`${API_URL}/task/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(taskData),
    });

    if (!res.ok) throw new Error("Erreur lors de la mise à jour complète de la tâche");
    return res.json();
};

export const patchTask = async (id: number, taskData: Partial<Omit<Task, "id" | "createdAt">>): Promise<Task> => {
    const res = await fetch(`${API_URL}/task/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(taskData),
    });

    if (!res.ok) throw new Error("Erreur lors de la modification partielle de la tâche");
    return res.json();
};

export const deleteTask = async (id: number): Promise<void> => {
    const res = await fetch(`${API_URL}/task/${id}`, {
        method: "DELETE",
    });
    
    if (!res.ok) throw new Error("Erreur lors de la suppression de la tâche");
    return; 
};