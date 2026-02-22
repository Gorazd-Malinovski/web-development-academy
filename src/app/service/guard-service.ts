import { Injectable } from "@angular/core";
import { AuthService } from "./auth-service";
import {CanActivate,Router } from "@angular/router";

@Injectable({
    providedIn:"root",
})
export class GuardService implements CanActivate {

    authService:AuthService;
    
    router:Router;

    constructor(authService:AuthService,router:Router)
    {
        this.authService=authService;
        this.router=router;
    }

    canActivate()
    {
        if(this.authService.authenticated) {
            
            return true;

        } else {

            this.router.navigate(["/login"]);
            
            return false;

        }
    }
}