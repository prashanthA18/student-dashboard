import { useState, useEffect, useCallback } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import AddTaskForm from '../components/AddTaskForm';

export default function Board({ api, boardId }) {
    const [board, setBoard] = useState(null);
    const [selectedTask, setSelectedTask] = useState(null);
    const [addingInColumn, setAddingInColumn] = useState(null);

    const loadBoard = useCallback(() => {
        api.fetchBoard(boardId).then(setBoard);
    }, [boardId]);

    useEffect(() => {
        loadBoard();
    }, [loadBoard]);

    async function handleDragEnd(result) {
        if (!result.destination) return;

        const { source, destination, draggableId } = result;

        // Optimistic update
        const newBoard = { ...board };
        const newColumns = newBoard.columns.map(c => ({ ...c, tasks: [...c.tasks] }));

        const sourceCol = newColumns.find(c => c.id === source.droppableId);
        const destCol = newColumns.find(c => c.id === destination.droppableId);

        const [movedTask] = sourceCol.tasks.splice(source.index, 1);
        destCol.tasks.splice(destination.index, 0, movedTask);

        setBoard({ ...board, columns: newColumns });

        // API call
        await api.reorderColumns({
            taskId: draggableId,
            sourceColumnId: source.droppableId,
            destColumnId: destination.droppableId,
            sourceIndex: source.index,
            destIndex: destination.index,
        });
    }

    async function handleAddTask(taskData) {
        await api.createTask(taskData);
        setAddingInColumn(null);
        loadBoard();
    }

    async function handleUpdateTask(taskId, updates) {
        await api.updateTask(taskId, updates);
        setSelectedTask(null);
        loadBoard();
    }

    async function handleDeleteTask(taskId) {
        await api.deleteTask(taskId);
        setSelectedTask(null);
        loadBoard();
    }

    if (!board) {
        return (
            <div className="board-page">
                <div className="empty-state">
                    <div className="empty-state-icon">⏳</div>
                    <h3>Loading board...</h3>
                </div>
            </div>
        );
    }

    return (
        <div className="board-page">
            <div className="board-header">
                <div className="board-header-left">
                    <h2>{board.icon} {board.name}</h2>
                    <p>{board.description}</p>
                </div>
                <div className="board-actions">
                    <button className="btn btn-ghost" onClick={loadBoard}>🔄 Refresh</button>
                    <button className="btn btn-primary" onClick={() => setAddingInColumn(board.columns[1]?.id || board.columns[0]?.id)}>
                        ✚ New Task
                    </button>
                </div>
            </div>

            <DragDropContext onDragEnd={handleDragEnd}>
                <div className="kanban-container">
                    {board.columns.map(column => (
                        <div key={column.id} className="kanban-column">
                            <div className="column-header">
                                <div className="column-header-left">
                                    <span className="column-dot" style={{ color: column.color, background: column.color }} />
                                    <span className="column-title">{column.title}</span>
                                    <span className="column-count">{column.tasks.length}</span>
                                </div>
                            </div>

                            <Droppable droppableId={column.id}>
                                {(provided, snapshot) => (
                                    <div
                                        className={`column-tasks ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
                                        ref={provided.innerRef}
                                        {...provided.droppableProps}
                                    >
                                        {column.tasks.map((task, index) => (
                                            <Draggable key={task.id} draggableId={task.id} index={index}>
                                                {(provided, snapshot) => (
                                                    <div
                                                        ref={provided.innerRef}
                                                        {...provided.draggableProps}
                                                        {...provided.dragHandleProps}
                                                        className={snapshot.isDragging ? 'dragging' : ''}
                                                    >
                                                        <TaskCard task={task} onClick={setSelectedTask} />
                                                    </div>
                                                )}
                                            </Draggable>
                                        ))}
                                        {provided.placeholder}
                                    </div>
                                )}
                            </Droppable>

                            {addingInColumn === column.id ? (
                                <AddTaskForm
                                    columnId={column.id}
                                    onAdd={handleAddTask}
                                    onCancel={() => setAddingInColumn(null)}
                                />
                            ) : (
                                <button
                                    className="add-task-btn"
                                    onClick={() => setAddingInColumn(column.id)}
                                >
                                    ✚ Add task
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            </DragDropContext>

            {selectedTask && (
                <TaskModal
                    task={selectedTask}
                    onClose={() => setSelectedTask(null)}
                    onSave={handleUpdateTask}
                    onDelete={handleDeleteTask}
                />
            )}
        </div>
    );
}
