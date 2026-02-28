export default function TaskCard({ task, onClick }) {
    return (
        <div
            className={`task-card priority-${task.priority}`}
            onClick={() => onClick(task)}
        >
            <div className="task-card-title">{task.title}</div>
            {task.description && (
                <div className="task-card-desc">{task.description}</div>
            )}
            {task.tags && task.tags.length > 0 && (
                <div className="task-card-tags">
                    {task.tags.map(tag => (
                        <span key={tag} className={`task-tag ${tag}`}>{tag}</span>
                    ))}
                </div>
            )}
            <div className="task-card-footer">
                <div className="task-card-assignee">
                    {task.assigneeData && (
                        <>
                            <div className="task-assignee-avatar">{task.assigneeData.avatar}</div>
                            <span className="task-assignee-name">{task.assigneeData.name}</span>
                        </>
                    )}
                </div>
                {task.dueDate && (
                    <span className="task-due-date">
                        📅 {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                )}
            </div>
        </div>
    );
}
