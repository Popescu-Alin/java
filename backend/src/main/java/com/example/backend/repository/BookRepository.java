package com.example.backend.repository;

import com.example.backend.model.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

@Repository
public interface BookRepository extends JpaRepository<Book, Integer> {

    @Query("SELECT DISTINCT b FROM Book b " +
            "LEFT JOIN b.categories c " +
            "WHERE (:title IS NULL OR :title = '' OR LOWER(b.title) LIKE LOWER(CONCAT('%', :title, '%'))) " +
            "AND (:author IS NULL OR :author = '' OR LOWER(b.author) LIKE LOWER(CONCAT('%', :author, '%'))) " +
            "AND (:publisher IS NULL OR :publisher = '' OR LOWER(b.publisher) LIKE LOWER(CONCAT('%', :publisher, '%'))) " +
            "AND (:collection IS NULL OR :collection = '' OR LOWER(b.collection) LIKE LOWER(CONCAT('%', :collection, '%'))) " +
            "AND (:year IS NULL OR b.year = :year) " +
            "AND (:category IS NULL OR :category = '' OR LOWER(c.name) LIKE LOWER(CONCAT('%', :category, '%')))")
    Page<Book> searchBooks(@Param("title") String title,
            @Param("author") String author,
            @Param("publisher") String publisher,
            @Param("collection") String collection,
            @Param("category") String category,
            @Param("year") Integer year,
            Pageable pageable);

}