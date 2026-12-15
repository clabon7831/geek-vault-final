package com.geekvault.finalproject.controllers;

import com.geekvault.finalproject.models.Movie;
import com.geekvault.finalproject.repositories.MovieRepository;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import  java.util.List;

@RestController
@RequestMapping("/api/movies")
public class MovieController {
    private final MovieRepository movieRepository;
    public MovieController(MovieRepository movieRepository) {
        this.movieRepository = movieRepository;
    }
    @GetMapping
    public List<Movie> findAllMovies() {
        return movieRepository.findAll();
    }
    @PostMapping("/add")
    public Movie addMovie(@RequestBody Movie movie) {
        return movieRepository.save(movie);
    }
    @PutMapping("/update/{movieId}")
    public ResponseEntity<Movie> updateMovie(@PathVariable int movieId, @RequestBody Movie movieData) {
        Movie movie = movieRepository.findById(movieId).orElse(null);

        if (movie == null) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        movie.setTitle(movieData.getTitle());
        movie.setDirector(movieData.getDirector());

        Movie updatedMovie = movieRepository.save(movie);
        return new ResponseEntity<>(updatedMovie, HttpStatus.OK);
    }
    @PutMapping("/rating/{movieId}")
    public ResponseEntity<Movie> updateRating(@PathVariable int movieId,
                                              @RequestBody Integer rating) {

        Movie movie = movieRepository.findById(movieId).orElse(null);

        if (movie == null) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }

        if (rating < 1 || rating > 5) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }

        movie.setRating(rating);

        Movie updatedMovie = movieRepository.save(movie);

        return new ResponseEntity<>(updatedMovie, HttpStatus.OK);
    }
    @DeleteMapping("/delete/{movieId}")
    public ResponseEntity<Void> deleteMovie(@PathVariable int movieId) {
        Movie movie = movieRepository.findById(movieId).orElse(null);

        if (movie == null) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }

        movieRepository.deleteById(movieId);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
