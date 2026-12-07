import { getNode, getNodes, cloneTemplate, forEach, on } from './utils/dom.js';
import { loadJson, loadJsonUrls } from './utils/fetch.js';

const planetsUrl = {};

function hideLoader(){
    const loader = getNode('#fetch-loader');
    loader.hidden = true;
}

function showLoader(){
    const loader = getNode('#fetch-loader');
}

function compareMovie(m1, m2){
return m1.episode_id - m2.episode_id;
}

function makeDomMovies(movies){
    const moviesSorted = movies.toSorted(compareMovie);
    const moviesDom = [];
    for (const movie of moviesSorted) {
        const tmpl = cloneTemplate('#movie-template');
        getNode('.movie-episode', tmpl).textContent = movie.episode_id;
        getNode('.movie-name', tmpl).textContent = movie.title;
        getNode('.movie-episode', tmpl).textContent = movie.episode_id;
        tmpl.dataset.movieId = movie.episode_id;
        planetsUrl[movie.episode_id] = movie.planets;
        moviesDom.push(tmpl);
    }
    getNode('#movies').replaceChildren(...moviesDom);
}

const movies = await loadJson('https://swapi.dev/api/films/');
hideLoader();
makeDomMovies(movies.results);

