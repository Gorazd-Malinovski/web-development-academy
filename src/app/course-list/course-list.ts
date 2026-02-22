import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Course } from '../model/course';
import { CourseService } from '../service/course-service';
import { AuthService } from '../service/auth-service';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-course-list',
  imports: [CommonModule,RouterLink,FormsModule],
  templateUrl: './course-list.html',
  styleUrl: './course-list.css',
})
export class CourseList implements OnInit {

  titleAscending=true;

  levelAscending=true;

  courses:Course[]=[];

  filtered:Course[]=[];

  courseService:CourseService;
  authService:AuthService;

  constructor(courseService:CourseService,authService:AuthService)
  {
    this.courseService=courseService;
    this.authService=authService;
  }

  levels={
    "Beginner":1,
    "Intermediate":2,
    "Advanced":3,
  }

  ngOnInit()
  {
    this.courseService.courses.subscribe((courses:Course[])=>
    {
      this.courses=courses;
      this.filtered=this.courses;
    });
  }

  searchCourse(input:string)
  {
    this.filtered=this.courses.filter(course=>course.title.toLowerCase().includes(input.toLowerCase().trim()));
  }

  sortTitle()
  {
    if(this.titleAscending) {

      this.filtered.sort((a:Course,b:Course)=>a.title.localeCompare(b.title));

      this.titleAscending=false;

    } else {

      this.filtered.sort((a:Course,b:Course)=>b.title.localeCompare(a.title));

      this.titleAscending=true;

    }
  }

  sortLevel()
  {
    if(this.levelAscending) {

      this.filtered.sort((a:Course,b:Course)=>
      {
        const firstLevel=this.levels[a.level];
        const secondLevel=this.levels[b.level];

        return firstLevel-secondLevel;
      });

      this.levelAscending=false;

    } else {

      this.filtered.sort((a:Course,b:Course)=>
      {
        const firstLevel=this.levels[a.level];
        const secondLevel=this.levels[b.level];

        return secondLevel-firstLevel;
      });

      this.levelAscending=true;

    } 
  }
}
