import { memo, useEffect, useState, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { fetchUsers, deleteTask } from '../store/store';
import useTaskFilters from '../hooks/useTaskFilters';
import Badge from '../components/Badge';
import Spinner from '../components/Spinner';
import Pagination from '../components/Pagination';
import TaskForm from '../components/TaskForm';
import { createTask } from '../store/store';
import { PRIORITIES, STATUSES, PRIORITY_LABELS, STATUS_LABELS } from '../utils/constants';

const Tasks = memo(() => {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.tasks);
  const { filters, updateFilter, resetFilters, pagination } = useTaskFilters();
  const [showCreate, setShowCreate] = useState(false);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleSearchChange = useCallback(
    (e) => updateFilter('search', e.target.value),
    [updateFilter]
  );

  const handleDelete = useCallback(
    async (id) => {
      if (!window.confirm('Are you sure you want to delete this task?')) return;
      const result = await dispatch(deleteTask(id));
      if (deleteTask.fulfilled.match(result)) {
        toast.success('Task deleted');
      } else {
        toast.error(result.payload || 'Failed to delete task');
      }
    },
    [dispatch]
  );

  const handleCreate = useCallback(
    async (formData) => {
      setCreating(true);
      const result = await dispatch(createTask(formData));
      setCreating(false);
      if (createTask.fulfilled.match(result)) {
        toast.success('Task created!');
        setShowCreate(false);
      } else {
        toast.error(result.payload || 'Failed to create task');
      }
    },
    [dispatch]
  );

  const formattedTasks = useMemo(
    () =>
      items.map((task) => ({
        ...task,
        formattedDate: new Date(task.dueDate).toLocaleDateString(),
      })),
    [items]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Tasks</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your team tasks</p>
        </div>
        <button onClick={() => setShowCreate(true)} className="btn-primary">
          + New Task
        </button>
      </div>

      {showCreate && (
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">Create New Task</h2>
          <TaskForm
            onSubmit={handleCreate}
            onCancel={() => setShowCreate(false)}
            loading={creating}
          />
        </div>
      )}

      <div className="card">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
          <input
            type="text"
            placeholder="Search by title..."
            value={filters.search}
            onChange={handleSearchChange}
            className="input-field"
          />
          <select
            value={filters.status}
            onChange={(e) => updateFilter('status', e.target.value)}
            className="input-field"
          >
            <option value="">All Statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>{STATUS_LABELS[s]}</option>
            ))}
          </select>
          <select
            value={filters.priority}
            onChange={(e) => updateFilter('priority', e.target.value)}
            className="input-field"
          >
            <option value="">All Priorities</option>
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>{PRIORITY_LABELS[p]}</option>
            ))}
          </select>
          <select
            value={filters.sort}
            onChange={(e) => updateFilter('sort', e.target.value)}
            className="input-field"
          >
            <option value="dueDate">Sort by Due Date</option>
            <option value="createdAt">Sort by Created</option>
            <option value="title">Sort by Title</option>
            <option value="priority">Sort by Priority</option>
          </select>
          <div className="flex gap-2">
            <select
              value={filters.order}
              onChange={(e) => updateFilter('order', e.target.value)}
              className="input-field flex-1"
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
            <button onClick={resetFilters} className="btn-secondary text-sm whitespace-nowrap">
              Reset
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Spinner size="lg" />
          </div>
        ) : formattedTasks.length === 0 ? (
          <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            No tasks found. Create your first task!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-2 font-medium">Title</th>
                  <th className="text-left py-3 px-2 font-medium hidden md:table-cell">Priority</th>
                  <th className="text-left py-3 px-2 font-medium hidden md:table-cell">Status</th>
                  <th className="text-left py-3 px-2 font-medium hidden lg:table-cell">Due Date</th>
                  <th className="text-left py-3 px-2 font-medium hidden lg:table-cell">Assigned</th>
                  <th className="text-right py-3 px-2 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {formattedTasks.map((task) => (
                  <tr
                    key={task._id}
                    className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/30"
                  >
                    <td className="py-3 px-2">
                      <Link
                        to={`/tasks/${task._id}`}
                        className="font-medium text-primary-600 dark:text-primary-400 hover:underline"
                      >
                        {task.title}
                      </Link>
                    </td>
                    <td className="py-3 px-2 hidden md:table-cell">
                      <Badge type="priority" value={task.priority} />
                    </td>
                    <td className="py-3 px-2 hidden md:table-cell">
                      <Badge type="status" value={task.status} />
                    </td>
                    <td className="py-3 px-2 hidden lg:table-cell text-gray-500">
                      {task.formattedDate}
                    </td>
                    <td className="py-3 px-2 hidden lg:table-cell text-gray-500">
                      {task.assignedUser?.name || '—'}
                    </td>
                    <td className="py-3 px-2 text-right">
                      <div className="flex justify-end gap-2">
                        <Link
                          to={`/tasks/${task._id}/edit`}
                          className="text-primary-600 hover:underline text-xs"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(task._id)}
                          className="text-red-500 hover:underline text-xs"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <Pagination
          pagination={pagination}
          onPageChange={(page) => updateFilter('page', page)}
        />
      </div>
    </div>
  );
});

Tasks.displayName = 'Tasks';
export default Tasks;
