import { User } from 'src/users/user.entity';
import { Repository } from 'typeorm';
export declare class UserService {
    private usersRepo;
    constructor(usersRepo: Repository<User>);
    createUser(body: any): {
        username: string;
        email: string;
        password: string;
    };
    getUser(username: string): {
        username: string;
        email: string;
        password: string;
    };
    updateUser(body: any): {
        username: string;
        email: string;
        password: string;
    };
    deleteUser(username: string): {
        message: string;
    };
    create(userData: Partial<User>): Promise<User>;
    findAll(): Promise<User[]>;
    findOne(id: number): Promise<User | null>;
    update(id: number, updateData: Partial<User>): Promise<User | null>;
    remove(id: number): Promise<import("typeorm").DeleteResult>;
}
