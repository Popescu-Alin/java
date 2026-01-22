package com.example.backend.model;

import java.time.LocalDate;

public class LoanDetailsDTO {
    private Integer id;
    private String bookName;
    private String userFullName;
    private LocalDate loanDate;
    private LocalDate dueDate;
    private LocalDate returnedDate;
    private Double penaltyPerDay;

    public LoanDetailsDTO() {
    }

    public LoanDetailsDTO(Integer id, String bookName, String userFullName, LocalDate loanDate,
            LocalDate dueDate, LocalDate returnedDate, Double penaltyPerDay) {
        this.id = id;
        this.bookName = bookName;
        this.userFullName = userFullName;
        this.loanDate = loanDate;
        this.dueDate = dueDate;
        this.returnedDate = returnedDate;
        this.penaltyPerDay = penaltyPerDay;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getBookName() {
        return bookName;
    }

    public void setBookName(String bookName) {
        this.bookName = bookName;
    }

    public String getUserFullName() {
        return userFullName;
    }

    public void setUserFullName(String userFullName) {
        this.userFullName = userFullName;
    }

    public LocalDate getLoanDate() {
        return loanDate;
    }

    public void setLoanDate(LocalDate loanDate) {
        this.loanDate = loanDate;
    }

    public LocalDate getDueDate() {
        return dueDate;
    }

    public void setDueDate(LocalDate dueDate) {
        this.dueDate = dueDate;
    }

    public LocalDate getReturnedDate() {
        return returnedDate;
    }

    public void setReturnedDate(LocalDate returnedDate) {
        this.returnedDate = returnedDate;
    }

    public Double getPenaltyPerDay() {
        return penaltyPerDay;
    }

    public void setPenaltyPerDay(Double penaltyPerDay) {
        this.penaltyPerDay = penaltyPerDay;
    }
}
