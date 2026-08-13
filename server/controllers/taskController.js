import { taskStore, userStore, serializeTask } from '../store.js';

export const getTasks = async (req, res, next) => {
  try {
    const {
      search,
      status,
      priority,
      sort = 'dueDate',
      order = 'asc',
      page = 1,
      limit = 10,
    } = req.query;

    let filtered = taskStore.all().filter((task) => {
      const matchesSearch = !search || task.title.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = !status || task.status === status;
      const matchesPriority = !priority || task.priority === priority;
      return matchesSearch && matchesStatus && matchesPriority;
    });

    const sortField = ['dueDate', 'createdAt', 'title', 'priority'].includes(sort)
      ? sort
      : 'dueDate';
    const direction = order === 'desc' ? -1 : 1;

    filtered.sort((a, b) => {
      const aValue = a[sortField] instanceof Date
        ? a[sortField].getTime()
        : String(a[sortField] ?? '').toLowerCase();
      const bValue = b[sortField] instanceof Date
        ? b[sortField].getTime()
        : String(b[sortField] ?? '').toLowerCase();

      if (aValue < bValue) return -direction;
      if (aValue > bValue) return direction;
      return 0;
    });

    const pageNum = Math.max(1, Number.parseInt(page, 10) || 1);
    const limitNum = Math.min(50, Math.max(1, Number.parseInt(limit, 10) || 10));
    const start = (pageNum - 1) * limitNum;
    const pageTasks = filtered.slice(start, start + limitNum).map(serializeTask);

    res.json({
      success: true,
      data: pageTasks,
      pagination: {
        total: filtered.length,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(filtered.length / limitNum),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getTaskStats = async (req, res, next) => {
  try {
    const counts = {
      total: taskStore.all().length,
      pending: 0,
      in_progress: 0,
      completed: 0,
    };

    taskStore.all().forEach((task) => {
      if (counts[task.status] !== undefined) counts[task.status] += 1;
    });

    res.json({ success: true, data: counts });
  } catch (error) {
    next(error);
  }
};

export const getTaskById = async (req, res, next) => {
  try {
    const task = taskStore.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    res.json({ success: true, data: serializeTask(task) });
  } catch (error) {
    next(error);
  }
};

export const createTask = async (req, res, next) => {
  try {
    if (!userStore.findById(req.body.assignedUser)) {
      return res.status(400).json({ success: false, message: 'Assigned user not found' });
    }

    const task = taskStore.create({
      ...req.body,
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: 'Task created',
      data: serializeTask(task),
    });
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    if (req.body.assignedUser && !userStore.findById(req.body.assignedUser)) {
      return res.status(400).json({ success: false, message: 'Assigned user not found' });
    }

    const task = taskStore.update(req.params.id, req.body);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    res.json({
      success: true,
      message: 'Task updated',
      data: serializeTask(task),
    });
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    const task = taskStore.delete(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    res.json({ success: true, message: 'Task deleted' });
  } catch (error) {
    next(error);
  }
};
