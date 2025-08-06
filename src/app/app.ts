import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MovieDetail } from './components/movie-detail/movie-detail';
import { Counter } from './components/counter/counter';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // protected readonly title = signal('hello-world');

}
