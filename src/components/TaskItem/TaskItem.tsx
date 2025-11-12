import React from 'react';
import { TaskItemProps, TaskStatus } from '../../types';

const statusOptions: TaskStatus[] = ['pending', 'in-progress', 'completed'];

function isOverdue(iso: string, status: TaskStatus) {
  const d = new Date(iso);
  const today = new Date();
  d.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);
  return status !== 'completed' && d < today;
}

export const TaskItem: React.FC<TaskItemProps> = ({ task, onStatusChange, onDelete }) => {
  const overdue = isOverdue(task.dueDate, task.status);

  const borderColor =
    task.status === 'completed'
      ? '#16a34a' 
      : task.status === 'in-progress'
      ? '#2563eb' 
      : '#a3a3a3';

  const priorityColor =
    task.priority === 'high'
      ? '#dc2626' 
      : task.priority === 'medium'
      ? '#f59e0b' 
      : '#16a34a'

  return (
    <div>
    <li className="task-item">
      <div>
        <h3>{task.title}{' '} {overdue && (
            <span title="Overdue">
              Overdue
            </span>
          )}
        </h3>
        <span>
          {task.priority}
        </span>
      </div>

      <p style={{ margin: 0, color: '#374151', lineHeight: 1.35 }}>{task.description}</p>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ fontSize: 12, color: '#525252' }}>
          Due: <strong>{formatDate(task.dueDate)}</strong>
        </div>

        <label style={{ marginLeft: 'auto', fontSize: 12, color: '#525252' }}>
          Status:{' '}
          <select
            value={task.status}
            onChange={(e) => onStatusChange(task.id, e.target.value as TaskStatus)}
          >
            {statusOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>

        <button
          onClick={() => onDelete(task.id)}
          type="button"
        >
          Delete
        </button>
      </div>
    </li></div>
  );
};
