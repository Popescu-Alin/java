package com.example.backend.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String fromEmail;

    public void sendEmail(String to, String subject, String text) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(to);
            message.setSubject(subject);
            message.setText(text);
            message.setFrom(fromEmail);

            mailSender.send(message);
        } catch (Exception e) {
            throw new RuntimeException("Failed to send email", e);
        }
    }

    public void sendWelcomeEmail(String to, String fullName) {
        String subject = "Welcome to the Book Haven";
        String text = String.format(
                "Dear %s,\n\n" +
                "Your account has been successfully created and is currently pending validation. You will receive a notification once your account is activated.\n\n" +
                "Best regards,\n" +
                "Book Haven",
                fullName);
        sendEmail(to, subject, text);
    }

    public void sendAccountActivatedEmail(String to, String fullName) {
        String subject = "Account Activated";
        String text = String.format(
                "Dear %s,\n\n" +
                "Your account has been activated.\n\n" +
                "Best regards,\n" +
                "Book Haven",
                fullName);
        sendEmail(to, subject, text);
    }
}
