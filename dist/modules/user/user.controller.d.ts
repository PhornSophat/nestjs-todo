import { UserService } from './user.service';
import { createUserDto } from './dto/create-user.dto';
export declare class UsersController {
    private readonly userService;
    constructor(userService: UserService);
    getUser(username: string): {
        username: string;
        email: string;
        password: string;
    };
    createUser(body: createUserDto): {
        username: string;
        email: string;
        password: string;
    };
    updateUser(body: {
        username: string;
        email: string;
        password: string;
    }): {
        username: string;
        email: string;
        password: string;
    };
    deleteUser(username: string): {
        message: string;
    };
}
