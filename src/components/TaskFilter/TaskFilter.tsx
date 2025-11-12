import React, { useState } from 'react';
import { TaskFilterProps, TaskPriority, TaskStatus } from '../../types';

const statusOptions: Array<TaskStatus | 'all'> = ['all', 'pending', 'in-progress', 'completed'];
const priorityOptions: Array<TaskPriority | 'all'> = ['all', 'low', 'medium', 'high'];

export const TaskFilter: React.FC<TaskFilterProps> = ({ onFilterChange }) => {
  const [status, setStatus] = useState<TaskStatus | undefined>(undefined);
  const [priority, setPriority] = useState<TaskPriority | undefined>(undefined);

  const apply = (nextStatus?: TaskStatus, nextPriority?: TaskPriority) => {
    onFilterChange({
      status: nextStatus,
      priority: nextPriority,
    });
  };

  const handleStatus = (v: string) => {
    const next = v === 'all' ? undefined : (v as TaskStatus);
    setStatus(next);
    apply(next, priority);
  };

  const handlePriority = (v: string) => {
    const next = v === 'all' ? undefined : (v as TaskPriority);
    setPriority(next);
    apply(status, next);
  };

  const clear = () => {
    setStatus(undefined);
    setPriority(undefined);
    onFilterChange({});
  };

  return (
    <div className="filter-bar">
      <label>
        Status:{' '}
        <select className="ui-select" onChange={(e) => handleStatus(e.target.value)} value={status ?? 'all'}>
          {statusOptions.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>

      <label>
        Priority:{' '}
        <select className="ui-select" onChange={(e) => handlePriority(e.target.value)} value={priority ?? 'all'}>
          {priorityOptions.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </label>

      <button className="ui-button ghost" type="button" onClick={clear}>
        Clear filters
      </button>
    </div>
  );
};
