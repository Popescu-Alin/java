package com.example.backend.services;

import com.example.backend.model.AuthResponse;
import com.example.backend.model.LoginRequest;
import com.example.backend.model.RegisterRequest;
import com.example.backend.model.RegisterResponse;
import com.example.backend.model.User;
import com.example.backend.model.IdentityCard;
import com.example.backend.repository.UserRepository;
import com.example.backend.repository.IdentityCardRepository;
import com.example.backend.utility.EncryptUtil;
import com.example.backend.utility.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class AuthService {

    @Autowired
    UserRepository userRepository;
    @Autowired
    JwtUtil jwtUtil;
    @Autowired
    IdentityCardRepository identityCardRepository;
    @Autowired
    EmailService emailService;

    public AuthResponse validate(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail());
        if (user == null) {
            return new AuthResponse(false, null, null, null, false, 0);
        }

        if (!EncryptUtil.verifyPassword(request.getPassword(), user.getPassword())) {
            return new AuthResponse(false, null, null, null, false, 0);
        }

        if (!user.isActive()) {
            return new AuthResponse(true, null, null, null, true, 0);
        }

        return new AuthResponse(true, jwtUtil.generateToken(request.getEmail(), user.getRole()),
                user.getEmail(), user.getRole(), false, user.getId());
    }

    public RegisterResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            return new RegisterResponse(false, true);
        }

        if (request.getIdentityCardData() == null || request.getIdentityCardData().length == 0) {
            return new RegisterResponse(false, false);
        }

        try {
            IdentityCard identityCard = new IdentityCard();
            identityCard.setData(request.getIdentityCardData());
            identityCard = identityCardRepository.save(identityCard);

            User user = new User();
            user.setUsername(request.getUsername());
            user.setPassword(EncryptUtil.hashPassword(request.getPassword()));
            user.setFullName(request.getFullName());
            user.setEmail(request.getEmail());
            user.setPhoneNumber(request.getPhoneNumber());
            user.setActive(false);
            user.setIdentityCard(identityCard);
            user.setRegisterDate(LocalDateTime.now());
            user.setRole("user");
            user.setLoans(null);

            userRepository.save(user);

            emailService.sendWelcomeEmail(user.getEmail(), user.getFullName());

            return new RegisterResponse(true, false);
        } catch (Exception e) {
            return new RegisterResponse(false, false);
        }
    }
}
