package com.example.backend.model;

public class AddCopyRequest {
    private Integer bookId;
    private String barcode;

    public AddCopyRequest() {
    }

    public AddCopyRequest(Integer bookId, String barcode) {
        this.bookId = bookId;
        this.barcode = barcode;
    }

    public Integer getBookId() {
        return bookId;
    }

    public void setBookId(Integer bookId) {
        this.bookId = bookId;
    }

    public String getBarcode() {
        return barcode;
    }

    public void setBarcode(String barcode) {
        this.barcode = barcode;
    }
}
