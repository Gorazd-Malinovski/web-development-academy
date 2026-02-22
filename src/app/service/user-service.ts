import { Injectable } from "@angular/core";
import { User } from "../model/user";

@Injectable({
    providedIn:"root",
})
export class UserService {

    private storageKey="users";

    private _users:User[]=[];

    constructor()
    {
        this.loadUsers();
    }

    private loadUsers()
    {
        const data=localStorage.getItem(this.storageKey);

        if(data) {

            this._users=JSON.parse(data);

        } else {

            this._users=[
                {
                    username:"admin",
                    password:"adminlocalonly",
                    email:"adminlocal@example.com",
                    enrolled: [
                        { id: 1, completed: false },
                        { id: 2, completed: false },
                        { id: 3, completed: false },
                    ],
                }
            ];

            this.saveUsers();

        }
    }

    private saveUsers()
    {
        localStorage.setItem(this.storageKey,JSON.stringify(this._users));
    }

    get users()
    {
        return [...this._users];
    }

    addUser(user:User)
    {
        this._users.push(user);

        this.saveUsers();
    }
}