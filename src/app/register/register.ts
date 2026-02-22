import { Component } from '@angular/core';
import { FormsModule, NgForm } from "@angular/forms";
import { AuthService } from '../service/auth-service';
import { RegisterRequest } from '../model/register';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [FormsModule,CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  username:string="";
  email:string="";

  password:string="";
  confirm:string="";

  showToast1=false;
  showToast2=false;

  authService:AuthService;

  router:Router;

  constructor(authService:AuthService,router:Router) 
  {
    this.authService=authService;
    this.router=router;
  }

  submit(input:NgForm)
  {
    if(input.invalid) return;

    if(this.confirm!==this.password) {

      this.toasting2();

      return;
    }

    const user:RegisterRequest = {
      username:this.username,
      password:this.password,
      email:this.email,
    }

    if(this.authService.register(user)) {

      this.router.navigate(["/login"]);

    } else {

      this.toasting1();

    }
    
    this.username="";
    this.email="";
    this.password="";
    this.confirm="";
  }

  toasting1()
  {
    this.showToast1=true;

    setTimeout(() => {
      this.showToast1=false;
    },3000);
  }

  toasting2()
  {
    this.showToast2=true;

    setTimeout(() => {
      this.showToast2=false;
    },3000);
  }
}