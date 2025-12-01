import { useMemo } from 'react';
import { SortableContext, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import type { ColumnContainerProps } from './ColumnContainer.types';
import styles from './ColumnContainer.module.css';
import TaskCard from '../TaskCard/TaskCard';

const ColumnContainer: React.FC<ColumnContainerProps> = (props) => {
  const { column, createTask, tasks, deleteTask, updateTask, updateAssignee } = props;

  const tasksIds = useMemo(() => {
    return tasks.map((task) => task.id);
  }, [tasks]);

  const sortable = useSortable({
    id: column.key,
    data: {
      type: 'Column',
      column
    }
  });
  const { setNodeRef, attributes, listeners } = sortable;
  const { transform, transition, isDragging } = sortable;

  const style = {
    transition,
    transform: CSS.Transform.toString(transform)
  };

  if (isDragging) {
    return <div ref={setNodeRef} style={style} className={styles.container} />;
  }

  return (
    <div ref={setNodeRef} style={style} className={styles.container}>
      <div {...attributes} {...listeners} className={styles.title}>
        {column.title} <div className={styles.taskAmount}>{tasks.length}</div>
      </div>
      <div className={styles.taskContainer}>
        <SortableContext items={tasksIds}>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              deleteTask={deleteTask}
              updateTask={updateTask}
              updateAssignee={updateAssignee}
            />
          ))}
        </SortableContext>
      </div>
      {column.key === 'backlog' && (
        <button
          className={styles.addButton}
          onClick={() => createTask(column.key)}
        >
          Add task
        </button>
      )}
    </div>
  );
};

export default ColumnContainer;
