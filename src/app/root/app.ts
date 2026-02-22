import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { Navbar } from '../navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Navbar,RouterLinkWithHref],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angularing');
}
