import { Component, OnInit } from '@angular/core';
import { CourseService } from '../service/course-service';
import { Course } from '../model/course';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-course-details',
  imports: [RouterLink,CommonModule],
  templateUrl: './course-details.html',
  styleUrl: './course-details.css',
})
export class CourseDetails implements OnInit {

  course:Course|undefined;

  courseService:CourseService;
  activatedRoute:ActivatedRoute;

  router:Router;

  showToast1=false;
  showToast2=false;
  
  constructor(courseService:CourseService,activatedRoute:ActivatedRoute,router:Router)
  {
    this.courseService=courseService;
    this.activatedRoute=activatedRoute;
    
    this.router=router;
  }

  ngOnInit()
  {
    const id=Number(this.activatedRoute.snapshot.paramMap.get("id"));

    this.courseService.getCourseById(id).subscribe((course:Course|undefined)=>
      {
        if(course) {
          this.course=course;
        } else {
          this.router.navigate(["/courses"]);
        }
      });
  }

  onClick()
  {
    if(!this.course) return;

    if(this.courseService.registerCourse(this.course.id)) {

        this.toasting1();

    } else {

        this.toasting2();
    }
  }

  toasting1()
  {
    this.showToast1=true;

    setTimeout(() => {
      this.showToast1=false;
    }, 3000);
  }

  toasting2()
  {
    this.showToast2=true;

    setTimeout(() => {
      this.showToast2=false;
    }, 3000);
  }
}