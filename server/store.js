import bcrypt from 'bcryptjs';
import { randomUUID } from 'node:crypto';

const users = [];
const tasks = [];

export const userStore = {
  async create({ name, email, password }) {
    const normalizedEmail = email.trim().toLowerCase();
    if (users.some((user) => user.email === normalizedEmail)) return null;

    const user = {
      _id: randomUUID(),
      id: null,
      name: name.trim(),
      email: normalizedEmail,
      password: await bcrypt.hash(password, 12),
      createdAt: new Date(),
    };
    user.id = user._id;
    users.push(user);
    return user;
  },

  findByEmail(email) {
    return users.find((user) => user.email === email.trim().toLowerCase()) || null;
  },

  findById(id) {
    return users.find((user) => user._id === id || user.id === id) || null;
  },

  all() {
    return users;
  },
};

export const taskStore = {
  create(data) {
    const task = {
      _id: randomUUID(),
      title: data.title.trim(),
      description: data.description || '',
      priority: data.priority || 'medium',
      dueDate: new Date(data.dueDate),
      status: data.status || 'pending',
      assignedUser: data.assignedUser,
      createdBy: data.createdBy,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    tasks.push(task);
    return task;
  },

  all() {
    return tasks;
  },

  findById(id) {
    return tasks.find((task) => task._id === id) || null;
  },

  update(id, data) {
    const task = this.findById(id);
    if (!task) return null;

    Object.assign(task, data, { updatedAt: new Date() });
    if (data.dueDate) task.dueDate = new Date(data.dueDate);
    return task;
  },

  delete(id) {
    const index = tasks.findIndex((task) => task._id === id);
    if (index === -1) return null;
    return tasks.splice(index, 1)[0];
  },
};

export function publicUser(user) {
  if (!user) return null;
  return {
    _id: user._id,
    id: user._id,
    name: user.name,
    email: user.email,
  };
}

export function serializeTask(task) {
  if (!task) return null;

  const assigned = userStore.findById(task.assignedUser);
  const creator = userStore.findById(task.createdBy);

  return {
    ...task,
    assignedUser: assigned ? publicUser(assigned) : null,
    createdBy: creator ? publicUser(creator) : null,
    dueDate: task.dueDate instanceof Date ? task.dueDate.toISOString() : task.dueDate,
    createdAt: task.createdAt instanceof Date ? task.createdAt.toISOString() : task.createdAt,
    updatedAt: task.updatedAt instanceof Date ? task.updatedAt.toISOString() : task.updatedAt,
  };
}
