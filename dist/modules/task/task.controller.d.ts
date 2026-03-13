import { TaskService } from './task.service';
export declare class TasksController {
    private readonly taskService;
    constructor(taskService: TaskService);
    getTasks(): {
        id: number;
        name: string;
        description: string;
        createdAt: string;
        completedAt: string | null;
        userId: number;
    }[];
    getTask(id: string): {
        id: number;
        name: string;
        description: string;
        createdAt: string;
        completedAt: string | null;
        userId: number;
    } | null;
    createTask(body: any): {
        id: number;
        name: string;
        description: string;
        createdAt: string;
        completedAt: string | null;
        userId: number;
    };
    markTaskAsDone(body: any, id: string): {
        id: number;
        name: string;
        description: string;
        createdAt: string;
        completedAt: string | null;
        userId: number;
    } | null;
    markTaskAsPending(body: any, id: string): {
        id: number;
        name: string;
        description: string;
        createdAt: string;
        completedAt: string | null;
        userId: number;
    } | null;
    deleteTask(id: string): {
        message: string;
    };
}
