import { Injectable } from '@angular/core';
import { Movie } from '../models/movie';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private movies: Movie[] = [

    { id: 1, name: 'The Shawshank Redemption', year: 1994, director: "" },
    { id: 2, name: 'The Godfather', year: 1972, director: "" },
    { id: 3, name: 'The Dark Knight', year: 2008, director: "" },
  ]

  constructor() { }

  getMovies(): Observable<Movie[]> {
    return of(this.movies);
  }

  getMovieById(id: number): Observable<Movie | undefined> {
    const movie = this.movies.find(m => m.id === id);
    return of(movie);
  }

}
