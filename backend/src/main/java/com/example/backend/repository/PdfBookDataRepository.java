package com.example.backend.repository;

import com.example.backend.model.PdfBookData;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PdfBookDataRepository extends JpaRepository<PdfBookData, Integer> {
}
