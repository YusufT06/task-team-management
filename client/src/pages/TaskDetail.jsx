import { memo, useEffect, useCallback, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import {
  fetchTaskById,
  fetchUsers,
  updateTask,
  deleteTask,
  clearCurrentTask,
} from '../store/store';
import Badge from '../components/Badge';
import Spinner from '../components/Spinner';
import TaskForm from '../components/TaskForm';

const TaskDetail = memo(({ editMode = false }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentTask, loading } = useSelector((state) => state.tasks);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    dispatch(fetchTaskById(id));
    dispatch(fetchUsers());
    return () => dispatch(clearCurrentTask());
  }, [dispatch, id]);

  const handleUpdate = useCallback(
    async (formData) => {
      setUpdating(true);
      const result = await dispatch(updateTask({ id, taskData: formData }));
      setUpdating(false);
      if (updateTask.fulfilled.match(result)) {
        toast.success('Task updated!');
        navigate(`/tasks/${id}`);
      } else {
        toast.error(result.payload || 'Failed to update task');
      }
    },
    [dispatch, id, navigate]
  );

  const handleDelete = useCallback(async () => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    const result = await dispatch(deleteTask(id));
    if (deleteTask.fulfilled.match(result)) {
      toast.success('Task deleted');
      navigate('/tasks');
    } else {
      toast.error(result.payload || 'Failed to delete task');
    }
  }, [dispatch, id, navigate]);

  if (loading || !currentTask) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  if (editMode) {
    return (
      <div className="max-w-2xl mx-auto space-y-4">
        <Link to={`/tasks/${id}`} className="text-primary-600 hover:underline text-sm">
          ← Back to task
        </Link>
        <div className="card">
          <h1 className="text-xl font-bold mb-4">Edit Task</h1>
          <TaskForm
            initialData={currentTask}
            onSubmit={handleUpdate}
            onCancel={() => navigate(`/tasks/${id}`)}
            loading={updating}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <Link to="/tasks" className="text-primary-600 hover:underline text-sm">
        ← Back to tasks
      </Link>

      <div className="card space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">{currentTask.title}</h1>
            <div className="flex gap-2 mt-2">
              <Badge type="priority" value={currentTask.priority} />
              <Badge type="status" value={currentTask.status} />
            </div>
          </div>
          <div className="flex gap-2">
            <Link to={`/tasks/${id}/edit`} className="btn-primary text-sm">
              Edit
            </Link>
            <button onClick={handleDelete} className="btn-secondary text-sm text-red-600">
              Delete
            </button>
          </div>
        </div>

        {currentTask.description && (
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
              Description
            </h3>
            <p className="text-gray-700 dark:text-gray-300">{currentTask.description}</p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Due Date</h3>
            <p className="mt-1">
              {new Date(currentTask.dueDate).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Assigned To</h3>
            <p className="mt-1">{currentTask.assignedUser?.name || '—'}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Created By</h3>
            <p className="mt-1">{currentTask.createdBy?.name || '—'}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Created</h3>
            <p className="mt-1">
              {new Date(currentTask.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
});

TaskDetail.displayName = 'TaskDetail';
export default TaskDetail;
