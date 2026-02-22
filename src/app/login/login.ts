import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { AuthService } from '../service/auth-service';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LoginRequest } from '../model/login';

@Component({
  selector: 'app-login',
  imports: [FormsModule,CommonModule,RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  username:string="";
  password:string="";

  showToast=false;

  router:Router;

  authService:AuthService;

  constructor(authService:AuthService,router:Router)
  {
    this.authService=authService;
    this.router=router;
  }

  submit(input:NgForm)
  {
    if(input.invalid) return;

    const user:LoginRequest = {
      username:this.username,
      password:this.password,
    }

    if(this.authService.login(user)) {

        this.router.navigate(["/dashboard"]);

    } else {
      
        this.toasting();
        
    }

    this.username="";
    this.password="";
  }

  toasting()
  {
    this.showToast=true;
    
    setTimeout(() => {
      this.showToast=false;
    },3000);
  }
}