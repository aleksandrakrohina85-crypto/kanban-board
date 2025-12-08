import React from 'react';
import Task from './Task';

const Column = ({ 
  column, 
  tasks, 
  onDeleteTask, 
  onUpdateTask,
  onDragStart,
  onDragEnd,
  onDragOver,
  onDrop,
  moveTaskInColumn
}) => {
  
  const handleDragOver = (e) => {
    e.preventDefault();
    onDragOver(e, column.id);
  };

  const handleDrop = (e) => {
    onDrop(e, column.id);
  };

  return (
    <div 
      className="column"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <h2 className="column-title">{column.title}</h2>
      <div className="task-list">
        {tasks.map((task, index) => (
          <Task
            key={task.id}
            task={task}
            index={index}
            onDelete={onDeleteTask}
            onUpdate={onUpdateTask}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            moveTaskInColumn={moveTaskInColumn}
            columnId={column.id}
          />
        ))}
        {tasks.length === 0 && (
          <div className="empty-column">
            Перетащите задачи сюда
          </div>
        )}
      </div>
    </div>
  );
};

export default Column;