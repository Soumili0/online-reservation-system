package com.reservation.online_reservation_system.serviceImpl;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import com.reservation.online_reservation_system.entity.PasswordResetToken;
import com.reservation.online_reservation_system.entity.User;
import com.reservation.online_reservation_system.repository.PasswordResetTokenRepository;
import com.reservation.online_reservation_system.repository.UserRepository;
import com.reservation.online_reservation_system.service.PasswordResetService;

@Service
public class PasswordResetServiceImpl implements PasswordResetService {

    private static final Logger logger = LoggerFactory.getLogger(PasswordResetServiceImpl.class);
    private final PasswordResetTokenRepository tokenRepository;
    private final UserRepository userRepository;
    private final JavaMailSender mailSender;
    private final String frontendResetUrl;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public PasswordResetServiceImpl(PasswordResetTokenRepository tokenRepository, UserRepository userRepository,
            JavaMailSender mailSender, @Value("${app.frontend-reset-url}") String frontendResetUrl) {
        this.tokenRepository = tokenRepository;
        this.userRepository = userRepository;
        this.mailSender = mailSender;
        this.frontendResetUrl = frontendResetUrl;
    }

    @Override
    @Transactional
    public String createPasswordResetToken(String email) {
        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isEmpty()) {
            return null;
        }

        User user = userOpt.get();
        String token = UUID.randomUUID().toString();

        PasswordResetToken prt = PasswordResetToken.builder()
                .token(token)
                .user(user)
                .expiryDate(LocalDateTime.now().plusMinutes(30))
                .build();

        tokenRepository.save(prt);
        try {
            sendPasswordResetEmail(user.getEmail(), token, user.getName());
        } catch (MailException e) {
            logger.warn("Unable to send password reset email to {}: {}", user.getEmail(), e.getMessage());
        }
        return token;
    }

    private void sendPasswordResetEmail(String email, String token, String name) {
        String resetLink = String.format("%s?token=%s", frontendResetUrl, token);
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("Reset your password");
        message.setText("Hello " + (name != null ? name : "user") + ",\n\n"
                + "We received a request to reset your password. Click the link below to set a new password:\n\n"
                + resetLink + "\n\n"
                + "If you did not request a password reset, you can safely ignore this email.\n\n"
                + "Thanks,\nOnline Reservation System Team");

        mailSender.send(message);
    }

    @Override
    @Transactional
    public boolean resetPassword(String token, String newPassword) {
        Optional<PasswordResetToken> tokOpt = tokenRepository.findByToken(token);
        if (tokOpt.isEmpty()) return false;

        PasswordResetToken prt = tokOpt.get();
        if (prt.getExpiryDate() == null || prt.getExpiryDate().isBefore(LocalDateTime.now())) {
            tokenRepository.delete(prt);
            return false;
        }

        User user = prt.getUser();
        user.setPassword(encoder.encode(newPassword));
        userRepository.save(user);
        tokenRepository.delete(prt);
        return true;
    }
}
