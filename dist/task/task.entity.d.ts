import { User } from '../users/user.entity';
export declare class Task {
    id: number;
    name: string;
    description: string;
    createdAt: Date;
    password: string;
    user: User;
}
