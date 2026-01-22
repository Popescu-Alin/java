package com.example.backend.tasks;

import java.text.SimpleDateFormat;
import java.util.Date;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.example.backend.model.Book;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.stereotype.Component;
import com.example.backend.repository.LoanRepository;
import com.example.backend.repository.BookRepository;
import com.example.backend.repository.BookCopyRepository;
import com.example.backend.services.EmailService;
import com.example.backend.repository.UserRepository;
import com.example.backend.model.User;
import com.example.backend.model.Loan;
import java.util.List;
import java.util.stream.Collectors;
import java.time.LocalDate;

@Component
public class EmailReminder {
    @Autowired
    private EmailService emailService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private LoanRepository loanRepository;

    @Scheduled(fixedRate = 1000 * 60 * 60 * 24)
    public void sendDueDateReminders() {
        LocalDate tomorrow = LocalDate.now().plusDays(1);

        List<User> activeUsers = userRepository.findAll().stream()
                .filter(user -> user.isActive())
                .collect(Collectors.toList());

        for (User user : activeUsers) {
            List<Loan> loansDueTomorrow = loanRepository.findByUserId(user.getId()).stream()
                    .filter(loan -> loan.getDueDate() != null &&
                            loan.getDueDate().isEqual(tomorrow) &&
                            loan.getReturnedDate() == null)
                    .collect(Collectors.toList());

            if (loansDueTomorrow.isEmpty()) {
                continue;
            }

            String subject = "Books Due Tomorrow";
            String message = "You have the following books due tomorrow:\n";
            for (Loan loan : loansDueTomorrow) {

                String bookTitle = loan.getBookCopy().getBook().getTitle();
                message += "- " + bookTitle + " with the barcode " +  loan.getBookCopy().getBarcode() + "\n";
            }
            message = message + "\n" +
                    "Best regards,\n" +
                    "Book Haven";
            emailService.sendEmail(user.getEmail(), subject, message);
        }
    }

}
