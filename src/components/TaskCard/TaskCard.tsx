import { useState } from 'react';
import { CSS } from '@dnd-kit/utilities';
import { useSortable } from '@dnd-kit/sortable';

import type { TaskCardProps } from './TaskCard.types';
import { USERS } from '../../constants/constants';
import styles from './TaskCard.module.css';

const TaskCard: React.FC<TaskCardProps> = (props) => {
  const { task, deleteTask, updateTask, updateAssignee } = props;

  const [mouseIsOver, setMouseIsOver] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [showAssigneeSelect, setShowAssigneeSelect] = useState(false);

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

      <div
        className={styles.assigneeWrapper}
        onClick={(e) => {
          e.stopPropagation();
          setShowAssigneeSelect((v) => !v);
        }}
      >
        <div className={styles.assigneeLabel}>
          {task.assignee ? task.assignee.name : 'Unassigned'}
        </div>

        {showAssigneeSelect && (
          <select
            autoFocus
            className={styles.assigneeSelect}
            value={task.assignee?.id ?? ''}
            onBlur={() => setShowAssigneeSelect(false)}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => {
              const selectedId = e.target.value;
              const selectedUser = USERS.find((u) => u.id === selectedId);
              if (!selectedId) {
                updateAssignee(task.id, undefined);
                setShowAssigneeSelect(false);
                return;
              }
              if (selectedUser) {
                updateAssignee(task.id, selectedUser);
              }
              setShowAssigneeSelect(false);
            }}
          >
            <option value="">Unassigned</option>
            {(() => {
              const roleFilter =
                task.status === 'backlog' || task.status === 'inProgress'
                  ? 'developer'
                  : task.status === 'qa'
                  ? 'QA'
                  : undefined;

              return USERS.filter((u) =>
                roleFilter ? u.role === roleFilter : true
              ).map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name} ({user.role})
                </option>
              ));
            })()}
          </select>
        )}
      </div>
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
