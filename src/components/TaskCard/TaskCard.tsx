import { useState } from 'react';
import { CSS } from '@dnd-kit/utilities';
import { useSortable } from '@dnd-kit/sortable';

import type { TaskCardProps } from './TaskCard.types';
import styles from './TaskCard.module.css';

const TaskCard: React.FC<TaskCardProps> = (props) => {
  const { task, deleteTask, updateTask } = props;

  const [mouseIsOver, setMouseIsOver] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const sortable = useSortable({
    id: task.id,
    data: {
      type: 'Task',
      task
    },
    disabled: editMode
  });
  const { setNodeRef, attributes, listeners } = sortable;
  const { transform, transition, isDragging } = sortable;

  const style = {
    transition,
    transform: CSS.Transform.toString(transform)
  };

  const toggleEditMode = () => {
    setEditMode((prev) => !prev);
    setMouseIsOver(false);
  };

  if (isDragging) {
    return <div ref={setNodeRef} style={style} className={styles.container} />;
  }

  if (editMode) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        {...attributes}
        {...listeners}
        className={styles.container}
      >
        <textarea
          className={styles.editArea}
          value={task.description}
          autoFocus
          placeholder="Insert a task Description"
          onBlur={toggleEditMode}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && event.shiftKey) {
              toggleEditMode();
            }
          }}
          onChange={(event) => updateTask(task.id, event.target.value)}
        ></textarea>
      </div>
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={styles.container}
      onMouseEnter={() => setMouseIsOver(true)}
      onMouseLeave={() => setMouseIsOver(false)}
      onClick={toggleEditMode}
    >
      <p className={styles.taskDescription}>{task.description}</p>
      <div>{task.assignee?.name}</div>
      {mouseIsOver && (
        <button
          className={styles.deleteButton}
          onClick={() => deleteTask(task.id)}
        >
          delete
        </button>
      )}
    </div>
  );
};

export default TaskCard;
