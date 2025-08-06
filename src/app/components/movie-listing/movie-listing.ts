import { Component } from '@angular/core';
import { Movie } from '../../models/movie';
import { MovieService } from '../../services/movie';

import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-movie-listing',
   standalone: true,
  imports: [RouterLink],
  templateUrl: './movie-listing.html',
  styleUrl: './movie-listing.css'
})
export class MovieListing {

  movies: Movie[] = []

  constructor(private movieService: MovieService) { }

  ngOnInit(): void {

    this.movieService.getMovies().subscribe(movies => this.movies = movies)
  }

}
