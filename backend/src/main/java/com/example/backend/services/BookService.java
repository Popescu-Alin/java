package com.example.backend.services;

import com.example.backend.model.Book;
import com.example.backend.model.BookCopy;
import com.example.backend.model.BookDTO;
import com.example.backend.repository.BookCopyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.stream.Collectors;

@Component
public class BookService {

    @Autowired
    private BookCopyRepository bookCopyRepository;

    public BookDTO convertToDTO(Book book) {
        List<BookCopy> copies = book.getCopies();
        
        if (copies == null || copies.isEmpty()) {
            copies = bookCopyRepository.findByBook_BookID(book.getBookID());
        }

        if (copies == null || copies.isEmpty()) {
            return new BookDTO(book, 0, 0);
        }

        int totalExemplars = copies.size();
        int availableExemplars = (int) copies.stream()
                .filter(BookCopy::isAvailable)
                .count();

        return new BookDTO(book, totalExemplars, availableExemplars);
    }

    public List<BookDTO> convertToDTOList(List<Book> books) {
        return books.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
}

