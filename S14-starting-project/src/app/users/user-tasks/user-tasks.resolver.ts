import { ResolveFn } from "@angular/router";
import { User } from "../user/user.model";
import { inject } from "@angular/core";
import { UsersService } from "../users.service";

export const userResolver: ResolveFn<User | undefined> = (route, state) => {
    
    const usersService = inject(UsersService);
    const userId = route.paramMap.get('userId');

    return usersService.users.find(u => u.id === userId);
    
}