import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Counter } from './components/counter/counter';
import { MovieListing } from './components/movie-listing/movie-listing';
import { MovieDetail } from './components/movie-detail/movie-detail';

export const routes: Routes = [
    {
        path: '',
        component: Home,
        title: 'Home page'
    },
    {
        path: 'counter',
        component: Counter,
        title: 'Counter page'
    },
    {
        path: 'movies',
        component: MovieListing,
        title: 'Counter page'
    },
      {
        path: 'movies/:id',
        component: MovieDetail,
        title: 'Counter page'
    }
];
