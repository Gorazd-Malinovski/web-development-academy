import { Component } from '@angular/core';
import { Slide } from '../model/slide';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../service/auth-service';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  router:Router;
  authService:AuthService

  constructor(router:Router,authService:AuthService)
  {
    this.router=router;
    this.authService=authService;
  }

  slides:Slide[]= [
    {
      title: "Welcome to WebDev Academy - Your Path to Becoming a Web Development Pro!",
      content: "At WebDev Academy, we believe learning web development should be exciting, hands-on, and accessible to everyone. Whether you're just starting out or looking to level up your skills, our carefully designed courses will guide you step-by-step to build modern, professional web applications.",
      class: "welcome"
    },
    {
      title: "Comprehensive Courses",
      content: "From HTML and CSS fundamentals to advanced frameworks like Angular and Django, our courses cover everything you need to succeed in today's web development world. Each course is designed by industry professionals, combining practical exercises, real-world projects, and expert guidance.",
      class: "courses"
    },
    {
      title: "Why choose us?",
      content: `✔ Practical Learning: Build real projects from day one.\n
                ✔ Flexible Pace: Learn at your own speed with structured courses.\n
                ✔ Industry-Relevant Skills: Get the skills that top tech companies are looking for.\n
                ✔ Collaborative Community: Join a network of learners, mentors, and developers.`,
      class: "why"          
    },
    {
      title: "Ready to Start Your Web Development Journey?",
      content: "Explore our courses, pick your path, and start building the web today. Whether you want to create stunning websites, dynamic web apps, or scalable backends, WebDev Academy has a course for you.",
      class: "start",
      button: "Get Started"
    }
  ];

  counter=0;

  nextSlide()
  {
    if(this.counter<this.slides.length-1) {
      this.counter++;
    } else {
      this.counter=0;
    }
  }

  previousSlide()
  {
    if(this.counter>0) {
      this.counter--;
    } else {
      this.counter=this.slides.length-1;
    }
  }

  onClick()
  {
    if(this.authService.authenticated) {

      this.router.navigate(["/dashboard"]);

    } else {

      this.router.navigate(["/login"]);

    }
  }
}