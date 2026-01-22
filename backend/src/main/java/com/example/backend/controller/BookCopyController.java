package com.example.backend.controller;

import com.example.backend.model.BookCopy;
import com.example.backend.repository.BookCopyRepository;
import com.example.backend.repository.BookRepository;

import com.example.backend.model.Book;

import java.util.*;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.prepost.PreAuthorize;
import com.example.backend.model.AddCopyRequest;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestBody;

import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;

import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/book-copies")
public class BookCopyController {

    @Autowired
    BookCopyRepository bookCopyRepository;

    @Autowired
    BookRepository bookRepository;

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<BookCopy> getById(@PathVariable("id") Integer id) {
        Optional<BookCopy> bookData = bookCopyRepository.findById(id);

        if (bookData.isPresent()) {
            return new ResponseEntity<>(bookData.get(), HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public BookCopy createBook(@RequestBody AddCopyRequest addCopyRequest) {
        BookCopy bookCopy = new BookCopy();
        Book book = bookRepository.findById(addCopyRequest.getBookId()).orElse(null);
        if (book == null) {
            return null;
        }
        bookCopy.setBook(book);
        bookCopy.setBarcode(addCopyRequest.getBarcode());
        bookCopy.setAvailable(true);
        bookCopy = bookCopyRepository.save(bookCopy);
        return bookCopy;
    }

    @PutMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<BookCopy> updateBook(@RequestBody BookCopy updatedBook) {
        return bookCopyRepository.findById(updatedBook.getId())
                .map(bookCopy -> {
                    bookCopy.setBarcode(updatedBook.getBarcode());
                    BookCopy saved = bookCopyRepository.save(bookCopy);
                    return ResponseEntity.ok(saved);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteBook(@PathVariable int id) {
        return bookCopyRepository.findById(id)
                .map(book -> {
                    bookCopyRepository.delete(book);
                    return ResponseEntity.noContent().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
