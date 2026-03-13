import { Injectable } from '@nestjs/common';

type TaskItem = {
  id: number;
  name: string;
  description: string;
  createdAt: string;
  completedAt: string | null;
  userId: number;
};

type CreateTaskBody = {
  name?: string;
  description?: string;
  userId?: number;
};

type UpdateTaskBody = {
  name?: string;
  description?: string;
  completedAt?: string | null;
};

@Injectable()
export class TaskService {
  private tasks: TaskItem[] = [];

  getTasks() {
    return this.tasks;
  }

  getTask(id: string) {
    return this.tasks.find((task) => task.id === Number(id)) ?? null;
  }

  createTask(body: CreateTaskBody) {
    const newTask: TaskItem = {
      id: this.tasks.length > 0 ? this.tasks[this.tasks.length - 1].id + 1 : 1,
      name: body?.name ?? 'New task',
      description: body?.description ?? '',
      createdAt: new Date().toISOString(),
      completedAt: null,
      userId: body?.userId ?? 1,
    };

    this.tasks.push(newTask);
    return newTask;
  }

  updateTask(id: string, body: UpdateTaskBody) {
    const task = this.tasks.find((item) => item.id === Number(id));
    if (!task) {
      return null;
    }

    if (body?.completedAt !== undefined) {
      task.completedAt = body.completedAt;
    }
    if (body?.name !== undefined) {
      task.name = body.name;
    }
    if (body?.description !== undefined) {
      task.description = body.description;
    }

    return task;
  }

  deleteTask(id: string) {
    this.tasks = this.tasks.filter((task) => task.id !== Number(id));
    return { message: 'success' };
  }
}
