import React, { useMemo, useState } from 'react';
import { TaskListProps, Task, TaskPriority } from '../../types';
import { TaskItem } from '../TaskItem/TaskItem';
import { TaskFilter } from '../TaskFilter/TaskFilter';

type SortKey = 'dueDate' | 'priority';
type SortDir = 'asc' | 'desc';

const priorityRank: Record<TaskPriority, number> = { low: 1, medium: 2, high: 3 };

export const TaskList: React.FC<TaskListProps> = ({ tasks, onStatusChange, onDelete }) => {
  const [filters, setFilters] = useState<{ status?: Task['status']; priority?: TaskPriority }>({});
  const [sortKey, setSortKey] = useState<SortKey>('dueDate');
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  const [query, setQuery] = useState('');

  const filteredSorted = useMemo(() => {
    let next = tasks;

    if (filters.status) next = next.filter((t) => t.status === filters.status);
    if (filters.priority) next = next.filter((t) => t.priority === filters.priority);

    const q = query.trim().toLowerCase();
    if (q) {
      next = next.filter(
        (t) => t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)
      );
    }

    next = [...next].sort((a, b) => {
      let comp = 0;
      if (sortKey === 'dueDate') {
        comp = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      } else {
        comp = priorityRank[a.priority] - priorityRank[b.priority];
      }
      return sortDir === 'asc' ? comp : -comp;
    });

    return next;
  }, [tasks, filters, sortKey, sortDir, query]);

  return (
    <section style={{ display: 'grid', gap: 12 }}>
      <div className="toolbar">
        <TaskFilter onFilterChange={setFilters} />

        <div className="sorter">
          <label>
            Sort by:{' '}
            <select
              className="ui-select"
              value={sortKey}
              onChange={(e) => setSortKey(e.target.value as SortKey)}
            >
              <option value="dueDate">Due date</option>
              <option value="priority">Priority</option>
            </select>
          </label>

          <button
            type="button"
            className="ui-button"
            aria-label="Toggle sort direction"
            onClick={() => setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))}
            title={`Direction: ${sortDir}`}
          >
            {sortDir === 'asc' ? '↑' : '↓'}
          </button>

          <input
            className="ui-input"
            placeholder="Search title/description…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {filteredSorted.length === 0 ? (
        <div className="empty">
          <p>No tasks match your current filters.</p>
        </div>
      ) : (
        <ul className="task-list">
          {filteredSorted.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onStatusChange={onStatusChange}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </section>
  );
};
