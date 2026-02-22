import { Injectable } from "@angular/core";
import { User } from "../model/user";
import { UserService } from "./user-service";
import { LoginRequest } from "../model/login";
import { RegisterRequest } from "../model/register";
import { Router } from "@angular/router";

@Injectable({
    providedIn:"root",
})
export class AuthService {

    private isAuthenticated=false;

    private currentUser:User|undefined;

    userService:UserService;

    router:Router;

    constructor(userService:UserService,router:Router)
    {
        this.userService=userService;
        this.router=router;
    }

    register(userRegister:RegisterRequest)
    {
        const users:User[]=this.userService.users;

        if(users.some(user=>user.username===userRegister.username || user.email===userRegister.email)) {

            return false;

        } else {

            const newUser:User={
                ...userRegister,
                enrolled:[],
            }

            this.userService.addUser(newUser);

            return true;

        }
    }

    login(userLogin:LoginRequest)
    {
        const users:User[]=this.userService.users;

        this.currentUser=users.find(user=>user.username===userLogin.username && user.password===userLogin.password);

        this.isAuthenticated=!!this.currentUser;
        
        return this.isAuthenticated;
    }

    logout()
    {
        this.currentUser=undefined;

        this.isAuthenticated=false;

        this.router.navigate(["/login"]);
    }

    get authenticated()
    {
        return this.isAuthenticated;
    }

    get user()
    {
        return this.currentUser;
    }
}