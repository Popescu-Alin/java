package com.example.backend.controller;

import com.example.backend.model.ApproveUserResponse;
import com.example.backend.model.UserDTO;
import com.example.backend.model.User;
import com.example.backend.repository.BookCopyRepository;
import com.example.backend.repository.LoanRepository;
import com.example.backend.repository.UserRepository;
import com.example.backend.services.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private AdminService adminService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BookCopyRepository bookCopyRepository;

    @Autowired
    private LoanRepository loanRepository;

    @GetMapping("/users/getAll")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<UserDTO>> getAllUsers() {
        return ResponseEntity.ok(adminService.getAllUsers());
    }

    @PutMapping("/users/{userId}/approve")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApproveUserResponse> approveUser(@PathVariable Integer userId) {
        return ResponseEntity.ok(adminService.approveUser(userId));
    }

    @GetMapping("/users/get-identity-card/{userId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> getUserIdentityCard(@PathVariable Integer userId) {
        return ResponseEntity.ok(adminService.getUserIdentityCard(userId));
    }

    @GetMapping("/users/{userId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<UserDTO> getUser(@PathVariable Integer userId) {
        return ResponseEntity.ok(new UserDTO(adminService.getUser(userId)));
    }

    @GetMapping("/users/get-all-active")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<UserDTO>> getAllActiveUsers() {
        return ResponseEntity.ok(userRepository.findAllByActive(true).stream()
                .map(user -> new UserDTO(user))
                .collect(Collectors.toList()));
    }

    @DeleteMapping("/users/delete/{userId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteUser(@PathVariable Integer userId) {
        User user = userRepository.findById(userId).orElse(null);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }
        user.getLoans().forEach(loan -> {
            loan.getBookCopy().setAvailable(true);
            bookCopyRepository.save(loan.getBookCopy());
            loanRepository.deleteById(loan.getId());
        });
        userRepository.deleteById(userId);
        return ResponseEntity.noContent().build();
    }

}
