import { useState } from 'react';

const API = 'http://localhost:5000/api';

function getHeaders() {
    const token = localStorage.getItem('focusgrid_token');
    return {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };
}

export function useApi() {
    const [loading, setLoading] = useState(false);

    async function fetchBoards() {
        const res = await fetch(`${API}/boards`, { headers: getHeaders() });
        return res.json();
    }

    async function fetchBoard(id) {
        const res = await fetch(`${API}/boards/${id}`, { headers: getHeaders() });
        return res.json();
    }

    async function fetchStats() {
        const res = await fetch(`${API}/stats`, { headers: getHeaders() });
        return res.json();
    }

    async function fetchUsers() {
        const res = await fetch(`${API}/users`, { headers: getHeaders() });
        return res.json();
    }

    async function login(username) {
        const res = await fetch(`${API}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username }),
        });
        return res.json();
    }

    async function signup(userData) {
        const res = await fetch(`${API}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData),
        });
        return res.json();
    }

    async function loginWithGoogle() {
        const res = await fetch(`${API}/auth/google`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'hello@google.com' }), // mock email payload
        });
        return res.json();
    }

    async function createTask(task) {
        const res = await fetch(`${API}/tasks`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(task),
        });
        return res.json();
    }

    async function updateTask(id, updates) {
        const res = await fetch(`${API}/tasks/${id}`, {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(updates),
        });
        return res.json();
    }

    async function deleteTask(id) {
        const res = await fetch(`${API}/tasks/${id}`, {
            method: 'DELETE',
            headers: getHeaders(),
        });
        return res.json();
    }

    async function reorderColumns(reorderData) {
        const res = await fetch(`${API}/columns/reorder`, {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(reorderData),
        });
        return res.json();
    }

    async function aiChat(message, history = []) {
        const res = await fetch(`${API}/ai/chat`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({ message, history }),
        });
        return res.json();
    }

    async function aiEnhanceTask(taskId) {
        const res = await fetch(`${API}/ai/enhance-task`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({ taskId }),
        });
        return res.json();
    }

    async function aiSuggestTasks() {
        const res = await fetch(`${API}/ai/suggest-tasks`, {
            method: 'POST',
            headers: getHeaders(),
        });
        return res.json();
    }

    return {
        loading,
        setLoading,
        fetchBoards,
        fetchBoard,
        fetchStats,
        fetchUsers,
        login,
        signup,
        loginWithGoogle,
        createTask,
        updateTask,
        deleteTask,
        reorderColumns,
        aiChat,
        aiEnhanceTask,
        aiSuggestTasks,
    };
}
