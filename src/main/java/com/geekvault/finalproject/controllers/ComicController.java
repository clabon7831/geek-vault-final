package com.geekvault.finalproject.controllers;

import com.geekvault.finalproject.models.Comic;
import com.geekvault.finalproject.repositories.ComicRepository;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import  java.util.List;

@RestController
@RequestMapping("/api/comics")
public class ComicController {
    private final ComicRepository comicRepository;
    public ComicController(ComicRepository comicRepository) {
        this.comicRepository = comicRepository;
    }
    @GetMapping
    public List<Comic> findAllComics() {
        return comicRepository.findAll();
    }
    @PostMapping("/add")
    public Comic addComic(@RequestBody Comic comic) {
        return comicRepository.save(comic);
    }
    @PutMapping("/update/{comicId}")
    public ResponseEntity<Comic> updateComic(@PathVariable int comicId, @RequestBody Comic comicData) {
        Comic comic = comicRepository.findById(comicId).orElse(null);

        if (comic == null) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        comic.setTitle(comicData.getTitle());
        comic.setPublisher(comicData.getPublisher());

        Comic updatedComic = comicRepository.save(comic);
        return new ResponseEntity<>(updatedComic, HttpStatus.OK);
    }
    @PutMapping("/rating/{comicId}")
    public ResponseEntity<Comic> updateRating(@PathVariable int comicId,
                                              @RequestBody Integer rating) {

        Comic comic = comicRepository.findById(comicId).orElse(null);

        if (comic == null) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }

        if (rating < 1 || rating > 5) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }

        comic.setRating(rating);

        Comic updatedComic = comicRepository.save(comic);

        return new ResponseEntity<>(updatedComic, HttpStatus.OK);
    }
    @DeleteMapping("/delete/{comicId}")
    public ResponseEntity<Void> deleteComic(@PathVariable int comicId) {
        Comic comic = comicRepository.findById(comicId).orElse(null);

        if (comic == null) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }

        comicRepository.deleteById(comicId);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
