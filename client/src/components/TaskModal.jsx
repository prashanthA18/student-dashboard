import { useState, useEffect } from 'react';

export default function TaskModal({ task, onClose, onSave, onDelete }) {
    const [form, setForm] = useState({
        title: '',
        description: '',
        priority: 'medium',
        dueDate: '',
    });

    useEffect(() => {
        if (task) {
            setForm({
                title: task.title || '',
                description: task.description || '',
                priority: task.priority || 'medium',
                dueDate: task.dueDate || '',
            });
        }
    }, [task]);

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function handleSave() {
        onSave(task.id, form);
    }

    function handleDelete() {
        if (confirm('Are you sure you want to delete this task?')) {
            onDelete(task.id);
        }
    }

    if (!task) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h3>Edit Task</h3>
                    <button className="modal-close" onClick={onClose}>✕</button>
                </div>
                <div className="modal-body">
                    <div className="modal-field">
                        <label>Title</label>
                        <input
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="Task title..."
                        />
                    </div>
                    <div className="modal-field">
                        <label>Description</label>
                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            placeholder="Add a description..."
                            rows={3}
                        />
                    </div>
                    <div className="modal-field-row">
                        <div className="modal-field">
                            <label>Priority</label>
                            <select name="priority" value={form.priority} onChange={handleChange}>
                                <option value="high">🔴 High</option>
                                <option value="medium">🟡 Medium</option>
                                <option value="low">🟢 Low</option>
                            </select>
                        </div>
                        <div className="modal-field">
                            <label>Due Date</label>
                            <input
                                type="date"
                                name="dueDate"
                                value={form.dueDate}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    {task.assigneeData && (
                        <div className="modal-field">
                            <label>Assignee</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 14px', borderRadius: '8px', background: 'var(--bg-glass)', border: '1px solid var(--border-glass)' }}>
                                <span style={{ fontSize: '20px' }}>{task.assigneeData.avatar}</span>
                                <div>
                                    <div style={{ fontSize: '14px', fontWeight: 600 }}>{task.assigneeData.name}</div>
                                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{task.assigneeData.role}</div>
                                </div>
                            </div>
                        </div>
                    )}

                    {task.tags && task.tags.length > 0 && (
                        <div className="modal-field">
                            <label>Tags</label>
                            <div className="task-card-tags" style={{ padding: '10px 0' }}>
                                {task.tags.map(tag => (
                                    <span key={tag} className={`task-tag ${tag}`}>{tag}</span>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="modal-actions">
                        <button className="btn btn-danger" onClick={handleDelete}>🗑️ Delete</button>
                        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
                        <button className="btn btn-primary" onClick={handleSave}>💾 Save Changes</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
