import { useState } from 'react';

export default function AddTaskForm({ columnId, onAdd, onCancel }) {
    const [form, setForm] = useState({
        title: '',
        description: '',
        priority: 'medium',
    });

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (!form.title.trim()) return;
        onAdd({
            columnId,
            title: form.title,
            description: form.description,
            priority: form.priority,
            tags: [],
            assignee: 'u1',
        });
        setForm({ title: '', description: '', priority: 'medium' });
    }

    return (
        <form className="add-task-form" onSubmit={handleSubmit}>
            <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Task title..."
                autoFocus
            />
            <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Description (optional)"
                rows={2}
            />
            <div className="add-task-form-row">
                <select name="priority" value={form.priority} onChange={handleChange}>
                    <option value="high">🔴 High</option>
                    <option value="medium">🟡 Medium</option>
                    <option value="low">🟢 Low</option>
                </select>
            </div>
            <div className="add-task-actions">
                <button type="submit" className="btn btn-primary">✚ Add Task</button>
                <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>
            </div>
        </form>
    );
}
