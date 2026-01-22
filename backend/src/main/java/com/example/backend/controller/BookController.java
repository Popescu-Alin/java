package com.example.backend.controller;

import com.example.backend.model.BookCopy;
import com.example.backend.repository.BookRepository;
import com.example.backend.repository.PdfBookDataRepository;
import com.example.backend.repository.BookCopyRepository;
import com.example.backend.services.BookService;
import com.example.backend.model.Book;
import com.example.backend.model.BookDTO;
import com.example.backend.model.PdfBookData;

import java.util.*;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.prepost.PreAuthorize;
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
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.multipart.MultipartFile;

import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpHeaders;

import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/books")
public class BookController {

    @Autowired
    BookRepository bookRepository;

    @Autowired
    BookService bookService;

    @Autowired
    PdfBookDataRepository pdfBookDataRepository;

    @Autowired
    BookCopyRepository bookCopyRepository;

    @GetMapping("/getAll")
    public ResponseEntity<Map<String, Object>> getAllBooks(
            @RequestParam(required = false) String title,
            @RequestParam(required = false) String author,
            @RequestParam(required = false) String publisher,
            @RequestParam(required = false) String collection,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) Integer year,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "3") int size) {

        try {
            Pageable paging = PageRequest.of(page, size);

            Page<Book> pageBooks = bookRepository.searchBooks(
                    title, author, publisher, collection, category, year, paging);

            List<Book> books = pageBooks.getContent();
            List<BookDTO> bookDTOs = bookService.convertToDTOList(books);

            Map<String, Object> response = new HashMap<>();
            response.put("books", bookDTOs);
            response.put("currentPage", pageBooks.getNumber());
            response.put("totalItems", pageBooks.getTotalElements());
            response.put("totalPages", pageBooks.getTotalPages());

            return new ResponseEntity<>(response, HttpStatus.OK);

        } catch (Exception e) {
            return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Book> getById(@PathVariable("id") Integer id) {
        Optional<Book> bookData = bookRepository.findById(id);

        if (bookData.isPresent()) {
            return new ResponseEntity<>(bookData.get(), HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public Book createBook(@RequestBody Book book) {
        Book newBook = new Book();
        newBook.setTitle(book.getTitle());
        newBook.setAuthor(book.getAuthor());
        newBook.setPublisher(book.getPublisher());
        newBook.setCollection(book.getCollection());
        newBook.setEdition(book.getEdition());
        newBook.setIsbn(book.getIsbn());
        newBook.setTranslator(book.getTranslator());
        newBook.setFormat(book.getFormat());
        newBook.setCoverType(book.getCoverType());
        newBook.setPages(book.getPages());
        newBook.setYear(book.getYear());
        newBook.setElectronic(book.isElectronic());
        newBook.setCategories(book.getCategories());

        return bookRepository.save(newBook);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Book> updateBook(@PathVariable int id, @RequestBody Book updatedBook) {
        Optional<Book> opBook = bookRepository.findById(id);
        if (opBook.isEmpty()) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }

        Book book = opBook.get();

        book.setTitle(updatedBook.getTitle());
        book.setAuthor(updatedBook.getAuthor());
        book.setPublisher(updatedBook.getPublisher());
        book.setCollection(updatedBook.getCollection());
        book.setEdition(updatedBook.getEdition());
        book.setIsbn(updatedBook.getIsbn());
        book.setTranslator(updatedBook.getTranslator());
        book.setFormat(updatedBook.getFormat());
        book.setCoverType(updatedBook.getCoverType());
        book.setPages(updatedBook.getPages());
        book.setYear(updatedBook.getYear());
        book.setElectronic(updatedBook.isElectronic());
        book.setCategories(updatedBook.getCategories());

        if (!book.isElectronic() && book.getPdfBookData() != null) {
            pdfBookDataRepository.delete(book.getPdfBookData());
            book.setPdfBookData(null);
        }
        book = bookRepository.save(book);

        return new ResponseEntity<>(book, HttpStatus.OK);
    }

    @PutMapping("/{id}/pdf")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<HttpStatus> updateBookPdf(
            @PathVariable("id") Integer id,
            @RequestPart("file") MultipartFile file) {

        try {
            Optional<Book> bookOptional = bookRepository.findById(id);
            if (bookOptional.isEmpty()) {
                return new ResponseEntity<>(HttpStatus.NOT_FOUND);
            }

            Book book = bookOptional.get();
            if (!book.isElectronic()) {
                return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
            }

            byte[] pdfData = file.getBytes();
            PdfBookData pdfBookData = book.getPdfBookData();
            if (pdfBookData == null) {
                pdfBookData = new PdfBookData();
                pdfBookData.setData(pdfData);
                pdfBookData = pdfBookDataRepository.save(pdfBookData);
                book.setPdfBookData(pdfBookData);
                bookRepository.save(book);
            } else {
                pdfBookData.setData(pdfData);
                pdfBookDataRepository.save(pdfBookData);
            }
            return new ResponseEntity<>(HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteBook(@PathVariable int id) {
        return bookRepository.findById(id)
                .map(book -> {
                    bookRepository.delete(book);
                    return ResponseEntity.noContent().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/{id}/pdf")
    public ResponseEntity<byte[]> getBookPdfData(@PathVariable("id") Integer id) {
        Optional<Book> bookData = bookRepository.findById(id);

        if (bookData.isPresent()) {
            Book book = bookData.get();
            PdfBookData pdfData = book.getPdfBookData();

            if (pdfData != null) {
                return ResponseEntity.ok()
                        .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + book.getTitle() + ".pdf\"")
                        .body(pdfData.getData());
            } else {
                return ResponseEntity.notFound().build();
            }
        } else {
            return ResponseEntity.notFound().build();
        }
    }

}
