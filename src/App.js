import React, { useState, useEffect } from 'react';
import Column from './components/Column';
import AddTaskModal from './components/AddTaskModal';
import './App.css';

const initialColumns = {
  todo: {
    id: 'todo',
    title: 'Сделать',
    taskIds: []
  },
  inProgress: {
    id: 'inProgress', 
    title: 'В процессе',
    taskIds: []
  },
  done: {
    id: 'done',
    title: 'Готово',
    taskIds: []
  }
};

function App() {
  const [tasks, setTasks] = useState({});
  const [columns, setColumns] = useState(initialColumns);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [draggedTask, setDraggedTask] = useState(null);

  // Загрузка данных из localStorage при загрузке
  useEffect(() => {
    const savedTasks = localStorage.getItem('kanbanTasks');
    const savedColumns = localStorage.getItem('kanbanColumns');
    
    if (savedTasks) setTasks(JSON.parse(savedTasks));
    if (savedColumns) setColumns(JSON.parse(savedColumns));
  }, []);

  // Сохранение в localStorage при изменении
  useEffect(() => {
    localStorage.setItem('kanbanTasks', JSON.stringify(tasks));
    localStorage.setItem('kanbanColumns', JSON.stringify(columns));
  }, [tasks, columns]);

  // Начало перетаскивания
  const handleDragStart = (taskId) => {
    setDraggedTask(taskId);
  };

  // Завершение перетаскивания
  const handleDragEnd = () => {
    setDraggedTask(null);
  };

  // Когда задача перетаскивается над колонкой
  const handleDragOver = (e, columnId) => {
    e.preventDefault();
  };

  // Когда задача бросается в колонку
  const handleDrop = (e, columnId) => {
    e.preventDefault();
    if (!draggedTask) return;

    // Удаляем задачу из всех колонок
    const newColumns = { ...columns };
    Object.keys(newColumns).forEach(colId => {
      newColumns[colId].taskIds = newColumns[colId].taskIds.filter(id => id !== draggedTask);
    });

    // Добавляем задачу в новую колонку
    newColumns[columnId].taskIds.push(draggedTask);

    setColumns(newColumns);
    setDraggedTask(null);
  };

  const addTask = (taskData) => {
    const newTask = {
      id: `task-${Date.now()}`,
      ...taskData,
      createdAt: new Date().toISOString()
    };

    setTasks({
      ...tasks,
      [newTask.id]: newTask
    });

    // Добавляем задачу в первую колонку
    const todoColumn = columns.todo;
    setColumns({
      ...columns,
      todo: {
        ...todoColumn,
        taskIds: [...todoColumn.taskIds, newTask.id]
      }
    });
  };

  const deleteTask = (taskId) => {
    // Удаляем задачу из всех колонок
    const newColumns = { ...columns };
    Object.keys(newColumns).forEach(columnId => {
      newColumns[columnId].taskIds = newColumns[columnId].taskIds.filter(id => id !== taskId);
    });

    // Удаляем саму задачу
    const newTasks = { ...tasks };
    delete newTasks[taskId];

    setTasks(newTasks);
    setColumns(newColumns);
  };

  const updateTask = (taskId, updatedData) => {
    setTasks({
      ...tasks,
      [taskId]: {
        ...tasks[taskId],
        ...updatedData
      }
    });
  };

  // Перемещение задачи внутри колонки
  const moveTaskInColumn = (columnId, fromIndex, toIndex) => {
    const column = columns[columnId];
    const newTaskIds = [...column.taskIds];
    const [movedTask] = newTaskIds.splice(fromIndex, 1);
    newTaskIds.splice(toIndex, 0, movedTask);

    setColumns({
      ...columns,
      [columnId]: {
        ...column,
        taskIds: newTaskIds
      }
    });
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Kanban Доска</h1>
        <button 
          className="add-task-btn"
          onClick={() => setIsModalOpen(true)}
        >
          + Добавить задачу
        </button>
      </header>

      <div className="board">
        {Object.values(columns).map(column => (
          <Column
            key={column.id}
            column={column}
            tasks={column.taskIds.map(taskId => tasks[taskId]).filter(Boolean)}
            onDeleteTask={deleteTask}
            onUpdateTask={updateTask}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            moveTaskInColumn={moveTaskInColumn}
          />
        ))}
      </div>

      {isModalOpen && (
        <AddTaskModal
          onClose={() => setIsModalOpen(false)}
          onSave={addTask}
        />
      )}
    </div>
  );
}

export default App;
