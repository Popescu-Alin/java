package com.example.backend.model;

import java.util.List;

public class BookDTO {
    private Integer bookID;
    private String title;
    private String author;
    private String publisher;
    private String collection;
    private String edition;
    private String isbn;
    private String translator;
    private String format;
    private String coverType;
    private int pages;
    private int year;
    private boolean electronic;
    private List<Category> categories;
    private int totalExemplars;
    private int availableExemplars;

    public BookDTO() {
    }

    public BookDTO(Book book, int totalExemplars, int availableExemplars) {
        this.bookID = book.getBookID();
        this.title = book.getTitle();
        this.author = book.getAuthor();
        this.publisher = book.getPublisher();
        this.collection = book.getCollection();
        this.edition = book.getEdition();
        this.isbn = book.getIsbn();
        this.translator = book.getTranslator();
        this.format = book.getFormat();
        this.coverType = book.getCoverType();
        this.pages = book.getPages();
        this.year = book.getYear();
        this.electronic = book.isElectronic();
        this.categories = book.getCategories();
        this.totalExemplars = totalExemplars;
        this.availableExemplars = availableExemplars;
    }

    public Integer getBookID() {
        return bookID;
    }

    public void setBookID(Integer bookID) {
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

    public boolean isElectronic() {
        return electronic;
    }

    public void setElectronic(boolean electronic) {
        this.electronic = electronic;
    }

    public List<Category> getCategories() {
        return categories;
    }

    public void setCategories(List<Category> categories) {
        this.categories = categories;
    }

    public int getTotalExemplars() {
        return totalExemplars;
    }

    public void setTotalExemplars(int totalExemplars) {
        this.totalExemplars = totalExemplars;
    }

    public int getAvailableExemplars() {
        return availableExemplars;
    }

    public void setAvailableExemplars(int availableExemplars) {
        this.availableExemplars = availableExemplars;
    }
}

