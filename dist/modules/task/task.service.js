"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskService = void 0;
const common_1 = require("@nestjs/common");
let TaskService = class TaskService {
    tasks = [];
    getTasks() {
        return this.tasks;
    }
    getTask(id) {
        return this.tasks.find((task) => task.id === Number(id)) ?? null;
    }
    createTask(body) {
        const newTask = {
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
    updateTask(id, body) {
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
    deleteTask(id) {
        this.tasks = this.tasks.filter((task) => task.id !== Number(id));
        return { message: 'success' };
    }
};
exports.TaskService = TaskService;
exports.TaskService = TaskService = __decorate([
    (0, common_1.Injectable)()
], TaskService);
//# sourceMappingURL=task.service.js.map