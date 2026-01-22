package com.example.backend.controller;

import com.example.backend.model.Book;
import com.example.backend.model.BookDTO;
import com.example.backend.model.Loan;
import com.example.backend.model.LoanDetailsDTO;
import com.example.backend.model.BookCopy;
import com.example.backend.model.User;
import com.example.backend.repository.*;
import com.example.backend.model.AddLoanRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Component;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.time.ZonedDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/loans")
public class LoanController {

    @Autowired
    LoanRepository loanRepository;

    @Autowired
    BookCopyRepository bookCopyRepository;

    @Autowired
    UserRepository userRepository;

    @GetMapping("/getAll")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, Object>> searchLoans(
            @RequestParam(required = false) String bookTitle,
            @RequestParam(required = false) String userFullName,
            @RequestParam(required = false, defaultValue = "false") boolean isPastDue,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "3") int size) {

        try {
            Pageable paging = PageRequest.of(page, size);
            LocalDate currentDate = LocalDate.now();

            Page<Loan> pageLoans = loanRepository.searchLoans(
                    bookTitle, userFullName, isPastDue, currentDate, paging);

            List<Loan> loans = pageLoans.getContent();

            List<LoanDetailsDTO> loanDetailsList = loans.stream()
                    .map(loan -> new LoanDetailsDTO(
                            loan.getId(),
                            loan.getBookCopy().getBook().getTitle(),
                            loan.getUser().getFullName(),
                            loan.getLoanDate(),
                            loan.getDueDate(),
                            loan.getReturnedDate(),
                            loan.getPenaltyPerDay()))
                    .collect(Collectors.toList());

            Map<String, Object> response = new HashMap<>();
            response.put("loans", loanDetailsList);
            response.put("currentPage", pageLoans.getNumber());
            response.put("totalItems", pageLoans.getTotalElements());
            response.put("totalPages", pageLoans.getTotalPages());

            return new ResponseEntity<>(response, HttpStatus.OK);

        } catch (Exception e) {
            return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/get/{userId}")
    public ResponseEntity<List<LoanDetailsDTO>> getUserLoans(@PathVariable(required = true) Integer userId) {

        try {

            List<Loan> loans = loanRepository.findByUserId(userId);
            List<LoanDetailsDTO> loanDetailsList = loans.stream()
                    .map(loan -> new LoanDetailsDTO(
                            loan.getId(),
                            loan.getBookCopy().getBook().getTitle(),
                            loan.getUser().getFullName(),
                            loan.getLoanDate(),
                            loan.getDueDate(),
                            loan.getReturnedDate(),
                            loan.getPenaltyPerDay()))
                    .collect(Collectors.toList());

            return new ResponseEntity<>(loanDetailsList, HttpStatus.OK);

        } catch (Exception e) {
            return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @PostMapping("/borrow")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Loan> borrowBook(@RequestBody AddLoanRequest loanRequest) {

        BookCopy bookCopy = bookCopyRepository.findById(loanRequest.getBookCopyId()).orElse(null);
        User user = userRepository.findById(loanRequest.getUserId()).orElse(null);
        if (bookCopy == null || user == null || !bookCopy.isAvailable() || !user.isActive()) {
            return ResponseEntity.badRequest().body(null);
        }

        Loan loan = new Loan();
        loan.setBookCopy(bookCopy);
        loan.setUser(user);
        loan.setLoanDate(LocalDate.now());
        loan.setDueDate(loanRequest.getDueDate());
        loan.setPenaltyPerDay(loanRequest.getPenalty());
        loan = loanRepository.save(loan);

        bookCopy.setAvailable(false);
        bookCopyRepository.save(bookCopy);
        return ResponseEntity.ok(loan);
    }

    @PostMapping("/return/{loanId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Boolean> returnBook(@PathVariable(required = true) Integer loanId) {

        Loan loan = loanRepository.findById(loanId).orElse(null);
        if (loan == null) {
            return ResponseEntity.notFound().build();
        }

        loan.setReturnedDate(LocalDate.now());
        loan.getBookCopy().setAvailable(true);
        loanRepository.save(loan);

        return ResponseEntity.ok(true);
    }

    @DeleteMapping("/delete/{loanId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteLoan(@PathVariable(required = true) Integer loanId) {
        Loan loan = loanRepository.findById(loanId).orElse(null);
        if (loan == null) {
            return ResponseEntity.notFound().build();
        }
        loan.getBookCopy().setAvailable(true);
        bookCopyRepository.save(loan.getBookCopy());
        loanRepository.deleteById(loanId);
        return ResponseEntity.noContent().build();
    }

}
