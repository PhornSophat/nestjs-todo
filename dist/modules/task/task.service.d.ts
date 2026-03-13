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
export declare class TaskService {
    private tasks;
    getTasks(): TaskItem[];
    getTask(id: string): TaskItem | null;
    createTask(body: CreateTaskBody): TaskItem;
    updateTask(id: string, body: UpdateTaskBody): TaskItem | null;
    deleteTask(id: string): {
        message: string;
    };
}
export {};
