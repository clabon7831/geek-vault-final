package com.geekvault.finalproject.repositories;

import com.geekvault.finalproject.models.Comic;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ComicRepository extends JpaRepository<Comic, Integer> {
}

