import React, { useState } from 'react';
import EditTaskModal from './EditTaskModal';

const Task = ({ 
  task, 
  index, 
  onDelete, 
  onUpdate, 
  onDragStart, 
  onDragEnd,
  moveTaskInColumn,
  columnId 
}) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('ru-RU');
  };

  const handleDragStart = (e) => {
    setIsDragging(true);
    onDragStart(task.id);
    e.dataTransfer.setData('text/plain', task.id);
    e.dataTransfer.effectAllowed = 'move';
    
    // Добавляем класс для красивого эффекта перетаскивания
    setTimeout(() => {
      e.target.style.opacity = '0.4';
    }, 0);
  };

  const handleDragEnd = (e) => {
    setIsDragging(false);
    onDragEnd();
    e.target.style.opacity = '1';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const draggedTaskId = e.dataTransfer.getData('text/plain');
    
    // Находим индекс перетаскиваемой задачи
    const draggedIndex = parseInt(e.currentTarget.dataset.index);
    
    if (draggedTaskId !== task.id) {
      // Перемещаем задачу внутри колонки
      moveTaskInColumn(columnId, draggedIndex, index);
    }
  };

  return (
    <>
      <div
        draggable="true"
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        data-index={index}
        className={`task ${isDragging ? 'dragging' : ''}`}
        onClick={() => setIsEditModalOpen(true)}
      >
        <div className="task-header">
          <h3 className="task-title">{task.title}</h3>
          <button
            className="delete-btn"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(task.id);
            }}
          >
            ×
          </button>
        </div>
        
        {task.description && (
          <p className="task-description">{task.description}</p>
        )}
        
        <div className="task-footer">
          {task.deadline && (
            <span className="deadline">
              📅 {formatDate(task.deadline)}
            </span>
          )}
          {task.assignee && (
            <span className="assignee">👤 {task.assignee}</span>
          )}
        </div>
        
        <div className="drag-handle">⋮⋮</div>
      </div>

      {isEditModalOpen && (
        <EditTaskModal
          task={task}
          onClose={() => setIsEditModalOpen(false)}
          onSave={onUpdate}
        />
      )}
    </>
  );
};

export default Task;