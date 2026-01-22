package com.example.backend.model;

public class UpdateCopyRequest {
    private Integer id;
    private String barcode;

    public UpdateCopyRequest() {
    }

    public UpdateCopyRequest(Integer id, String barcode) {
        this.id = id;
        this.barcode = barcode;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getBarcode() {
        return barcode;
    }

    public void setBarcode(String barcode) {
        this.barcode = barcode;
    }
}
