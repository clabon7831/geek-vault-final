package com.geekvault.finalproject.controllers;

import com.geekvault.finalproject.models.Movie;
import com.geekvault.finalproject.repositories.MovieRepository;
import org.springframework.web.bind.annotation.*;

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
}
