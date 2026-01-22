package com.example.backend.services;

import com.example.backend.model.ApproveUserResponse;
import com.example.backend.model.User;
import com.example.backend.model.UserDTO;
import com.example.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.stream.Collectors;
import java.util.Base64;

@Component
public class AdminService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EmailService emailService;

    public List<UserDTO> getAllUsers() {
        return userRepository.findAll().stream()
                .map(UserDTO::new)
                .collect(Collectors.toList());
    }

    public ApproveUserResponse approveUser(Integer userId) {
        User user = userRepository.findById(userId).orElse(null);

        if (user == null) {
            return new ApproveUserResponse(false);
        }

        if (user.isActive()) {
            return new ApproveUserResponse(false);
        }

        user.setActive(true);
        userRepository.save(user);

        emailService.sendAccountActivatedEmail(user.getEmail(), user.getFullName());
        return new ApproveUserResponse(true);
    }

    public String getUserIdentityCard(Integer userId) {
        User user = userRepository.findById(userId).orElse(null);
        if (user == null) {
            return null;
        }
        return "data:image/jpeg;base64," + Base64.getEncoder().encodeToString(user.getIdentityCard().getData().clone());
    }

    public User getUser(Integer userId) {
        return userRepository.findById(userId).orElse(null);
    }

}
