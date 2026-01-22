package com.example.backend.model;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import org.hibernate.annotations.GenericGenerator;

import java.util.List;

@Entity
@Table(name = "Book")
public class Book {

    public Book() {
    }

    public Book(int bookID, String title, String author, String publisher, String collection, String edition,
            String isbn, String translator, String format, String coverType, int pages, int year, boolean electronic,
            PdfBookData pdfBookData, List<BookCopy> copies, List<Category> categories) {
        this.bookID = bookID;
        this.title = title;
        this.author = author;
        this.publisher = publisher;
        this.collection = collection;
        this.edition = edition;
        this.isbn = isbn;
        this.translator = translator;
        this.format = format;
        this.coverType = coverType;
        this.pages = pages;
        this.year = year;
        this.electronic = electronic;
        this.pdfBookData = pdfBookData;
        this.copies = copies;
        this.categories = categories;
    }

    public int getBookID() {
        return bookID;
    }

    public void setBookID(int bookID) {
        this.bookID = bookID;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public String getPublisher() {
        return publisher;
    }

    public void setPublisher(String publisher) {
        this.publisher = publisher;
    }

    public String getCollection() {
        return collection;
    }

    public void setCollection(String collection) {
        this.collection = collection;
    }

    public String getEdition() {
        return edition;
    }

    public void setEdition(String edition) {
        this.edition = edition;
    }

    public String getIsbn() {
        return isbn;
    }

    public void setIsbn(String isbn) {
        this.isbn = isbn;
    }

    public String getTranslator() {
        return translator;
    }

    public void setTranslator(String translator) {
        this.translator = translator;
    }

    public String getFormat() {
        return format;
    }

    public void setFormat(String format) {
        this.format = format;
    }

    public String getCoverType() {
        return coverType;
    }

    public void setCoverType(String coverType) {
        this.coverType = coverType;
    }

    public int getPages() {
        return pages;
    }

    public void setPages(int pages) {
        this.pages = pages;
    }

    public int getYear() {
        return year;
    }

    public void setYear(int year) {
        this.year = year;
    }

    public PdfBookData getPdfBookData() {
        return pdfBookData;
    }

    public void setPdfBookData(PdfBookData pdfBookData) {
        this.pdfBookData = pdfBookData;
    }

    public List<BookCopy> getCopies() {
        return copies;
    }

    public void setCopies(List<BookCopy> copies) {
        this.copies = copies;
    }

    public List<Category> getCategories() {
        return categories;
    }

    public void setCategories(List<Category> categories) {
        this.categories = categories;
    }

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Integer bookID;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String author;

    @Column(nullable = false)
    private String publisher;

    @Column(nullable = false)
    private String collection;

    @Column(nullable = false)
    private String edition;

    @Column(nullable = false)
    private String isbn;

    @Column(nullable = false)
    private String translator;

    @Column(nullable = false)
    private String format;

    @Column(nullable = false)
    private String coverType;

    @Column(nullable = false)
    private int pages;

    @Column(nullable = false)
    private int year;

    public boolean isElectronic() {
        return electronic;
    }

    public void setElectronic(boolean electronic) {
        this.electronic = electronic;
    }

    public void setBookID(Integer bookID) {
        this.bookID = bookID;
    }

    @Column(nullable = false)
    private boolean electronic;

    @OneToOne(cascade = CascadeType.ALL, orphanRemoval = true)
    @JoinColumn(name = "pdfID")
    private PdfBookData pdfBookData;

    @OneToMany(mappedBy = "book", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonManagedReference
    private List<BookCopy> copies;

    @ManyToMany
    @JoinTable(name = "BookCategory", joinColumns = @JoinColumn(name = "bookID"), inverseJoinColumns = @JoinColumn(name = "categoryID"))
    private List<Category> categories;
}