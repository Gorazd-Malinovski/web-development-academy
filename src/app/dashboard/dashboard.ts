import { Component, OnInit } from '@angular/core';
import { AuthService } from '../service/auth-service';
import { User } from '../model/user';
import { CommonModule } from '@angular/common';
import { Course } from '../model/course';
import { CourseService } from '../service/course-service';
import { CompletedDirective } from "../directive/completed-directive";

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule,CompletedDirective],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

  loggedUser:User|undefined;

  courses:Course[]=[];

  private authService:AuthService;
  private courseService:CourseService;

  constructor(authService:AuthService,courseService:CourseService)
  {
    this.authService=authService;
    this.courseService=courseService;
  }

  ngOnInit()
  {
    this.loggedUser=this.authService.user;

    this.courseService.courses.subscribe((courses:Course[])=>
    {
      this.courses=courses.filter(course=>this.loggedUser?.enrolled.some(enrolled=>enrolled.id===course.id));
    });
  }

  onClick()
  {
    this.authService.logout();
  }

  totalCourses()
  {
    return this.courses.length;
  }

  ongoingCourses()
  {
    return this.loggedUser?.enrolled.filter(enrolled=>!enrolled.completed).length;
  }

  completedCourses()
  {
    return this.loggedUser?.enrolled.filter(enrolled=>enrolled.completed).length;
  }

  complete(id:number)
  {
    this.courseService.completeCourse(id);
  }

  remove(id:number)
  {
    this.courseService.removeCourse(id);

    this.courses=this.courses.filter(course=>course.id!==id);
  }

  isCompleted(id:number)
  {
    return this.courseService.isCourseCompleted(id);
  }
}