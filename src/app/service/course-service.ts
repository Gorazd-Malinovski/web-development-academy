import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Course } from "../model/course";
import { map } from "rxjs";
import { AuthService } from "./auth-service";
import { Router } from "@angular/router";

@Injectable({
    providedIn:"root",
})
export class CourseService {
    
    http:HttpClient;
    authService:AuthService;

    router:Router;

    constructor(http:HttpClient,authService:AuthService,router:Router)
    {
        this.http=http;
        this.authService=authService;
        this.router=router;
    }

    get courses()
    {
        return this.http.get<Course[]>("/courses.json");
    }

    getCourseById(id:number)
    {
        return this.courses.pipe(map((courses:Course[])=>
        {
            return courses.find(course=>course.id===id);
        }));
    }

    registerCourse(id:number)
    {
        if(!this.authService.user) {

            this.router.navigate(["/login"]);

            return;
        };

        if(this.authService.user.enrolled.some(enrolled=>enrolled.id===id)) {
            
            return false;

        } else {

            this.authService.user.enrolled.push({id:id,completed:false});

            return true;
        }
    }

    removeCourse(id:number)
    {
        if(!this.authService.user) return;

        this.authService.user.enrolled=this.authService.user.enrolled.filter(enrolled=>enrolled.id!==id);
    }

    completeCourse(id:number)
    {
        if(!this.authService.user) return;

        const enrolled=this.authService.user.enrolled.find(enrolled=>enrolled.id===id);

        if(enrolled) enrolled.completed=true;
    }

    isCourseCompleted(id:number)
    {
        if(!this.authService.user) return false;

        return !!this.authService.user.enrolled.find(enrolled=>enrolled.id===id)?.completed;
    }
}