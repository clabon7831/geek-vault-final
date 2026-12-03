package com.geekvault.finalproject.repositories;

import com.geekvault.finalproject.models.Movie;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MovieRepository extends JpaRepository<Movie, Integer> {
}