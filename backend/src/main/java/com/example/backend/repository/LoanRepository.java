package com.example.backend.repository;

import com.example.backend.model.Loan;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface LoanRepository extends JpaRepository<Loan, Integer> {

    @Query("SELECT l FROM Loan l " +
            "JOIN l.bookCopy bc " +
            "JOIN bc.book b " +
            "JOIN l.user u " +
            "WHERE (:bookTitle IS NULL OR :bookTitle = '' OR LOWER(b.title) LIKE LOWER(CONCAT('%', :bookTitle, '%')))"  +
            "AND (:userFullName IS NULL OR :userFullName = '' OR LOWER(u.fullName) LIKE LOWER(CONCAT('%', :userFullName, '%')))" +
            "AND (:isPastDue = false OR (l.dueDate < :currentDate AND l.returnedDate IS NULL))")
    Page<Loan> searchLoans(@Param("bookTitle") String bookTitle,
            @Param("userFullName") String userFullName,
            @Param("isPastDue") boolean isPastDue,
            @Param("currentDate") LocalDate currentDate,
            Pageable pageable);

    List<Loan> findByUserId(Integer userId);
}