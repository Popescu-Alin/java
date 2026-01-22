package com.example.backend.repository;

import com.example.backend.model.Book;
import com.example.backend.model.BookCopy;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;


@Repository
public interface BookCopyRepository extends JpaRepository<BookCopy, Integer> {
    List<BookCopy> findByBook_BookID(Integer bookID);
}