package com.geekvault.finalproject.models;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Movie {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String title;
    private String director;
    private String genre;
    private String image;
    private Integer rating;

    public Movie() { }

    public Integer getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDirector() {
        return director;
    }

    public void setDirector(String director) {this.director = director;}

    public String getGenre() { return genre; }
    public void setGenre(String genre) { this.genre = genre; }

    public String getImage() { return image;}
    public void setImage(String image) {this.image = image;}

    public Integer getRating() {return rating;}
    public void setRating(Integer rating) { this.rating = rating; }
}