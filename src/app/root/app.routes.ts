import { Routes } from '@angular/router';
import { CourseList } from '../course-list/course-list';
import { Dashboard } from '../dashboard/dashboard';
import { Home } from '../home/home';
import { CourseDetails } from '../course-details/course-details';
import { Login } from '../login/login';
import { GuardService } from '../service/guard-service';
import { Register } from '../register/register';

export const routes: Routes = [
    {
        path:"",
        redirectTo:"home",
        pathMatch:"full",
    },
    {
        path:"home",
        component:Home,
    },
    {
        path:"courses",
        component:CourseList,
    },
    {
        path:"courses/:id",
        component:CourseDetails,
    },
    {
        path:"login",
        component:Login,
    },
    {
        path:"register",
        component:Register,
    },
    {
        path:"dashboard",
        component:Dashboard,
        canActivate:[GuardService],
    },
    {
        path:"**",
        redirectTo:"home",
    },
];