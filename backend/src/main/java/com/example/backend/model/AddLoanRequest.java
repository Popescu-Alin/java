package com.example.backend.model;

import com.fasterxml.jackson.annotation.JsonFormat;
import java.time.LocalDate;

public class AddLoanRequest {
    private Integer bookCopyId;
    private Integer userId;

    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")
    private LocalDate dueDate;
    private Double penalty;

    public AddLoanRequest() {
    }

    public AddLoanRequest(Integer bookCopyId, Integer userId, LocalDate dueDate, Double penalty) {
        this.bookCopyId = bookCopyId;
        this.userId = userId;
        this.dueDate = dueDate;
        this.penalty = penalty;
    }

    public Integer getBookCopyId() {
        return bookCopyId;
    }

    public void setBookCopyId(Integer bookCopyId) {
        this.bookCopyId = bookCopyId;
    }

    public Integer getUserId() {
        return userId;
    }

    public void setUserId(Integer userId) {
        this.userId = userId;
    }

    public LocalDate getDueDate() {
        return dueDate;
    }

    public void setDueDate(LocalDate dueDate) {
        this.dueDate = dueDate;
    }

    public Double getPenalty() {
        return penalty;
    }

    public void setPenalty(Double penalty) {
        this.penalty = penalty;
    }
}
