import { DndContext, DragOverlay, PointerSensor } from '@dnd-kit/core';
import { useSensor, useSensors } from '@dnd-kit/core';
import { type DragEndEvent, type DragStartEvent } from '@dnd-kit/core';
import { type DragOverEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext } from '@dnd-kit/sortable';
import { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';

import { COLUMNS, USERS } from '../../constants/constants';
import ColumnContainer from '../ColumnContainer/ColumnContainer';
import styles from './KanbanBoard.module.css';
import type { Column } from '../../types/board';
import type { Task } from '../../types/task';
import TaskCard from '../TaskCard/TaskCard';
import { loadTasks, saveTasks } from '../../services/storage';

const KanbanBoard: React.FC = () => {
  const [activeColumn, setActiveColumn] = useState<Column | null>(null);
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks());
  const ColumnsId = useMemo(() => COLUMNS.map((column) => column.key), []);
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 3
      }
    })
  );

  const createTask = (columnKey: Column['key']) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: 'title sample',
      description: 'description sample',
      status: columnKey,
      createdAt: Date.now().toString()
    };

    setTasks([...tasks, newTask]);
    saveTasks([...tasks, newTask]);
  };

  const deleteTask = (id: Task['id']) => {
    const newTasks = tasks.filter((task) => task.id !== id);
    setTasks(newTasks);
    saveTasks(newTasks);
  };

  const updateTask = (id: Task['id'], description: string) => {
    const newTasks = tasks.map((task) => {
      if (task.id !== id) return task;
      return { ...task, description };
    });

    setTasks(newTasks);
    saveTasks(newTasks);
  };

  const updateAssignee = (id: Task['id'], assignee?: Task['assignee']) => {
    const newTasks = tasks.map((task) => {
      if (task.id !== id) return task;
      return { ...task, assignee };
    });

    setTasks(newTasks);
    saveTasks(newTasks);
  };

  const onDragStart = (event: DragStartEvent) => {
    if (event.active.data.current?.type === 'Column') {
      setActiveColumn(event.active.data.current.column);
      return;
    }

    if (event.active.data.current?.type === 'Task') {
      setActiveTask(event.active.data.current.task);
      return;
    }
  };

  const onDragEnd = (event: DragEndEvent) => {
    setActiveColumn(null);
    setActiveTask(null);
    const { active, over } = event;
    if (!over) return;
    const activeId = active.id;
    const overId = over.id;
    if (activeId === overId) return;
    // TODO: logic to swipe columns
  };

  const onDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;
    const activeId = active.id;
    const overId = over.id;
    if (activeId === overId) return;

    const isActiveATask = active.data.current?.type === 'Task';
    const isOverATask = over.data.current?.type === 'Task';

    if (!isActiveATask) return;

    /** Swipe tasks in the same column */
    if (isActiveATask && isOverATask) {
      setTasks((tasks) => {
        const activeIndex = tasks.findIndex((t) => t.id === activeId);
        const overIndex = tasks.findIndex((t) => t.id === overId);
        if (activeIndex < overIndex) return tasks;
        tasks[activeIndex].status = tasks[overIndex].status;
        const newArray = arrayMove(tasks, activeIndex, overIndex);
        saveTasks(newArray);
        return newArray;
      });
    }

    const isOverAColumn = over.data.current?.type === 'Column';

    /** Swipe tasks to other column */
    if (isActiveATask && isOverAColumn) {
      setTasks((tasks) => {
        const activeIndex = tasks.findIndex((t) => t.id === activeId);
        if (activeIndex < 0) return tasks;

        const currentStatus = tasks[activeIndex].status;
        const fromColumnIndex = COLUMNS.findIndex(
          (col) => col.key === currentStatus
        );
        const toColumnIndex = COLUMNS.findIndex(
          (col) => col.key === (overId as Column['key'])
        );
        if (toColumnIndex < 0 || fromColumnIndex < 0) return tasks;

        if (toColumnIndex < fromColumnIndex) return tasks;
        tasks[activeIndex].status = overId as Column['key'];
        const newArray = arrayMove(tasks, activeIndex, activeIndex);
        saveTasks(newArray);
        return newArray;
      });
    }
  };

  return (
    <div className={styles.mainContainer}>
      <div>Users</div>
      <div className={styles.usersContainer}>
        {USERS.map((user) => (
          <div key={user.id} className={styles.user}>
            {user.name} <div className={styles.userChip}>{user.role}</div>
          </div>
        ))}
      </div>
      <DndContext
        sensors={sensors}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
        onDragOver={onDragOver}
      >
        <div className={styles.columnContainer}>
          <SortableContext items={ColumnsId}>
            {COLUMNS.map((column) => (
              <ColumnContainer
                key={column.key}
                column={column}
                createTask={createTask}
                tasks={tasks.filter((task) => task.status === column.key)}
                deleteTask={deleteTask}
                updateTask={updateTask}
                updateAssignee={updateAssignee}
              />
            ))}
          </SortableContext>
        </div>
        {createPortal(
          <DragOverlay>
            {activeColumn && (
              <ColumnContainer
                column={activeColumn}
                createTask={createTask}
                tasks={tasks.filter((task) => task.status === activeColumn.key)}
                deleteTask={deleteTask}
                updateTask={updateTask}
                updateAssignee={updateAssignee}
              />
            )}
            {activeTask && (
              <TaskCard
                task={activeTask}
                deleteTask={deleteTask}
                updateTask={updateTask}
                updateAssignee={updateAssignee}
              />
            )}
          </DragOverlay>,
          document.body
        )}
      </DndContext>
    </div>
  );
};

export default KanbanBoard;
