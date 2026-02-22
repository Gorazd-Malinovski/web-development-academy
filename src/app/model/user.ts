export interface User {
    username:string;
    password:string;
    email:string;
    enrolled:Enrolled[];
}

interface Enrolled {
    id:number,
    completed:boolean,
}